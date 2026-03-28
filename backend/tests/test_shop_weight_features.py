"""
Test suite for The Sugar Story Shop - Weight Selector and Product Features
Tests: Product categories, weight variants, cart integration, type labels
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://the-sugar-store.preview.emergentagent.com')

class TestProductsAPI:
    """Test product listing and categories"""
    
    def test_health_check(self):
        """Test API health endpoint"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        print("✓ Health check passed")
    
    def test_get_all_products(self):
        """Test fetching all products"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        assert len(products) > 0
        print(f"✓ Found {len(products)} products")
        return products
    
    def test_product_categories(self):
        """Test that all expected categories exist"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        categories = set(p['category'] for p in products)
        expected_categories = ['Jar Cakes', 'Brownies', 'Tea Cakes', 'Muffins', 'Donuts', 'Cookies', 'Cakes', 'Cheesecakes']
        
        for cat in expected_categories:
            assert cat in categories, f"Missing category: {cat}"
        print(f"✓ All {len(expected_categories)} categories present: {categories}")
    
    def test_cake_weight_variants(self):
        """Test that Cakes have Half Kg and 1 Kg variants"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        cakes = [p for p in products if p['category'] == 'Cakes']
        
        # Check for weight variants in cake names
        half_kg_cakes = [c for c in cakes if 'Half Kg' in c['name']]
        one_kg_cakes = [c for c in cakes if '1 Kg' in c['name']]
        
        assert len(half_kg_cakes) > 0, "No Half Kg cake variants found"
        assert len(one_kg_cakes) > 0, "No 1 Kg cake variants found"
        print(f"✓ Found {len(half_kg_cakes)} Half Kg cakes and {len(one_kg_cakes)} 1 Kg cakes")
    
    def test_cheesecake_weight_variants(self):
        """Test that Cheesecakes have Half Kg and 1 Kg variants"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        cheesecakes = [p for p in products if p['category'] == 'Cheesecakes']
        
        half_kg = [c for c in cheesecakes if 'Half Kg' in c['name']]
        one_kg = [c for c in cheesecakes if '1 Kg' in c['name']]
        
        assert len(half_kg) > 0, "No Half Kg cheesecake variants found"
        assert len(one_kg) > 0, "No 1 Kg cheesecake variants found"
        print(f"✓ Found {len(half_kg)} Half Kg cheesecakes and {len(one_kg)} 1 Kg cheesecakes")
    
    def test_pineapple_cake_pricing(self):
        """Test Pineapple Cake pricing: ½ Kg=₹800, 1 Kg=₹1500"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        pineapple_half = next((p for p in products if 'Pineapple Cake' in p['name'] and 'Half Kg' in p['name']), None)
        pineapple_full = next((p for p in products if 'Pineapple Cake' in p['name'] and '1 Kg' in p['name']), None)
        
        assert pineapple_half is not None, "Pineapple Cake (Half Kg) not found"
        assert pineapple_full is not None, "Pineapple Cake (1 Kg) not found"
        
        assert pineapple_half['price'] == 800, f"Expected ₹800 for Half Kg, got ₹{pineapple_half['price']}"
        assert pineapple_full['price'] == 1500, f"Expected ₹1500 for 1 Kg, got ₹{pineapple_full['price']}"
        print(f"✓ Pineapple Cake pricing correct: Half Kg=₹{pineapple_half['price']}, 1 Kg=₹{pineapple_full['price']}")
    
    def test_non_cake_products_no_weight_variants(self):
        """Test that Jar Cakes, Brownies, Tea Cakes, Muffins, Donuts, Cookies don't have weight variants"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        non_cake_categories = ['Jar Cakes', 'Brownies', 'Tea Cakes', 'Muffins', 'Donuts', 'Cookies']
        
        for category in non_cake_categories:
            category_products = [p for p in products if p['category'] == category]
            weight_variants = [p for p in category_products if 'Half Kg' in p['name'] or '1 Kg' in p['name']]
            assert len(weight_variants) == 0, f"{category} should not have weight variants, found: {[p['name'] for p in weight_variants]}"
        
        print(f"✓ Non-cake categories have no weight variants")
    
    def test_theme_cake_exists(self):
        """Test that Theme Cake exists for custom orders"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        theme_cakes = [p for p in products if 'Theme' in p['name'] and p['category'] == 'Cakes']
        assert len(theme_cakes) > 0, "Theme Cake not found"
        print(f"✓ Found {len(theme_cakes)} Theme Cake variants")
    
    def test_product_has_required_fields(self):
        """Test that products have all required fields"""
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        required_fields = ['id', 'name', 'category', 'price', 'is_available']
        
        for product in products[:5]:  # Check first 5 products
            for field in required_fields:
                assert field in product, f"Product missing field: {field}"
        
        print(f"✓ Products have all required fields")


class TestDeliverySettings:
    """Test delivery settings API"""
    
    def test_get_delivery_settings(self):
        """Test delivery settings endpoint"""
        response = requests.get(f"{BASE_URL}/api/delivery-settings")
        assert response.status_code == 200
        data = response.json()
        
        assert 'delivery_charge' in data
        assert 'free_delivery_threshold' in data
        assert 'time_slots' in data
        
        assert data['delivery_charge'] == 100
        assert data['free_delivery_threshold'] == 1000
        print(f"✓ Delivery settings: charge=₹{data['delivery_charge']}, free threshold=₹{data['free_delivery_threshold']}")


class TestCustomCakeEnquiry:
    """Test custom cake enquiry API"""
    
    def test_submit_custom_cake_enquiry(self):
        """Test submitting a custom cake enquiry"""
        enquiry_data = {
            "id": "test-enquiry-001",
            "name": "TEST_Customer",
            "phone": "9876543210",
            "occasion": "Birthday",
            "delivery_date": "2026-04-01",
            "weight": "1 Kg",
            "flavor": "Chocolate",
            "message": "Test enquiry for theme cake"
        }
        
        response = requests.post(f"{BASE_URL}/api/custom-cake-enquiry", json=enquiry_data)
        assert response.status_code == 200
        data = response.json()
        
        assert data['success'] == True
        assert 'enquiry_id' in data
        print(f"✓ Custom cake enquiry submitted successfully")


class TestCategoryFiltering:
    """Test category filtering"""
    
    def test_filter_by_category(self):
        """Test filtering products by category"""
        categories_to_test = ['Cakes', 'Cheesecakes', 'Jar Cakes', 'Cookies']
        
        for category in categories_to_test:
            response = requests.get(f"{BASE_URL}/api/products", params={"category": category})
            assert response.status_code == 200
            products = response.json()
            
            # All returned products should be from the requested category
            for product in products:
                assert product['category'] == category, f"Expected {category}, got {product['category']}"
            
            print(f"✓ Category filter works for {category}: {len(products)} products")


class TestProductDetails:
    """Test individual product details"""
    
    def test_get_product_by_id(self):
        """Test fetching a specific product by ID"""
        # First get all products to find a valid ID
        response = requests.get(f"{BASE_URL}/api/products")
        assert response.status_code == 200
        products = response.json()
        
        if products:
            product_id = products[0]['id']
            detail_response = requests.get(f"{BASE_URL}/api/products/{product_id}")
            assert detail_response.status_code == 200
            product = detail_response.json()
            
            assert product['id'] == product_id
            print(f"✓ Product detail fetched: {product['name']}")
    
    def test_get_nonexistent_product(self):
        """Test fetching a non-existent product returns 404"""
        response = requests.get(f"{BASE_URL}/api/products/nonexistent-id-12345")
        assert response.status_code == 404
        print("✓ Non-existent product returns 404")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
