"""
Seed script to populate The Sugar Story database with products
Run with: python seed_products.py
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os
from pathlib import Path
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Products data
PRODUCTS = [
    # Jar Cakes / Glass Desserts
    {"name": "Pineapple Jar", "category": "Jar Cakes", "price": 140, "description": "Refreshing pineapple layers with cream", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Butterscotch Jar", "category": "Jar Cakes", "price": 140, "description": "Crunchy butterscotch with caramel swirls", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Vanilla Caramel Jar", "category": "Jar Cakes", "price": 140, "description": "Classic vanilla with rich caramel", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Black Forest Jar", "category": "Jar Cakes", "price": 150, "description": "Chocolate, cherry & cream delight", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "White Forest Jar", "category": "Jar Cakes", "price": 150, "description": "White chocolate with cherry compote", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Choco Choco Chip Jar", "category": "Jar Cakes", "price": 150, "description": "Double chocolate indulgence", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Mix Fruit Jar", "category": "Jar Cakes", "price": 170, "description": "Fresh seasonal fruits with cream", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Blueberry Bliss Jar", "category": "Jar Cakes", "price": 170, "description": "Fresh blueberry compote layers", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Oreo Choco Jar", "category": "Jar Cakes", "price": 170, "description": "Crushed oreos with chocolate cream", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Tiramisu Jar", "category": "Jar Cakes", "price": 170, "description": "Italian coffee-flavored delight", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Rasmalai Fusion Jar", "category": "Jar Cakes", "price": 190, "description": "Traditional Indian fusion dessert", "image": "https://images.unsplash.com/photo-1631114494725-07444d0070f2?w=500&q=80", "min_quantity": 1},
    {"name": "Choco Hazelnut Jar", "category": "Jar Cakes", "price": 190, "description": "Rich chocolate with roasted hazelnuts", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    {"name": "Red Velvet Jar", "category": "Jar Cakes", "price": 190, "description": "Classic red velvet with cream cheese", "image": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500&q=80", "min_quantity": 1},
    {"name": "Lotus Biscoff Jar", "category": "Jar Cakes", "price": 190, "description": "Premium biscoff with caramel layers", "image": "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80", "min_quantity": 1},
    
    # Brownies
    {"name": "Chocolate Walnut Brownie", "category": "Brownies", "price": 250, "description": "Dense fudgy brownie loaded with walnuts", "image": "https://images.unsplash.com/photo-1642423927418-fdac74328f85?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Chocolate Fudge Brownie", "category": "Brownies", "price": 250, "description": "Ultra rich chocolate fudge brownie", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    
    # Tea Cakes
    {"name": "Banana Walnut Tea Cake", "category": "Tea Cakes", "price": 220, "description": "Moist banana cake with crunchy walnuts", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Tutti Frutti Tea Cake", "category": "Tea Cakes", "price": 200, "description": "Colorful frutti bits in soft cake", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Dry Fruit Tea Cake", "category": "Tea Cakes", "price": 240, "description": "Loaded with premium dry fruits", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Orange Chiffon Slice Cake", "category": "Tea Cakes", "price": 200, "description": "Light & fluffy orange flavored cake", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Marble Tea Cake", "category": "Tea Cakes", "price": 210, "description": "Vanilla & chocolate swirl cake", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Coffee Walnut Tea Cake", "category": "Tea Cakes", "price": 230, "description": "Aromatic coffee cake with walnuts", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Chocolate Chip Tea Cake", "category": "Tea Cakes", "price": 220, "description": "Soft cake studded with chocolate chips", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Rose Pistachio Tea Cake", "category": "Tea Cakes", "price": 240, "description": "Fragrant rose with crunchy pistachios", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Date & Honey Tea Cake", "category": "Tea Cakes", "price": 230, "description": "Natural sweetness from dates & honey", "image": "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=500&q=80", "weight": "200g", "min_quantity": 1},
    
    # Muffins
    {"name": "Chocolate Muffin", "category": "Muffins", "price": 90, "description": "Rich chocolate muffin", "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80", "min_quantity": 5},
    {"name": "Vanilla Muffin", "category": "Muffins", "price": 90, "description": "Classic vanilla muffin", "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80", "min_quantity": 5},
    {"name": "Choco Chip Muffin", "category": "Muffins", "price": 90, "description": "Loaded with chocolate chips", "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80", "min_quantity": 5},
    {"name": "Red Velvet Muffin", "category": "Muffins", "price": 110, "description": "Red velvet with cream cheese swirl", "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80", "min_quantity": 5},
    {"name": "Blueberry Muffin", "category": "Muffins", "price": 110, "description": "Bursting with fresh blueberries", "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80", "min_quantity": 5},
    
    # Donuts
    {"name": "Bombay Loni Donut", "category": "Donuts", "price": 150, "description": "Premium butter-rich donut", "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80", "min_quantity": 4},
    {"name": "Cinnamon Donut", "category": "Donuts", "price": 80, "description": "Warm cinnamon sugar coated", "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80", "min_quantity": 4},
    {"name": "Chocolate Donut", "category": "Donuts", "price": 100, "description": "Rich chocolate glazed donut", "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80", "min_quantity": 4},
    
    # Cookies
    {"name": "Salted Cookies", "category": "Cookies", "price": 200, "description": "Perfect balance of sweet & salty", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Coconut Cookies", "category": "Cookies", "price": 220, "description": "Crispy cookies with desiccated coconut", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Vanilla Butter Cookies", "category": "Cookies", "price": 200, "description": "Melt-in-mouth butter cookies", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Choco Chip Cookies", "category": "Cookies", "price": 240, "description": "Loaded with chocolate chips", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Oats Cookies", "category": "Cookies", "price": 250, "description": "Healthy oats cookies", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Ragi Cookies", "category": "Cookies", "price": 250, "description": "Nutritious ragi cookies", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    {"name": "Desi Ghee Nankhatai", "category": "Cookies", "price": 280, "description": "Traditional nankhatai with pure ghee", "image": "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=500&q=80", "weight": "200g", "min_quantity": 1},
    
    # Cakes
    {"name": "Theme Cake (Half Kg)", "category": "Cakes", "price": 1400, "description": "Custom designed celebration cake", "image": "https://images.unsplash.com/photo-1693059740560-21151639561f?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Theme Cake (1 Kg)", "category": "Cakes", "price": 2500, "description": "Custom designed celebration cake", "image": "https://images.unsplash.com/photo-1693059740560-21151639561f?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Pineapple Cake (Half Kg)", "category": "Cakes", "price": 800, "description": "Fresh pineapple cream cake", "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Pineapple Cake (1 Kg)", "category": "Cakes", "price": 1500, "description": "Fresh pineapple cream cake", "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Butterscotch Cake (Half Kg)", "category": "Cakes", "price": 800, "description": "Crunchy butterscotch delight", "image": "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Butterscotch Cake (1 Kg)", "category": "Cakes", "price": 1500, "description": "Crunchy butterscotch delight", "image": "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Mix Fruit Cake (Half Kg)", "category": "Cakes", "price": 900, "description": "Assorted seasonal fruits cake", "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Mix Fruit Cake (1 Kg)", "category": "Cakes", "price": 1700, "description": "Assorted seasonal fruits cake", "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Red Velvet Cake (Half Kg)", "category": "Cakes", "price": 1000, "description": "Classic red velvet with cream cheese", "image": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Red Velvet Cake (1 Kg)", "category": "Cakes", "price": 1800, "description": "Classic red velvet with cream cheese", "image": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Hazelnut Cake (Half Kg)", "category": "Cakes", "price": 1000, "description": "Rich chocolate with roasted hazelnuts", "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Hazelnut Cake (1 Kg)", "category": "Cakes", "price": 1800, "description": "Rich chocolate with roasted hazelnuts", "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Truffle Cake (Half Kg)", "category": "Cakes", "price": 900, "description": "Decadent chocolate truffle cake", "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Truffle Cake (1 Kg)", "category": "Cakes", "price": 1700, "description": "Decadent chocolate truffle cake", "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Black Forest Cake (Half Kg)", "category": "Cakes", "price": 800, "description": "Classic chocolate cherry cake", "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Black Forest Cake (1 Kg)", "category": "Cakes", "price": 1500, "description": "Classic chocolate cherry cake", "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    
    # Cheesecakes
    {"name": "Biscoff Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 1000, "description": "Creamy cheesecake with biscoff base", "image": "https://images.unsplash.com/photo-1676300185983-d5f242babe34?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Biscoff Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1800, "description": "Creamy cheesecake with biscoff base", "image": "https://images.unsplash.com/photo-1676300185983-d5f242babe34?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "New York Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 900, "description": "Classic New York style cheesecake", "image": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "New York Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1700, "description": "Classic New York style cheesecake", "image": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Oreo Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 900, "description": "Cookies & cream cheesecake", "image": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Oreo Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1700, "description": "Cookies & cream cheesecake", "image": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Blueberry Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 1000, "description": "Fresh blueberry topped cheesecake", "image": "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Blueberry Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1800, "description": "Fresh blueberry topped cheesecake", "image": "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Strawberry Cold Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 800, "description": "Refreshing strawberry cheesecake", "image": "https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Strawberry Cold Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1500, "description": "Refreshing strawberry cheesecake", "image": "https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    {"name": "Classic Cold Cheesecake (Half Kg)", "category": "Cheesecakes", "price": 800, "description": "Simple classic cheesecake", "image": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&q=80", "weight": "500g", "min_quantity": 1},
    {"name": "Classic Cold Cheesecake (1 Kg)", "category": "Cheesecakes", "price": 1500, "description": "Simple classic cheesecake", "image": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&q=80", "weight": "1kg", "min_quantity": 1},
    
    # Valentine Hampers
    {"name": "Mini Love Hamper", "category": "Valentine Hampers", "price": 499, "description": "2 Dessert Jars, 2 Muffins, Greeting Note", "image": "https://images.pexels.com/photos/20097303/pexels-photo-20097303.jpeg?w=500&q=80", "min_quantity": 1},
    {"name": "Sweetheart Hamper", "category": "Valentine Hampers", "price": 799, "description": "4 Dessert Jars, 250g Cookies, Gift Packaging", "image": "https://images.pexels.com/photos/3553703/pexels-photo-3553703.jpeg?w=500&q=80", "min_quantity": 1},
    {"name": "Couple Special Hamper", "category": "Valentine Hampers", "price": 1199, "description": "Bento Cake, Jar Cake, Chocolate Box, Rose Bouquet", "image": "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=500&q=80", "min_quantity": 1},
    {"name": "Luxury Valentine Hamper", "category": "Valentine Hampers", "price": 1999, "description": "Half Kg Cheesecake, Chocolate Box, Muffin, Note, Rose Bouquet", "image": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500&q=80", "min_quantity": 1},
]

async def seed_products():
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ.get('DB_NAME', 'thesugarstory')]
    
    # Clear existing products
    await db.products.delete_many({})
    print("Cleared existing products")
    
    # Insert new products
    for product_data in PRODUCTS:
        product = {
            "id": str(uuid.uuid4()),
            "name": product_data["name"],
            "category": product_data["category"],
            "price": product_data["price"],
            "description": product_data.get("description", ""),
            "image": product_data.get("image", ""),
            "weight": product_data.get("weight", ""),
            "is_available": True,
            "min_quantity": product_data.get("min_quantity", 1),
            "created_at": datetime.utcnow()
        }
        await db.products.insert_one(product)
    
    print(f"✅ Seeded {len(PRODUCTS)} products successfully!")
    
    # Verify
    count = await db.products.count_documents({})
    print(f"Total products in database: {count}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_products())
