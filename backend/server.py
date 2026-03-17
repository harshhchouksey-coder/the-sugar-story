from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import razorpay
import bcrypt
from jose import jwt, JWTError
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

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
    """Send order notification email"""
    try:
        notification_email = os.environ.get('ORDER_NOTIFICATION_EMAIL', 'orders@thesugarstory.co.in')
        
        # Build email content
        items_html = ""
        for item in order['items']:
            items_html += f"<tr><td>{item['name']}</td><td>{item['quantity']}</td><td>₹{item['price']}</td></tr>"
        
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #C4956A;">🎂 New Order Received!</h2>
            <p><strong>Order Number:</strong> {order['order_number']}</p>
            <p><strong>Order ID:</strong> {order['id']}</p>
            
            <h3>Customer Details:</h3>
            <p>
                <strong>Name:</strong> {order['customer']['name']}<br>
                <strong>Phone:</strong> {order['customer']['phone']}<br>
                <strong>Email:</strong> {order['customer']['email']}<br>
                <strong>Address:</strong> {order['customer']['address']}, {order['customer']['city']}
            </p>
            
            <h3>Delivery Details:</h3>
            <p>
                <strong>Date:</strong> {order['delivery']['date']}<br>
                <strong>Time Slot:</strong> {order['delivery']['time_slot']}<br>
                <strong>Notes:</strong> {order['delivery'].get('notes', 'None')}
            </p>
            
            <h3>Order Items:</h3>
            <table border="1" cellpadding="10" style="border-collapse: collapse;">
                <tr style="background: #C4956A; color: white;">
                    <th>Item</th><th>Qty</th><th>Price</th>
                </tr>
                {items_html}
            </table>
            
            <h3>Payment Summary:</h3>
            <p>
                <strong>Subtotal:</strong> ₹{order['subtotal']}<br>
                <strong>Delivery:</strong> ₹{order['delivery_charge']}<br>
                <strong>Total:</strong> ₹{order['total']}<br>
                <strong>Payment Status:</strong> {order['payment_status'].upper()}
            </p>
            
            <p style="color: #666; margin-top: 20px;">
                — The Sugar Story Order System
            </p>
        </body>
        </html>
        """
        
        logger.info(f"Order notification prepared for {notification_email}")
        # Note: For production, integrate with an email service like SendGrid, AWS SES, etc.
        # For now, we log the notification
        logger.info(f"Order {order['order_number']} notification ready to send")
        
    except Exception as e:
        logger.error(f"Error sending notification: {str(e)}")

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
        
        # Send notification email
        if order:
            await send_order_notification_email(order)
        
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
    
    return {"success": True, "message": f"Order status updated to {status_data.status}"}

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
