from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import razorpay
import bcrypt
from jose import jwt, JWTError
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'thesugarstory')]

# Razorpay client
razorpay_client = razorpay.Client(
    auth=(os.environ.get('RAZORPAY_KEY_ID'), os.environ.get('RAZORPAY_KEY_SECRET'))
)

# JWT Config
SECRET_KEY = os.environ.get('JWT_SECRET')
if not SECRET_KEY:
    SECRET_KEY = os.urandom(32).hex()  # Generate random key if not set (dev only)
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24

# Security
security = HTTPBearer()

# Resend email config
resend.api_key = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
ORDER_NOTIFICATION_EMAIL = os.environ.get('ORDER_NOTIFICATION_EMAIL', 'orders@thesugarstory.co.in')

# Create the main app
app = FastAPI(title="The Sugar Story API")

# Root level health check for Kubernetes
@app.get("/health")
async def root_health_check():
    """Root level health check for Kubernetes deployment"""
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

# Create router with /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ==================== MODELS ====================

class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    price: float
    description: str = ""
    image: str = ""
    weight: str = ""
    is_available: bool = True
    min_quantity: int = 1
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProductCreate(BaseModel):
    name: str
    category: str
    price: float
    description: str = ""
    image: str = ""
    weight: str = ""
    is_available: bool = True
    min_quantity: int = 1

class CartItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int
    image: str = ""

class CustomerInfo(BaseModel):
    name: str
    phone: str
    email: EmailStr
    address: str
    city: str = "Bhopal"
    pincode: str = ""

class DeliveryInfo(BaseModel):
    date: str  # YYYY-MM-DD
    time_slot: str  # morning/afternoon/evening
    notes: str = ""

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_number: str = ""
    customer: CustomerInfo
    delivery: DeliveryInfo
    items: List[CartItem]
    subtotal: float
    delivery_charge: float
    total: float
    payment_status: str = "pending"  # pending, paid, failed
    payment_id: str = ""
    razorpay_order_id: str = ""
    razorpay_signature: str = ""
    order_status: str = "new"  # new, preparing, out_for_delivery, delivered, cancelled
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class OrderCreate(BaseModel):
    customer: CustomerInfo
    delivery: DeliveryInfo
    items: List[CartItem]

class PaymentVerify(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    order_id: str

class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class AdminUser(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str

class CustomCakeEnquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    occasion: str
    delivery_date: str
    weight: str
    flavor: str = ""
    message: str = ""
    status: str = "pending"  # pending, contacted, quoted, confirmed, rejected
    created_at: datetime = Field(default_factory=datetime.utcnow)

class OrderStatusUpdate(BaseModel):
    status: str

class DeliverySettings(BaseModel):
    same_day_enabled: bool = False
    same_day_cutoff: str = "12:00"
    delivery_charge: float = 100
    free_delivery_threshold: float = 1000
    max_future_days: int = 7

# ==================== HELPER FUNCTIONS ====================

def generate_order_number():
    """Generate unique order number like TSS-20250127-001"""
    date_str = datetime.now().strftime("%Y%m%d")
    random_part = str(uuid.uuid4().int)[:4]
    return f"TSS-{date_str}-{random_part}"

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        admin = await db.admins.find_one({"email": email})
        if admin is None:
            raise HTTPException(status_code=401, detail="Admin not found")
        return admin
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

def calculate_delivery_charge(subtotal: float) -> float:
    threshold = float(os.environ.get('FREE_DELIVERY_THRESHOLD', 1000))
    charge = float(os.environ.get('DELIVERY_CHARGE', 100))
    return 0 if subtotal >= threshold else charge

async def send_order_notification_email(order: dict):
    """Send order notification email via Resend"""
    try:
        if not resend.api_key:
            logger.warning("RESEND_API_KEY not configured, skipping email")
            return

        items_html = ""
        for item in order['items']:
            items_html += f"""<tr>
                <td style="padding:10px;border-bottom:1px solid #eee;">{item['name']}</td>
                <td style="padding:10px;border-bottom:1px solid #eee;text-align:center;">{item['quantity']}</td>
                <td style="padding:10px;border-bottom:1px solid #eee;text-align:right;">₹{item['price']}</td>
                <td style="padding:10px;border-bottom:1px solid #eee;text-align:right;">₹{item['price'] * item['quantity']}</td>
            </tr>"""

        html_content = f"""
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
            <div style="background:linear-gradient(135deg,#C4956A,#A67B5B);padding:20px;border-radius:12px 12px 0 0;text-align:center;">
                <h1 style="color:white;margin:0;font-size:24px;">New Order Received!</h1>
                <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;">Order #{order['order_number']}</p>
            </div>

            <div style="background:#fff;padding:24px;border:1px solid #eee;border-top:none;">
                <h3 style="color:#5D4037;margin-top:0;">Customer Details</h3>
                <table style="width:100%;margin-bottom:20px;">
                    <tr><td style="padding:4px 0;color:#888;width:100px;">Name</td><td style="padding:4px 0;font-weight:600;">{order['customer']['name']}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Phone</td><td style="padding:4px 0;font-weight:600;">{order['customer']['phone']}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Email</td><td style="padding:4px 0;">{order['customer']['email']}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Address</td><td style="padding:4px 0;">{order['customer']['address']}, {order['customer']['city']}</td></tr>
                </table>

                <h3 style="color:#5D4037;">Delivery Schedule</h3>
                <table style="width:100%;margin-bottom:20px;">
                    <tr><td style="padding:4px 0;color:#888;width:100px;">Date</td><td style="padding:4px 0;font-weight:600;">{order['delivery']['date']}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Time Slot</td><td style="padding:4px 0;font-weight:600;">{order['delivery']['time_slot']}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Notes</td><td style="padding:4px 0;">{order['delivery'].get('notes', 'None')}</td></tr>
                </table>

                <h3 style="color:#5D4037;">Order Items</h3>
                <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
                    <tr style="background:#C4956A;color:white;">
                        <th style="padding:10px;text-align:left;">Item</th>
                        <th style="padding:10px;text-align:center;">Qty</th>
                        <th style="padding:10px;text-align:right;">Price</th>
                        <th style="padding:10px;text-align:right;">Total</th>
                    </tr>
                    {items_html}
                </table>

                <div style="background:#FDF8F3;padding:16px;border-radius:8px;">
                    <table style="width:100%;">
                        <tr><td style="padding:4px 0;color:#888;">Subtotal</td><td style="padding:4px 0;text-align:right;">₹{order['subtotal']}</td></tr>
                        <tr><td style="padding:4px 0;color:#888;">Delivery</td><td style="padding:4px 0;text-align:right;">₹{order['delivery_charge']}</td></tr>
                        <tr><td style="padding:8px 0 0;font-size:18px;font-weight:700;color:#5D4037;">Total</td><td style="padding:8px 0 0;text-align:right;font-size:18px;font-weight:700;color:#C4956A;">₹{order['total']}</td></tr>
                    </table>
                </div>

                <p style="margin-top:16px;padding:10px;background:#E8F5E9;border-radius:8px;color:#2E7D32;font-weight:600;text-align:center;">
                    Payment Status: {order['payment_status'].upper()}
                </p>
            </div>

            <div style="text-align:center;padding:16px;color:#999;font-size:12px;">
                The Sugar Story Order System
            </div>
        </div>
        """

        params = {
            "from": SENDER_EMAIL,
            "to": [ORDER_NOTIFICATION_EMAIL],
            "subject": f"New Order #{order['order_number']} - ₹{order['total']}",
            "html": html_content
        }

        email_result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Order notification email sent for #{order['order_number']}, email_id: {email_result.get('id', 'N/A')}")

    except Exception as e:
        logger.error(f"Error sending order notification email: {str(e)}")
        # Don't raise - email failure shouldn't block order flow

async def send_enquiry_notification_email(enquiry: dict):
    """Send custom cake enquiry notification email via Resend"""
    try:
        if not resend.api_key:
            logger.warning("RESEND_API_KEY not configured, skipping enquiry email")
            return

        html_content = f"""
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
            <div style="background:linear-gradient(135deg,#E91E63,#C2185B);padding:20px;border-radius:12px 12px 0 0;text-align:center;">
                <h1 style="color:white;margin:0;font-size:24px;">New Custom Cake Enquiry</h1>
            </div>
            <div style="background:#fff;padding:24px;border:1px solid #eee;border-top:none;">
                <table style="width:100%;">
                    <tr><td style="padding:8px 0;color:#888;width:120px;">Name</td><td style="padding:8px 0;font-weight:600;">{enquiry.get('name', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Phone</td><td style="padding:8px 0;font-weight:600;">{enquiry.get('phone', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Occasion</td><td style="padding:8px 0;">{enquiry.get('occasion', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Delivery Date</td><td style="padding:8px 0;font-weight:600;">{enquiry.get('delivery_date', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Weight</td><td style="padding:8px 0;">{enquiry.get('weight', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Flavor</td><td style="padding:8px 0;">{enquiry.get('flavor', 'N/A')}</td></tr>
                    <tr><td style="padding:8px 0;color:#888;">Message</td><td style="padding:8px 0;">{enquiry.get('message', 'None')}</td></tr>
                </table>
            </div>
            <div style="text-align:center;padding:16px;color:#999;font-size:12px;">
                The Sugar Story - Custom Cake Enquiries
            </div>
        </div>
        """

        params = {
            "from": SENDER_EMAIL,
            "to": [ORDER_NOTIFICATION_EMAIL],
            "subject": f"Custom Cake Enquiry - {enquiry.get('name', 'Unknown')} ({enquiry.get('occasion', '')})",
            "html": html_content
        }

        email_result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Enquiry notification email sent for {enquiry.get('name')}, email_id: {email_result.get('id', 'N/A')}")

    except Exception as e:
        logger.error(f"Error sending enquiry notification email: {str(e)}")

async def send_customer_confirmation_email(order: dict):
    """Send order confirmation email to the customer"""
    try:
        if not resend.api_key:
            logger.warning("RESEND_API_KEY not configured, skipping customer email")
            return

        customer_email = order.get('customer', {}).get('email')
        if not customer_email:
            logger.warning("No customer email found, skipping customer confirmation")
            return

        customer_name = order.get('customer', {}).get('name', 'Customer')
        items_html = ""
        for item in order.get('items', []):
            items_html += f"""<tr>
                <td style="padding:10px;border-bottom:1px solid #f0e6da;">{item['name']}</td>
                <td style="padding:10px;border-bottom:1px solid #f0e6da;text-align:center;">{item['quantity']}</td>
                <td style="padding:10px;border-bottom:1px solid #f0e6da;text-align:right;">₹{item['price'] * item['quantity']}</td>
            </tr>"""

        delivery = order.get('delivery', {})
        html_content = f"""
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:linear-gradient(135deg,#C4956A,#A67B5B);padding:30px;text-align:center;border-radius:12px 12px 0 0;">
                <h1 style="color:white;margin:0;font-size:28px;">Order Confirmed!</h1>
                <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;font-size:16px;">Thank you for your order, {customer_name}</p>
            </div>
            <div style="background:#fff;padding:24px;border:1px solid #f0e6da;border-top:none;">
                <div style="background:#FDF8F3;padding:16px;border-radius:8px;text-align:center;margin-bottom:20px;">
                    <p style="margin:0;color:#888;font-size:14px;">Order Number</p>
                    <p style="margin:4px 0 0;font-size:24px;font-weight:700;color:#C4956A;">{order.get('order_number', 'N/A')}</p>
                </div>
                <h3 style="color:#5D4037;margin-top:0;">Your Items</h3>
                <table style="width:100%;border-collapse:collapse;">
                    <tr style="background:#C4956A;color:white;">
                        <th style="padding:10px;text-align:left;">Item</th>
                        <th style="padding:10px;text-align:center;">Qty</th>
                        <th style="padding:10px;text-align:right;">Total</th>
                    </tr>
                    {items_html}
                </table>
                <div style="margin-top:16px;padding:12px;background:#FDF8F3;border-radius:8px;">
                    <table style="width:100%;">
                        <tr><td style="padding:4px 0;color:#888;">Subtotal</td><td style="text-align:right;">₹{order.get('subtotal', 0)}</td></tr>
                        <tr><td style="padding:4px 0;color:#888;">Delivery</td><td style="text-align:right;">{'FREE' if order.get('delivery_charge', 0) == 0 else f"₹{order.get('delivery_charge', 0)}"}</td></tr>
                        <tr><td style="padding:8px 0 0;font-size:18px;font-weight:700;color:#5D4037;">Total Paid</td><td style="text-align:right;font-size:18px;font-weight:700;color:#C4956A;">₹{order.get('total', 0)}</td></tr>
                    </table>
                </div>
                <h3 style="color:#5D4037;margin-top:24px;">Delivery Details</h3>
                <table style="width:100%;">
                    <tr><td style="padding:4px 0;color:#888;width:100px;">Date</td><td style="font-weight:600;">{delivery.get('date', 'N/A')}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Time Slot</td><td style="font-weight:600;">{delivery.get('time_slot', 'N/A')}</td></tr>
                    <tr><td style="padding:4px 0;color:#888;">Address</td><td>{order.get('customer', {}).get('address', '')}, {order.get('customer', {}).get('city', '')}</td></tr>
                </table>
                <div style="margin-top:24px;text-align:center;">
                    <p style="color:#888;font-size:14px;">Questions? Reach us on WhatsApp</p>
                    <a href="https://wa.me/919876543210" style="display:inline-block;padding:10px 24px;background:#25D366;color:white;text-decoration:none;border-radius:8px;font-weight:600;">Chat on WhatsApp</a>
                </div>
            </div>
            <div style="text-align:center;padding:16px;color:#999;font-size:12px;">
                The Sugar Story, Bhopal
            </div>
        </div>
        """

        params = {
            "from": SENDER_EMAIL,
            "to": [customer_email],
            "subject": f"Order Confirmed - #{order.get('order_number', '')} | The Sugar Story",
            "html": html_content
        }

        email_result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Customer confirmation email sent to {customer_email}, email_id: {email_result.get('id', 'N/A')}")

    except Exception as e:
        logger.error(f"Error sending customer confirmation email: {str(e)}")

async def send_order_status_email(order: dict, new_status: str):
    """Send order status update email to customer"""
    try:
        if not resend.api_key:
            return

        customer_email = order.get('customer', {}).get('email')
        if not customer_email:
            return

        customer_name = order.get('customer', {}).get('name', 'Customer')
        status_messages = {
            'preparing': ('Your order is being prepared!', 'Our team is freshly preparing your desserts with love.', '#F59E0B'),
            'out_for_delivery': ('Your order is on its way!', 'Your delicious treats are out for delivery.', '#8B5CF6'),
            'delivered': ('Order Delivered!', 'We hope you enjoy your treats. Thank you for choosing The Sugar Story!', '#22C55E'),
            'cancelled': ('Order Cancelled', 'Your order has been cancelled. If you have questions, please contact us.', '#EF4444'),
        }

        if new_status not in status_messages:
            return

        title, message, color = status_messages[new_status]

        html_content = f"""
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:{color};padding:30px;text-align:center;border-radius:12px 12px 0 0;">
                <h1 style="color:white;margin:0;font-size:24px;">{title}</h1>
            </div>
            <div style="background:#fff;padding:24px;border:1px solid #f0e6da;border-top:none;">
                <p style="font-size:16px;color:#5D4037;">Hi {customer_name},</p>
                <p style="color:#666;line-height:1.6;">{message}</p>
                <div style="background:#FDF8F3;padding:16px;border-radius:8px;margin:20px 0;">
                    <p style="margin:0;color:#888;font-size:14px;">Order Number</p>
                    <p style="margin:4px 0 0;font-size:20px;font-weight:700;color:#C4956A;">{order.get('order_number', 'N/A')}</p>
                </div>
                <div style="text-align:center;">
                    <a href="https://wa.me/919876543210" style="display:inline-block;padding:10px 24px;background:#25D366;color:white;text-decoration:none;border-radius:8px;font-weight:600;">Contact Us on WhatsApp</a>
                </div>
            </div>
            <div style="text-align:center;padding:16px;color:#999;font-size:12px;">The Sugar Story, Bhopal</div>
        </div>
        """

        params = {
            "from": SENDER_EMAIL,
            "to": [customer_email],
            "subject": f"{title} - Order #{order.get('order_number', '')} | The Sugar Story",
            "html": html_content
        }

        email_result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Status update email sent to {customer_email} for status '{new_status}', email_id: {email_result.get('id', 'N/A')}")

    except Exception as e:
        logger.error(f"Error sending status update email: {str(e)}")

# ==================== PUBLIC API ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "The Sugar Story API", "status": "running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

# Products
@api_router.get("/products", response_model=List[Product])
async def get_products(category: Optional[str] = None):
    query = {"is_available": True}
    if category:
        query["category"] = category
    products = await db.products.find(query).to_list(100)
    return [Product(**p) for p in products]

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return Product(**product)

@api_router.get("/categories")
async def get_categories():
    categories = await db.products.distinct("category")
    return {"categories": categories}

# Delivery Settings (Public)
@api_router.get("/delivery-settings")
async def get_delivery_settings():
    return {
        "same_day_enabled": os.environ.get('SAME_DAY_DELIVERY_ENABLED', 'false').lower() == 'true',
        "delivery_charge": float(os.environ.get('DELIVERY_CHARGE', 100)),
        "free_delivery_threshold": float(os.environ.get('FREE_DELIVERY_THRESHOLD', 1000)),
        "max_future_days": 7,
        "time_slots": [
            {"id": "morning", "label": "Morning (9 AM - 12 PM)"},
            {"id": "afternoon", "label": "Afternoon (12 PM - 4 PM)"},
            {"id": "evening", "label": "Evening (4 PM - 8 PM)"}
        ]
    }

# Custom Cake Enquiry
@api_router.post("/custom-cake-enquiry")
async def create_custom_cake_enquiry(enquiry: CustomCakeEnquiry):
    """Submit a custom cake enquiry for theme cakes"""
    try:
        enquiry_dict = enquiry.dict()
        await db.custom_cake_enquiries.insert_one(enquiry_dict)
        logger.info(f"New custom cake enquiry from {enquiry.name} - {enquiry.phone}")

        # Send enquiry notification email
        asyncio.create_task(send_enquiry_notification_email(enquiry_dict))

        return {"success": True, "message": "Enquiry submitted successfully", "enquiry_id": enquiry.id}
    except Exception as e:
        logger.error(f"Error creating custom cake enquiry: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit enquiry")

# Orders
@api_router.post("/orders/create")
async def create_order(order_data: OrderCreate):
    try:
        # Calculate totals
        subtotal = sum(item.price * item.quantity for item in order_data.items)
        delivery_charge = calculate_delivery_charge(subtotal)
        total = subtotal + delivery_charge
        
        # Create Razorpay order
        razorpay_order = razorpay_client.order.create({
            "amount": int(total * 100),  # Amount in paise
            "currency": "INR",
            "receipt": generate_order_number(),
            "payment_capture": 1
        })
        
        # Create order in database
        order = Order(
            order_number=razorpay_order['receipt'],
            customer=order_data.customer,
            delivery=order_data.delivery,
            items=order_data.items,
            subtotal=subtotal,
            delivery_charge=delivery_charge,
            total=total,
            razorpay_order_id=razorpay_order['id']
        )
        
        await db.orders.insert_one(order.dict())
        
        return {
            "success": True,
            "order_id": order.id,
            "order_number": order.order_number,
            "razorpay_order_id": razorpay_order['id'],
            "razorpay_key_id": os.environ.get('RAZORPAY_KEY_ID'),
            "amount": int(total * 100),
            "currency": "INR",
            "customer": {
                "name": order_data.customer.name,
                "email": order_data.customer.email,
                "phone": order_data.customer.phone
            }
        }
        
    except Exception as e:
        logger.error(f"Error creating order: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/orders/verify-payment")
async def verify_payment(payment_data: PaymentVerify):
    try:
        # Verify signature
        params_dict = {
            'razorpay_order_id': payment_data.razorpay_order_id,
            'razorpay_payment_id': payment_data.razorpay_payment_id,
            'razorpay_signature': payment_data.razorpay_signature
        }
        
        razorpay_client.utility.verify_payment_signature(params_dict)
        
        # Update order
        result = await db.orders.update_one(
            {"id": payment_data.order_id},
            {
                "$set": {
                    "payment_status": "paid",
                    "payment_id": payment_data.razorpay_payment_id,
                    "razorpay_signature": payment_data.razorpay_signature,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        # Get updated order
        order = await db.orders.find_one({"id": payment_data.order_id})
        
        # Send notification emails
        if order:
            await send_order_notification_email(order)
            asyncio.create_task(send_customer_confirmation_email(order))
        
        return {
            "success": True,
            "message": "Payment verified successfully",
            "order_number": order['order_number'] if order else None
        }
        
    except razorpay.errors.SignatureVerificationError:
        await db.orders.update_one(
            {"id": payment_data.order_id},
            {"$set": {"payment_status": "failed", "updated_at": datetime.utcnow()}}
        )
        raise HTTPException(status_code=400, detail="Payment verification failed")
    except Exception as e:
        logger.error(f"Error verifying payment: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/orders/{order_id}")
async def get_order(order_id: str):
    order = await db.orders.find_one({"id": order_id})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    # Exclude MongoDB _id field to avoid serialization issues
    if '_id' in order:
        del order['_id']
    return order

# ==================== ADMIN API ROUTES ====================

@api_router.post("/admin/login")
async def admin_login(login_data: AdminLogin):
    admin = await db.admins.find_one({"email": login_data.email})
    
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(login_data.password, admin['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token({"sub": admin['email']})
    
    return {
        "success": True,
        "token": token,
        "email": admin['email']
    }

@api_router.get("/admin/orders")
async def get_all_orders(
    status: Optional[str] = None,
    admin: dict = Depends(get_current_admin)
):
    query = {}
    if status:
        query["order_status"] = status
    
    orders = await db.orders.find(query).sort("created_at", -1).to_list(100)
    # Exclude MongoDB _id field to avoid serialization issues
    for order in orders:
        if '_id' in order:
            del order['_id']
    return {"orders": orders}

@api_router.put("/admin/orders/{order_id}/status")
async def update_order_status(
    order_id: str,
    status_data: OrderStatusUpdate,
    admin: dict = Depends(get_current_admin)
):
    valid_statuses = ["new", "preparing", "out_for_delivery", "delivered", "cancelled"]
    if status_data.status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")
    
    result = await db.orders.update_one(
        {"id": order_id},
        {"$set": {"order_status": status_data.status, "updated_at": datetime.utcnow()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Send status update email to customer
    order = await db.orders.find_one({"id": order_id}, {"_id": 0})
    if order:
        asyncio.create_task(send_order_status_email(order, status_data.status))
    
    # Generate WhatsApp link for admin
    customer_phone = order.get('customer', {}).get('phone', '') if order else ''
    customer_name = order.get('customer', {}).get('name', '') if order else ''
    order_number = order.get('order_number', '') if order else ''
    status_labels = {
        'new': 'received', 'preparing': 'being prepared',
        'out_for_delivery': 'out for delivery', 'delivered': 'delivered', 'cancelled': 'cancelled'
    }
    status_text = status_labels.get(status_data.status, status_data.status)
    wa_message = f"Hi {customer_name}! Your order #{order_number} from The Sugar Story is now *{status_text}*. Thank you for choosing us!"
    wa_link = f"https://wa.me/91{customer_phone}?text={wa_message}" if customer_phone else None
    
    return {
        "success": True,
        "message": f"Order status updated to {status_data.status}",
        "whatsapp_link": wa_link
    }

@api_router.get("/admin/products")
async def get_admin_products(admin: dict = Depends(get_current_admin)):
    products = await db.products.find().to_list(200)
    # Exclude MongoDB _id field to avoid serialization issues
    for product in products:
        if '_id' in product:
            del product['_id']
    return {"products": products}

@api_router.post("/admin/products")
async def create_product(
    product_data: ProductCreate,
    admin: dict = Depends(get_current_admin)
):
    product = Product(**product_data.dict())
    await db.products.insert_one(product.dict())
    return {"success": True, "product": product}

@api_router.put("/admin/products/{product_id}")
async def update_product(
    product_id: str,
    product_data: ProductCreate,
    admin: dict = Depends(get_current_admin)
):
    result = await db.products.update_one(
        {"id": product_id},
        {"$set": {**product_data.dict(), "updated_at": datetime.utcnow()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return {"success": True, "message": "Product updated"}

@api_router.delete("/admin/products/{product_id}")
async def delete_product(
    product_id: str,
    admin: dict = Depends(get_current_admin)
):
    result = await db.products.delete_one({"id": product_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return {"success": True, "message": "Product deleted"}

@api_router.get("/admin/dashboard")
async def get_dashboard(admin: dict = Depends(get_current_admin)):
    total_orders = await db.orders.count_documents({})
    paid_orders = await db.orders.count_documents({"payment_status": "paid"})
    new_orders = await db.orders.count_documents({"order_status": "new", "payment_status": "paid"})
    
    # Revenue calculation
    pipeline = [
        {"$match": {"payment_status": "paid"}},
        {"$group": {"_id": None, "total": {"$sum": "$total"}}}
    ]
    revenue_result = await db.orders.aggregate(pipeline).to_list(1)
    total_revenue = revenue_result[0]['total'] if revenue_result else 0
    
    # Today's orders
    today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    today_orders = await db.orders.count_documents({
        "created_at": {"$gte": today},
        "payment_status": "paid"
    })
    
    # Custom cake enquiries count
    pending_enquiries = await db.custom_cake_enquiries.count_documents({"status": "pending"})
    total_enquiries = await db.custom_cake_enquiries.count_documents({})
    
    return {
        "total_orders": total_orders,
        "paid_orders": paid_orders,
        "new_orders": new_orders,
        "today_orders": today_orders,
        "total_revenue": total_revenue,
        "pending_enquiries": pending_enquiries,
        "total_enquiries": total_enquiries
    }

# Custom Cake Enquiries Admin Endpoints
@api_router.get("/admin/enquiries")
async def get_enquiries(
    admin: dict = Depends(get_current_admin),
    status: str = None,
    limit: int = 100
):
    """Get all custom cake enquiries"""
    query = {}
    if status:
        query["status"] = status
    
    enquiries = await db.custom_cake_enquiries.find(
        query, 
        {"_id": 0}
    ).sort("created_at", -1).limit(limit).to_list(limit)
    
    return {"enquiries": enquiries, "total": len(enquiries)}

@api_router.put("/admin/enquiries/{enquiry_id}/status")
async def update_enquiry_status(
    enquiry_id: str,
    status_update: dict,
    admin: dict = Depends(get_current_admin)
):
    """Update enquiry status: pending, contacted, quoted, confirmed, rejected"""
    valid_statuses = ["pending", "contacted", "quoted", "confirmed", "rejected"]
    new_status = status_update.get("status")
    
    if new_status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")
    
    result = await db.custom_cake_enquiries.update_one(
        {"id": enquiry_id},
        {"$set": {"status": new_status, "updated_at": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    
    return {"success": True, "message": f"Enquiry status updated to {new_status}"}

@api_router.get("/admin/analytics")
async def get_analytics(admin: dict = Depends(get_current_admin)):
    """Enhanced analytics for admin dashboard"""
    from datetime import timezone
    now = datetime.now(timezone.utc)
    today = now.replace(hour=0, minute=0, second=0, microsecond=0)
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)

    # Revenue by period
    async def revenue_for_period(start):
        pipeline = [
            {"$match": {"payment_status": "paid", "created_at": {"$gte": start}}},
            {"$group": {"_id": None, "total": {"$sum": "$total"}, "count": {"$sum": 1}}}
        ]
        result = await db.orders.aggregate(pipeline).to_list(1)
        return result[0] if result else {"total": 0, "count": 0}

    today_stats = await revenue_for_period(today)
    week_stats = await revenue_for_period(week_ago)
    month_stats = await revenue_for_period(month_ago)

    # Order status breakdown
    status_pipeline = [
        {"$match": {"payment_status": "paid"}},
        {"$group": {"_id": "$order_status", "count": {"$sum": 1}}}
    ]
    status_breakdown = await db.orders.aggregate(status_pipeline).to_list(20)
    status_dict = {s["_id"]: s["count"] for s in status_breakdown}

    # Top selling products (by quantity)
    top_products_pipeline = [
        {"$match": {"payment_status": "paid"}},
        {"$unwind": "$items"},
        {"$group": {"_id": "$items.name", "quantity": {"$sum": "$items.quantity"}, "revenue": {"$sum": {"$multiply": ["$items.price", "$items.quantity"]}}}},
        {"$sort": {"quantity": -1}},
        {"$limit": 10}
    ]
    top_products = await db.orders.aggregate(top_products_pipeline).to_list(10)

    # Daily revenue for last 7 days
    daily_pipeline = [
        {"$match": {"payment_status": "paid", "created_at": {"$gte": week_ago}}},
        {"$group": {
            "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$created_at"}},
            "revenue": {"$sum": "$total"},
            "orders": {"$sum": 1}
        }},
        {"$sort": {"_id": 1}}
    ]
    daily_stats = await db.orders.aggregate(daily_pipeline).to_list(7)

    return {
        "today": {"revenue": today_stats.get("total", 0), "orders": today_stats.get("count", 0)},
        "week": {"revenue": week_stats.get("total", 0), "orders": week_stats.get("count", 0)},
        "month": {"revenue": month_stats.get("total", 0), "orders": month_stats.get("count", 0)},
        "status_breakdown": status_dict,
        "top_products": [{"name": p["_id"], "quantity": p["quantity"], "revenue": p["revenue"]} for p in top_products],
        "daily_stats": [{"date": d["_id"], "revenue": d["revenue"], "orders": d["orders"]} for d in daily_stats]
    }

@api_router.post("/admin/test-email")
async def test_email_notification(admin: dict = Depends(get_current_admin)):
    """Send a test email to verify Resend integration"""
    if not resend.api_key:
        raise HTTPException(status_code=400, detail="RESEND_API_KEY not configured")

    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [ORDER_NOTIFICATION_EMAIL],
            "subject": "The Sugar Story - Test Email Notification",
            "html": """
            <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:20px;text-align:center;">
                <div style="background:linear-gradient(135deg,#C4956A,#A67B5B);padding:20px;border-radius:12px;">
                    <h2 style="color:white;margin:0;">Email Notifications Active!</h2>
                    <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;">The Sugar Story order alerts are working.</p>
                </div>
            </div>
            """
        }
        email_result = await asyncio.to_thread(resend.Emails.send, params)
        return {"success": True, "message": "Test email sent", "email_id": email_result.get("id", "N/A")}
    except Exception as e:
        logger.error(f"Test email failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Email send failed: {str(e)}")

# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event - Create default admin
@app.on_event("startup")
async def startup_event():
    # Create default admin if not exists
    admin_email = os.environ.get('ADMIN_EMAIL', 'admin@thesugarstory.co.in')
    existing_admin = await db.admins.find_one({"email": admin_email})
    
    if not existing_admin:
        default_password = os.environ.get('ADMIN_DEFAULT_PASSWORD', 'ChangeMe@2025')
        admin = {
            "id": str(uuid.uuid4()),
            "email": admin_email,
            "password_hash": hash_password(default_password),
            "created_at": datetime.utcnow()
        }
        await db.admins.insert_one(admin)
        logger.info(f"Default admin created: {admin_email}")
    
    logger.info("The Sugar Story API started successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
