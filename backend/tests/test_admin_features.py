"""
Test Suite for Admin Dashboard Features - Iteration 4
Tests: Admin login, Dashboard stats, Analytics, Orders, Enquiries, Products CRUD, WhatsApp links
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Admin credentials
ADMIN_EMAIL = "admin@thesugarstory.co.in"
ADMIN_PASSWORD = "SugarStory@2025"


class TestAdminLogin:
    """Admin authentication tests"""
    
    def test_admin_login_success(self):
        """Test admin login with valid credentials"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        assert response.status_code == 200, f"Login failed: {response.text}"
        data = response.json()
        assert "token" in data, "Token not in response"
        assert len(data["token"]) > 0, "Token is empty"
        print(f"✓ Admin login successful, token received")
    
    def test_admin_login_invalid_credentials(self):
        """Test admin login with invalid credentials"""
        response = requests.post(f"{BASE_URL}/api/admin/login", json={
            "email": "wrong@email.com",
            "password": "wrongpassword"
        })
        assert response.status_code == 401, f"Expected 401, got {response.status_code}"
        print(f"✓ Invalid credentials correctly rejected")


@pytest.fixture(scope="module")
def auth_token():
    """Get authentication token for admin"""
    response = requests.post(f"{BASE_URL}/api/admin/login", json={
        "email": ADMIN_EMAIL,
        "password": ADMIN_PASSWORD
    })
    if response.status_code == 200:
        return response.json().get("token")
    pytest.skip("Authentication failed - skipping authenticated tests")


@pytest.fixture(scope="module")
def auth_headers(auth_token):
    """Get headers with auth token"""
    return {"Authorization": f"Bearer {auth_token}"}


class TestAdminDashboard:
    """Admin dashboard stats tests"""
    
    def test_dashboard_stats(self, auth_headers):
        """Test dashboard returns all required stats"""
        response = requests.get(f"{BASE_URL}/api/admin/dashboard", headers=auth_headers)
        assert response.status_code == 200, f"Dashboard failed: {response.text}"
        data = response.json()
        
        # Verify all required fields
        required_fields = ["total_orders", "paid_orders", "new_orders", "today_orders", 
                          "total_revenue", "pending_enquiries", "total_enquiries"]
        for field in required_fields:
            assert field in data, f"Missing field: {field}"
        
        # Verify data types
        assert isinstance(data["total_orders"], int), "total_orders should be int"
        assert isinstance(data["total_revenue"], (int, float)), "total_revenue should be numeric"
        
        print(f"✓ Dashboard stats: Orders={data['total_orders']}, Revenue=₹{data['total_revenue']}, New={data['new_orders']}, Enquiries={data['pending_enquiries']}")
    
    def test_dashboard_unauthorized(self):
        """Test dashboard requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/dashboard")
        assert response.status_code in [401, 403], f"Expected 401/403, got {response.status_code}"
        print(f"✓ Dashboard correctly requires authentication")


class TestAdminAnalytics:
    """Admin analytics endpoint tests"""
    
    def test_analytics_endpoint(self, auth_headers):
        """Test analytics returns today/week/month revenue and more"""
        response = requests.get(f"{BASE_URL}/api/admin/analytics", headers=auth_headers)
        assert response.status_code == 200, f"Analytics failed: {response.text}"
        data = response.json()
        
        # Verify period stats
        for period in ["today", "week", "month"]:
            assert period in data, f"Missing period: {period}"
            assert "revenue" in data[period], f"Missing revenue in {period}"
            assert "orders" in data[period], f"Missing orders in {period}"
        
        # Verify status breakdown
        assert "status_breakdown" in data, "Missing status_breakdown"
        assert isinstance(data["status_breakdown"], dict), "status_breakdown should be dict"
        
        # Verify top products
        assert "top_products" in data, "Missing top_products"
        assert isinstance(data["top_products"], list), "top_products should be list"
        
        # Verify daily stats
        assert "daily_stats" in data, "Missing daily_stats"
        assert isinstance(data["daily_stats"], list), "daily_stats should be list"
        
        print(f"✓ Analytics: Today=₹{data['today']['revenue']}, Week=₹{data['week']['revenue']}, Month=₹{data['month']['revenue']}")
        print(f"  Status breakdown: {data['status_breakdown']}")
        print(f"  Top products count: {len(data['top_products'])}")


class TestAdminOrders:
    """Admin orders management tests"""
    
    def test_get_orders_list(self, auth_headers):
        """Test fetching orders list"""
        response = requests.get(f"{BASE_URL}/api/admin/orders", headers=auth_headers)
        assert response.status_code == 200, f"Get orders failed: {response.text}"
        data = response.json()
        
        assert "orders" in data, "Missing orders field"
        assert isinstance(data["orders"], list), "orders should be list"
        
        print(f"✓ Orders list: {len(data['orders'])} orders found")
        
        # If orders exist, verify structure
        if data["orders"]:
            order = data["orders"][0]
            assert "id" in order, "Order missing id"
            assert "order_number" in order, "Order missing order_number"
            assert "customer" in order, "Order missing customer"
            assert "order_status" in order, "Order missing order_status"
            print(f"  Sample order: #{order['order_number']}, Status: {order['order_status']}")
    
    def test_update_order_status_returns_whatsapp_link(self, auth_headers):
        """Test that updating order status returns whatsapp_link"""
        # First get an order
        response = requests.get(f"{BASE_URL}/api/admin/orders", headers=auth_headers)
        orders = response.json().get("orders", [])
        
        if not orders:
            pytest.skip("No orders to test status update")
        
        order = orders[0]
        order_id = order["id"]
        current_status = order.get("order_status", "new")
        
        # Update to a different status
        new_status = "preparing" if current_status != "preparing" else "new"
        
        response = requests.put(
            f"{BASE_URL}/api/admin/orders/{order_id}/status",
            json={"status": new_status},
            headers=auth_headers
        )
        assert response.status_code == 200, f"Status update failed: {response.text}"
        data = response.json()
        
        assert "success" in data, "Missing success field"
        assert data["success"] == True, "success should be True"
        assert "whatsapp_link" in data, "Missing whatsapp_link in response"
        
        # Verify WhatsApp link format
        if data["whatsapp_link"]:
            assert "wa.me" in data["whatsapp_link"], "WhatsApp link should contain wa.me"
            assert "91" in data["whatsapp_link"], "WhatsApp link should have country code"
        
        print(f"✓ Order status updated to {new_status}, WhatsApp link: {data['whatsapp_link'][:50] if data['whatsapp_link'] else 'None'}...")
        
        # Restore original status
        requests.put(
            f"{BASE_URL}/api/admin/orders/{order_id}/status",
            json={"status": current_status},
            headers=auth_headers
        )


class TestAdminEnquiries:
    """Admin enquiries management tests"""
    
    def test_get_enquiries_list(self, auth_headers):
        """Test fetching enquiries list"""
        response = requests.get(f"{BASE_URL}/api/admin/enquiries", headers=auth_headers)
        assert response.status_code == 200, f"Get enquiries failed: {response.text}"
        data = response.json()
        
        assert "enquiries" in data, "Missing enquiries field"
        assert isinstance(data["enquiries"], list), "enquiries should be list"
        
        print(f"✓ Enquiries list: {len(data['enquiries'])} enquiries found")
        
        # If enquiries exist, verify structure
        if data["enquiries"]:
            enquiry = data["enquiries"][0]
            assert "id" in enquiry, "Enquiry missing id"
            assert "name" in enquiry, "Enquiry missing name"
            assert "phone" in enquiry, "Enquiry missing phone"
            assert "status" in enquiry, "Enquiry missing status"
            print(f"  Sample enquiry: {enquiry['name']}, Status: {enquiry['status']}")
    
    def test_update_enquiry_status(self, auth_headers):
        """Test updating enquiry status"""
        # First get an enquiry
        response = requests.get(f"{BASE_URL}/api/admin/enquiries", headers=auth_headers)
        enquiries = response.json().get("enquiries", [])
        
        if not enquiries:
            pytest.skip("No enquiries to test status update")
        
        enquiry = enquiries[0]
        enquiry_id = enquiry["id"]
        current_status = enquiry.get("status", "pending")
        
        # Update to a different status
        new_status = "contacted" if current_status != "contacted" else "pending"
        
        response = requests.put(
            f"{BASE_URL}/api/admin/enquiries/{enquiry_id}/status",
            json={"status": new_status},
            headers=auth_headers
        )
        assert response.status_code == 200, f"Status update failed: {response.text}"
        data = response.json()
        
        assert "success" in data, "Missing success field"
        assert data["success"] == True, "success should be True"
        
        print(f"✓ Enquiry status updated to {new_status}")
        
        # Restore original status
        requests.put(
            f"{BASE_URL}/api/admin/enquiries/{enquiry_id}/status",
            json={"status": current_status},
            headers=auth_headers
        )


class TestAdminProducts:
    """Admin products CRUD tests"""
    
    def test_get_products_list(self, auth_headers):
        """Test fetching products list"""
        response = requests.get(f"{BASE_URL}/api/admin/products", headers=auth_headers)
        assert response.status_code == 200, f"Get products failed: {response.text}"
        data = response.json()
        
        assert "products" in data, "Missing products field"
        assert isinstance(data["products"], list), "products should be list"
        
        print(f"✓ Products list: {len(data['products'])} products found")
        
        # Verify product structure
        if data["products"]:
            product = data["products"][0]
            assert "id" in product, "Product missing id"
            assert "name" in product, "Product missing name"
            assert "category" in product, "Product missing category"
            assert "price" in product, "Product missing price"
            print(f"  Sample product: {product['name']}, Category: {product['category']}, Price: ₹{product['price']}")
    
    def test_create_product(self, auth_headers):
        """Test creating a new product"""
        test_product = {
            "name": "TEST_Chocolate Test Cake",
            "category": "Cakes",
            "price": 999,
            "description": "Test product for automated testing",
            "weight": "1kg",
            "min_quantity": 1
        }
        
        response = requests.post(
            f"{BASE_URL}/api/admin/products",
            json=test_product,
            headers=auth_headers
        )
        assert response.status_code == 200, f"Create product failed: {response.text}"
        data = response.json()
        
        assert "success" in data, "Missing success field"
        assert data["success"] == True, "success should be True"
        assert "product" in data, "Missing product in response"
        
        created_product = data["product"]
        assert created_product["name"] == test_product["name"], "Name mismatch"
        assert created_product["price"] == test_product["price"], "Price mismatch"
        
        print(f"✓ Product created: {created_product['name']} (ID: {created_product['id']})")
        
        # Store product ID for cleanup
        return created_product["id"]
    
    def test_update_product(self, auth_headers):
        """Test updating a product"""
        # First create a product
        test_product = {
            "name": "TEST_Update Test Cake",
            "category": "Cakes",
            "price": 888,
            "description": "Test product for update testing"
        }
        
        create_response = requests.post(
            f"{BASE_URL}/api/admin/products",
            json=test_product,
            headers=auth_headers
        )
        product_id = create_response.json()["product"]["id"]
        
        # Update the product
        updated_data = {
            "name": "TEST_Updated Cake Name",
            "category": "Cakes",
            "price": 1099,
            "description": "Updated description"
        }
        
        response = requests.put(
            f"{BASE_URL}/api/admin/products/{product_id}",
            json=updated_data,
            headers=auth_headers
        )
        assert response.status_code == 200, f"Update product failed: {response.text}"
        data = response.json()
        
        assert "success" in data, "Missing success field"
        assert data["success"] == True, "success should be True"
        
        print(f"✓ Product updated: {updated_data['name']}")
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/admin/products/{product_id}", headers=auth_headers)
    
    def test_delete_product(self, auth_headers):
        """Test deleting a product"""
        # First create a product
        test_product = {
            "name": "TEST_Delete Test Cake",
            "category": "Cakes",
            "price": 777,
            "description": "Test product for delete testing"
        }
        
        create_response = requests.post(
            f"{BASE_URL}/api/admin/products",
            json=test_product,
            headers=auth_headers
        )
        product_id = create_response.json()["product"]["id"]
        
        # Delete the product
        response = requests.delete(
            f"{BASE_URL}/api/admin/products/{product_id}",
            headers=auth_headers
        )
        assert response.status_code == 200, f"Delete product failed: {response.text}"
        data = response.json()
        
        assert "success" in data, "Missing success field"
        assert data["success"] == True, "success should be True"
        
        print(f"✓ Product deleted successfully")


class TestPublicEndpoints:
    """Test public endpoints (no auth required)"""
    
    def test_health_check(self):
        """Test health endpoint"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200, f"Health check failed: {response.text}"
        data = response.json()
        assert data["status"] == "healthy", "Status should be healthy"
        print(f"✓ Health check passed")
    
    def test_get_products_public(self):
        """Test public products endpoint - returns list directly"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200, f"Get products failed: {response.text}"
        data = response.json()
        # Public endpoint returns list directly, not wrapped in "products" key
        assert isinstance(data, list), "Products should be a list"
        assert len(data) > 0, "Should have products"
        print(f"✓ Public products: {len(data)} products")
    
    def test_get_delivery_settings(self):
        """Test delivery settings endpoint"""
        response = requests.get(f"{BASE_URL}/api/delivery-settings")
        assert response.status_code == 200, f"Get delivery settings failed: {response.text}"
        data = response.json()
        assert "delivery_charge" in data, "Missing delivery_charge"
        print(f"✓ Delivery settings: Charge=₹{data['delivery_charge']}")


@pytest.fixture(scope="module", autouse=True)
def cleanup_test_products(auth_headers):
    """Cleanup TEST_ prefixed products after all tests"""
    yield
    # Cleanup
    try:
        response = requests.get(f"{BASE_URL}/api/admin/products", headers=auth_headers)
        if response.status_code == 200:
            products = response.json().get("products", [])
            for product in products:
                if product.get("name", "").startswith("TEST_"):
                    requests.delete(f"{BASE_URL}/api/admin/products/{product['id']}", headers=auth_headers)
                    print(f"Cleaned up test product: {product['name']}")
    except Exception as e:
        print(f"Cleanup error: {e}")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
