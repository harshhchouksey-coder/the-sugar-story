"""
The Sugar Story E-commerce API Tests - Iteration 2
Tests for Valentine removal, product count, and e-commerce flow
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthAndProducts:
    """Health check and product listing tests"""
    
    def test_health_endpoint(self):
        """Test API health endpoint"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        print("✓ Health endpoint working")
    
    def test_products_count_is_68(self):
        """Verify exactly 68 products (no Valentine Hampers)"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        assert len(products) == 68, f"Expected 68 products, got {len(products)}"
        print(f"✓ Product count: {len(products)}")
    
    def test_no_valentine_category(self):
        """Verify no Valentine Hampers category exists"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        categories = set(p["category"] for p in products)
        print(f"Categories found: {categories}")
        
        # Check no Valentine category
        valentine_cats = [c for c in categories if "valentine" in c.lower()]
        assert len(valentine_cats) == 0, f"Found Valentine categories: {valentine_cats}"
        print("✓ No Valentine Hampers category")
    
    def test_expected_categories_exist(self):
        """Verify all expected categories exist"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        categories = set(p["category"] for p in products)
        expected = {'Jar Cakes', 'Brownies', 'Tea Cakes', 'Muffins', 'Donuts', 'Cookies', 'Cakes', 'Cheesecakes'}
        
        assert categories == expected, f"Categories mismatch. Got: {categories}, Expected: {expected}"
        print(f"✓ All expected categories present: {categories}")
    
    def test_product_has_required_fields(self):
        """Verify products have all required fields"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        required_fields = ['id', 'name', 'category', 'price', 'description', 'image', 'is_available']
        
        for product in products[:5]:  # Check first 5
            for field in required_fields:
                assert field in product, f"Missing field '{field}' in product {product.get('name', 'unknown')}"
        
        print("✓ Products have all required fields")


class TestProductDetail:
    """Product detail endpoint tests"""
    
    def test_get_single_product(self):
        """Test getting a single product by ID"""
        # First get all products
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        # Get first product ID
        product_id = products[0]["id"]
        
        # Get single product
        response = requests.get(f"{BASE_URL}/api/products/{product_id}")
        assert response.status_code == 200
        product = response.json()
        
        assert product["id"] == product_id
        assert "name" in product
        assert "price" in product
        print(f"✓ Single product fetch works: {product['name']}")
    
    def test_invalid_product_id_returns_404(self):
        """Test that invalid product ID returns 404"""
        response = requests.get(f"{BASE_URL}/api/products/invalid-id-12345")
        assert response.status_code == 404
        print("✓ Invalid product ID returns 404")


class TestCartAndCheckout:
    """Cart and checkout flow tests"""
    
    def test_create_order(self):
        """Test creating an order"""
        # Get a product first
        response = requests.get(f"{BASE_URL}/api/products")
        products = response.json()
        product = products[0]
        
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
                "date": "2026-03-01",
                "time_slot": "morning",
                "notes": "Test order"
            },
            "items": [
                {
                    "product_id": product["id"],
                    "name": product["name"],
                    "price": product["price"],
                    "quantity": 1,
                    "image": product.get("image", "")
                }
            ],
            "subtotal": product["price"],
            "delivery_charge": 100,
            "total": product["price"] + 100
        }
        
        response = requests.post(f"{BASE_URL}/api/orders/create", json=order_data)
        assert response.status_code == 200, f"Order creation failed: {response.text}"
        
        data = response.json()
        assert "order_id" in data
        assert "razorpay_order_id" in data
        print(f"✓ Order created: {data['order_id']}")
        
        return data["order_id"]


class TestCustomCakeEnquiry:
    """Custom cake enquiry tests"""
    
    def test_submit_custom_cake_enquiry(self):
        """Test submitting a custom cake enquiry"""
        enquiry_data = {
            "name": "TEST_Enquiry",
            "phone": "9876543210",
            "occasion": "Birthday",
            "delivery_date": "2026-03-15",
            "weight": "1kg",
            "flavor": "Chocolate",
            "message": "Test enquiry for custom cake",
            "status": "pending"
        }
        
        response = requests.post(f"{BASE_URL}/api/custom-cake-enquiry", json=enquiry_data)
        assert response.status_code == 200
        
        data = response.json()
        assert "id" in data or "message" in data
        print("✓ Custom cake enquiry submitted")


class TestAdminAuth:
    """Admin authentication tests"""
    
    def test_admin_login_success(self):
        """Test admin login with correct credentials"""
        login_data = {
            "email": "admin@thesugarstory.co.in",
            "password": "SugarStory@2025"
        }
        
        response = requests.post(f"{BASE_URL}/api/admin/login", json=login_data)
        assert response.status_code == 200
        
        data = response.json()
        assert "token" in data
        print("✓ Admin login successful")
        
        return data["token"]
    
    def test_admin_login_invalid_credentials(self):
        """Test admin login with wrong credentials"""
        login_data = {
            "email": "admin@thesugarstory.co.in",
            "password": "wrongpassword"
        }
        
        response = requests.post(f"{BASE_URL}/api/admin/login", json=login_data)
        assert response.status_code == 401
        print("✓ Invalid credentials rejected")
    
    def test_admin_dashboard_requires_auth(self):
        """Test that admin endpoints require authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/orders")
        assert response.status_code in [401, 403]
        print("✓ Admin endpoints require authentication")
    
    def test_admin_can_access_orders(self):
        """Test admin can access orders with valid token"""
        # Login first
        login_data = {
            "email": "admin@thesugarstory.co.in",
            "password": "SugarStory@2025"
        }
        login_response = requests.post(f"{BASE_URL}/api/admin/login", json=login_data)
        token = login_response.json()["token"]
        
        # Access orders
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/admin/orders", headers=headers)
        assert response.status_code == 200
        
        data = response.json()
        # Admin orders endpoint returns {"orders": [...]}
        assert "orders" in data, f"Expected 'orders' key in response: {data}"
        orders = data["orders"]
        assert isinstance(orders, list)
        print(f"✓ Admin can access orders: {len(orders)} orders found")
    
    def test_admin_can_access_products(self):
        """Test admin can access products with valid token"""
        # Login first
        login_data = {
            "email": "admin@thesugarstory.co.in",
            "password": "SugarStory@2025"
        }
        login_response = requests.post(f"{BASE_URL}/api/admin/login", json=login_data)
        token = login_response.json()["token"]
        
        # Access products
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/admin/products", headers=headers)
        assert response.status_code == 200
        
        data = response.json()
        # Admin products endpoint returns {"products": [...]}
        assert "products" in data, f"Expected 'products' key in response: {data}"
        products = data["products"]
        assert isinstance(products, list)
        assert len(products) == 68
        print(f"✓ Admin can access products: {len(products)} products")


class TestNoWhatsAppOrdering:
    """Verify no WhatsApp ordering endpoints exist"""
    
    def test_no_whatsapp_order_endpoint(self):
        """Verify there's no WhatsApp order endpoint"""
        # These endpoints should not exist
        endpoints_to_check = [
            "/api/whatsapp-order",
            "/api/whatsapp/order",
            "/api/order/whatsapp"
        ]
        
        for endpoint in endpoints_to_check:
            response = requests.post(f"{BASE_URL}{endpoint}", json={})
            # Should return 404 (not found) or 405 (method not allowed)
            assert response.status_code in [404, 405, 422], f"Unexpected response for {endpoint}: {response.status_code}"
        
        print("✓ No WhatsApp ordering endpoints found")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
