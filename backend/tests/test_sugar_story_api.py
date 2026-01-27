"""
The Sugar Story API Tests
Tests for e-commerce bakery platform with 72 products, cart, checkout, and admin features
"""
import pytest
import requests
import os
from datetime import datetime, timedelta

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Admin credentials
ADMIN_EMAIL = "admin@thesugarstory.co.in"
ADMIN_PASSWORD = "SugarStory@2025"


class TestHealthAndBasicEndpoints:
    """Health check and basic API tests"""
    
    def test_health_check(self):
        """Test health endpoint returns 200"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        print("✓ Health check passed")
    
    def test_root_endpoint(self):
        """Test root API endpoint"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "Sugar Story" in data["message"]
        print("✓ Root endpoint passed")


class TestProductsAPI:
    """Product catalog tests - 72 products across 9 categories"""
    
    def test_get_all_products(self):
        """Test fetching all products - should return 72"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        assert len(products) == 72, f"Expected 72 products, got {len(products)}"
        print(f"✓ All products fetched: {len(products)} products")
    
    def test_products_have_required_fields(self):
        """Test products have all required fields"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        required_fields = ['id', 'name', 'category', 'price', 'is_available']
        for product in products[:5]:  # Check first 5 products
            for field in required_fields:
                assert field in product, f"Missing field: {field}"
        print("✓ Products have required fields")
    
    def test_products_grouped_by_categories(self):
        """Test products are in correct categories"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        expected_categories = {
            'Jar Cakes': 14,
            'Brownies': 2,
            'Tea Cakes': 9,
            'Muffins': 5,
            'Donuts': 3,
            'Cookies': 7,
            'Cakes': 16,
            'Cheesecakes': 12,
            'Valentine Hampers': 4
        }
        
        actual_categories = {}
        for product in products:
            cat = product['category']
            actual_categories[cat] = actual_categories.get(cat, 0) + 1
        
        for cat, count in expected_categories.items():
            assert actual_categories.get(cat) == count, f"Category {cat}: expected {count}, got {actual_categories.get(cat)}"
        print(f"✓ Categories verified: {actual_categories}")
    
    def test_get_single_product(self):
        """Test fetching a single product by ID"""
        # First get all products
        response = requests.get(f"{BASE_URL}/api/products")
        products = response.json()
        
        if products:
            product_id = products[0]['id']
            response = requests.get(f"{BASE_URL}/api/products/{product_id}")
            assert response.status_code == 200
            product = response.json()
            assert product['id'] == product_id
            print(f"✓ Single product fetched: {product['name']}")
    
    def test_get_nonexistent_product(self):
        """Test 404 for non-existent product"""
        response = requests.get(f"{BASE_URL}/api/products/nonexistent-id-12345")
        assert response.status_code == 404
        print("✓ Non-existent product returns 404")
    
    def test_get_categories(self):
        """Test categories endpoint"""
        response = requests.get(f"{BASE_URL}/api/categories")
        assert response.status_code == 200
        data = response.json()
        assert "categories" in data
        assert len(data["categories"]) == 9
        print(f"✓ Categories fetched: {data['categories']}")


class TestDeliverySettings:
    """Delivery settings and configuration tests"""
    
    def test_get_delivery_settings(self):
        """Test delivery settings endpoint"""
        response = requests.get(f"{BASE_URL}/api/delivery-settings")
        assert response.status_code == 200
        settings = response.json()
        
        # Verify required fields
        assert "same_day_enabled" in settings
        assert settings["same_day_enabled"] == False  # No same-day delivery
        assert settings["delivery_charge"] == 100.0
        assert settings["free_delivery_threshold"] == 1000.0
        assert settings["max_future_days"] == 7
        print("✓ Delivery settings verified")
    
    def test_time_slots_available(self):
        """Test time slots are returned"""
        response = requests.get(f"{BASE_URL}/api/delivery-settings")
        settings = response.json()
        
        assert "time_slots" in settings
        assert len(settings["time_slots"]) == 3
        
        slot_ids = [slot["id"] for slot in settings["time_slots"]]
        assert "morning" in slot_ids
        assert "afternoon" in slot_ids
        assert "evening" in slot_ids
        print(f"✓ Time slots verified: {slot_ids}")


class TestAdminAuthentication:
    """Admin login and authentication tests"""
    
    def test_admin_login_success(self):
        """Test admin login with valid credentials"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        assert response.status_code == 200
        data = response.json()
        assert data["success"] == True
        assert "token" in data
        assert data["email"] == ADMIN_EMAIL
        print("✓ Admin login successful")
    
    def test_admin_login_invalid_email(self):
        """Test admin login with invalid email"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": "wrong@email.com",
            "password": ADMIN_PASSWORD
        })
        assert response.status_code == 401
        print("✓ Invalid email rejected")
    
    def test_admin_login_invalid_password(self):
        """Test admin login with invalid password"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": ADMIN_EMAIL,
            "password": "wrongpassword"
        })
        assert response.status_code == 401
        print("✓ Invalid password rejected")


class TestAdminDashboard:
    """Admin dashboard and protected routes tests"""
    
    @pytest.fixture
    def auth_token(self):
        """Get admin auth token"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        if response.status_code == 200:
            return response.json()["token"]
        pytest.skip("Admin login failed")
    
    def test_dashboard_stats(self, auth_token):
        """Test admin dashboard returns stats"""
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BASE_URL}/api/admin/dashboard", headers=headers)
        assert response.status_code == 200
        
        data = response.json()
        assert "total_orders" in data
        assert "paid_orders" in data
        assert "new_orders" in data
        assert "today_orders" in data
        assert "total_revenue" in data
        print(f"✓ Dashboard stats: {data}")
    
    def test_dashboard_unauthorized(self):
        """Test dashboard requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/dashboard")
        assert response.status_code in [401, 403]
        print("✓ Dashboard requires auth")
    
    def test_get_admin_orders(self, auth_token):
        """Test fetching orders as admin"""
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BASE_URL}/api/admin/orders", headers=headers)
        assert response.status_code == 200
        data = response.json()
        assert "orders" in data
        print(f"✓ Admin orders fetched: {len(data['orders'])} orders")
    
    def test_get_admin_products(self, auth_token):
        """Test fetching products as admin"""
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BASE_URL}/api/admin/products", headers=headers)
        assert response.status_code == 200
        data = response.json()
        assert "products" in data
        print(f"✓ Admin products fetched: {len(data['products'])} products")


class TestOrderCreation:
    """Order creation and Razorpay integration tests"""
    
    def test_create_order_structure(self):
        """Test order creation returns correct structure (without completing payment)"""
        # Get a product first
        products_response = requests.get(f"{BASE_URL}/api/products")
        products = products_response.json()
        product = products[0]
        
        # Calculate future date (tomorrow)
        tomorrow = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        
        order_data = {
            "customer": {
                "name": "TEST_Customer",
                "phone": "9876543210",
                "email": "test@example.com",
                "address": "123 Test Street",
                "city": "Bhopal",
                "pincode": "462001"
            },
            "delivery": {
                "date": tomorrow,
                "time_slot": "morning",
                "notes": "Test order - do not process"
            },
            "items": [{
                "product_id": product["id"],
                "name": product["name"],
                "price": product["price"],
                "quantity": 1,
                "image": product.get("image", "")
            }]
        }
        
        response = requests.post(f"{BASE_URL}/api/orders/create", json=order_data)
        assert response.status_code == 200
        
        data = response.json()
        assert data["success"] == True
        assert "order_id" in data
        assert "order_number" in data
        assert "razorpay_order_id" in data
        assert "razorpay_key_id" in data
        assert "amount" in data
        assert data["currency"] == "INR"
        
        # Verify amount calculation (price + delivery charge)
        expected_amount = int((product["price"] + 100) * 100)  # In paise
        assert data["amount"] == expected_amount
        
        print(f"✓ Order created: {data['order_number']}, Amount: ₹{data['amount']/100}")
    
    def test_order_with_free_delivery(self):
        """Test order with subtotal >= 1000 gets free delivery"""
        products_response = requests.get(f"{BASE_URL}/api/products")
        products = products_response.json()
        
        # Find products to make subtotal >= 1000
        items = []
        total = 0
        for product in products:
            if total < 1000:
                items.append({
                    "product_id": product["id"],
                    "name": product["name"],
                    "price": product["price"],
                    "quantity": 1,
                    "image": product.get("image", "")
                })
                total += product["price"]
        
        tomorrow = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        
        order_data = {
            "customer": {
                "name": "TEST_FreeDelivery",
                "phone": "9876543210",
                "email": "test@example.com",
                "address": "123 Test Street",
                "city": "Bhopal",
                "pincode": "462001"
            },
            "delivery": {
                "date": tomorrow,
                "time_slot": "afternoon",
                "notes": "Test free delivery"
            },
            "items": items
        }
        
        response = requests.post(f"{BASE_URL}/api/orders/create", json=order_data)
        assert response.status_code == 200
        
        data = response.json()
        # Amount should be subtotal only (no delivery charge)
        expected_amount = int(total * 100)  # In paise, no delivery charge
        assert data["amount"] == expected_amount, f"Expected {expected_amount}, got {data['amount']}"
        
        print(f"✓ Free delivery order: Subtotal ₹{total}, Total ₹{data['amount']/100}")


class TestOrderRetrieval:
    """Order retrieval tests"""
    
    def test_get_nonexistent_order(self):
        """Test 404 for non-existent order"""
        response = requests.get(f"{BASE_URL}/api/orders/nonexistent-order-id")
        assert response.status_code == 404
        print("✓ Non-existent order returns 404")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
