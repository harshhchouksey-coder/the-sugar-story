// Mock data for The Sugar Story - Premium Bakery Website

export const brandInfo = {
  name: "The Sugar Story",
  tagline: "Premium Homemade Desserts in Bhopal",
  subTagline: "Crafted with expertise by an Ex Taj Chef • Freshly baked • Premium ingredients • Prepared on Order",
  whatsapp: "+917906759188",
  whatsappLink: "https://wa.me/917906759188?text=Hi!%20I%20would%20like%20to%20place%20an%20order%20from%20The%20Sugar%20Story.",
  instagram: "@thesugar_story",
  instagramLink: "https://instagram.com/thesugar_story",
  city: "Bhopal",
  deliveryNote: "Delivery Available Across Bhopal"
};

export const images = {
  hero: "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=1920&q=80",
  heroOverlay: "https://images.pexels.com/photos/29851702/pexels-photo-29851702.jpeg?w=1920&q=80",
  jarCake1: "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=600&q=80",
  jarCake2: "https://images.unsplash.com/photo-1631114494725-07444d0070f2?w=600&q=80",
  brownie1: "https://images.unsplash.com/photo-1642423927418-fdac74328f85?w=600&q=80",
  brownie2: "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=600&q=80",
  cheesecake1: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600&q=80",
  cheesecake2: "https://images.unsplash.com/photo-1676300185983-d5f242babe34?w=600&q=80",
  cheesecake3: "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?w=600&q=80",
  themeCake1: "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=600&q=80",
  themeCake2: "https://images.unsplash.com/photo-1693059740560-21151639561f?w=600&q=80",
  valentine1: "https://images.pexels.com/photos/20097303/pexels-photo-20097303.jpeg?w=600&q=80",
  valentine2: "https://images.pexels.com/photos/3553703/pexels-photo-3553703.jpeg?w=600&q=80",
  cookies: "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=600&q=80",
  bakeryDisplay: "https://images.unsplash.com/photo-1671217422018-f6a8d8086b63?w=800&q=80",
  redVelvet: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&q=80",
  muffins: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80",
  donuts: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80"
};

export const trustBadges = [
  { icon: "ChefHat", text: "Ex Taj Chef Expertise" },
  { icon: "Cake", text: "Freshly Made" },
  { icon: "Gift", text: "Perfect for Gifting" }
];

export const valentineHampers = [
  {
    id: 1,
    name: "Mini Love Hamper",
    price: 499,
    badge: "Valentine Offer",
    image: "https://images.pexels.com/photos/20097303/pexels-photo-20097303.jpeg?w=400&q=80",
    items: [
      "2 Dessert Jars (Any Flavour)",
      "2 Muffins",
      "1 Greeting Note"
    ]
  },
  {
    id: 2,
    name: "Sweetheart Hamper",
    price: 799,
    badge: "Best Seller",
    image: "https://images.pexels.com/photos/3553703/pexels-photo-3553703.jpeg?w=400&q=80",
    items: [
      "4 Dessert Jars",
      "250g Cookies (Any Flavour)",
      "Gift Packaging"
    ]
  },
  {
    id: 3,
    name: "Couple Special Hamper",
    price: 1199,
    badge: "Valentine Offer",
    image: "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=400&q=80",
    items: [
      "1 Bento Cake",
      "1 Jar Cake / Glass Dessert (Any Flavour)",
      "1 Chocolate Box",
      "Small Rose Bouquet"
    ]
  },
  {
    id: 4,
    name: "Luxury Valentine Hamper",
    price: 1999,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80",
    items: [
      "Half Kg Cheesecake",
      "1 Chocolate Box",
      "1 Muffin (Any Flavour)",
      "1 Special Note for Someone",
      "Small Rose Bouquet"
    ]
  }
];

export const bestSellers = [
  { id: 1, name: "Lotus Biscoff Jar", price: 190, description: "Rich caramel layers with premium biscoff", image: "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=500&q=80" },
  { id: 2, name: "Red Velvet Jar", price: 190, description: "Classic red velvet with cream cheese", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500&q=80" },
  { id: 3, name: "Rasmalai Fusion Jar", price: 190, description: "Traditional meets modern dessert", image: "https://images.unsplash.com/photo-1631114494725-07444d0070f2?w=500&q=80" },
  { id: 4, name: "Chocolate Walnut Brownie", price: 250, description: "Dense, fudgy & loaded with walnuts", image: "https://images.unsplash.com/photo-1642423927418-fdac74328f85?w=500&q=80" },
  { id: 5, name: "Biscoff Cheesecake", price: 1000, description: "Creamy cheesecake with biscoff base", image: "https://images.unsplash.com/photo-1676300185983-d5f242babe34?w=500&q=80" },
  { id: 6, name: "Theme Cake", price: 1400, description: "Custom designed celebration cakes", image: "https://images.unsplash.com/photo-1693059740560-21151639561f?w=500&q=80" }
];

export const menuCategories = {
  jarCakes: {
    title: "Jar Cake / Glass Dessert",
    emoji: "🫙",
    image: "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=300&q=80",
    items: [
      { name: "Pineapple", price: 140, icon: "🍍" },
      { name: "Butterscotch", price: 140, icon: "🍯" },
      { name: "Vanilla Caramel", price: 140, icon: "🍮" },
      { name: "Black Forest", price: 150, icon: "🍒" },
      { name: "White Forest", price: 150, icon: "🤍" },
      { name: "Choco Choco Chip", price: 150, icon: "🍫" },
      { name: "Mix Fruit", price: 170, icon: "🍓" },
      { name: "Blueberry Bliss", price: 170, icon: "🫐" },
      { name: "Oreo Choco", price: 170, icon: "🍪" },
      { name: "Tiramisu", price: 170, icon: "☕" },
      { name: "Rasmalai Fusion", price: 190, icon: "🪔" },
      { name: "Choco Hazelnut", price: 190, icon: "🌰" },
      { name: "Red Velvet", price: 190, icon: "❤️" },
      { name: "Lotus Biscoff", price: 190, icon: "✨" }
    ]
  },
  brownies: {
    title: "Brownie Menu",
    emoji: "🍫",
    image: "https://images.unsplash.com/photo-1642423927418-fdac74328f85?w=300&q=80",
    note: "Other flavours available on pre-order!",
    items: [
      { name: "Chocolate Walnut Brownie", price: 250, weight: "200g", icon: "🌰" },
      { name: "Chocolate Fudge Brownie", price: 250, weight: "200g", icon: "🤎" }
    ]
  },
  teaCakes: {
    title: "Tea Cake Menu",
    emoji: "🍰",
    image: "https://images.unsplash.com/photo-1617996884841-3949eaec3448?w=300&q=80",
    note: "200g Each",
    items: [
      { name: "Banana Walnut Tea Cake", price: 220, icon: "🍌" },
      { name: "Tutti Frutti Tea Cake", price: 200, icon: "🍒" },
      { name: "Dry Fruit Tea Cake", price: 240, icon: "🧡" },
      { name: "Orange Chiffon Slice Cake", price: 200, icon: "🍊" },
      { name: "Marble Tea Cake", price: 210, icon: "🍫" },
      { name: "Coffee Walnut Tea Cake", price: 230, icon: "☕" },
      { name: "Chocolate Chip Tea Cake", price: 220, icon: "🍫" },
      { name: "Rose Pistachio Tea Cake", price: 240, icon: "🌹" },
      { name: "Date & Honey Tea Cake", price: 230, icon: "🍯" }
    ]
  },
  muffins: {
    title: "Muffin Menu",
    emoji: "🧁",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300&q=80",
    note: "Minimum Order Quantity: 5 Muffins",
    items: [
      { name: "Chocolate Muffin", price: 90, icon: "🍫" },
      { name: "Vanilla Muffin", price: 90, icon: "🤍" },
      { name: "Choco Chip Muffin", price: 90, icon: "🍪" },
      { name: "Red Velvet Muffin", price: 110, icon: "❤️" },
      { name: "Blueberry Muffin", price: 110, icon: "🫐" }
    ]
  },
  donuts: {
    title: "Donut Menu",
    emoji: "🍩",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&q=80",
    note: "Minimum Order Quantity: 4 Donuts",
    items: [
      { name: "Bombay Loni Donut", price: 150, icon: "🧈" },
      { name: "Cinnamon Donut", price: 80, icon: "✨" },
      { name: "Chocolate Donut", price: 100, icon: "🍫" }
    ]
  },
  cookies: {
    title: "Cookies Menu",
    emoji: "🍪",
    image: "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=300&q=80",
    note: "200g Each – Premium Quality | Made with premium ingredients • Pure desi ghee & 100% butter • Eggless | Minimum Order: 200g per flavour",
    items: [
      { name: "Salted Cookies", price: 200, icon: "🧂" },
      { name: "Coconut Cookies", price: 220, icon: "🥥" },
      { name: "Vanilla Butter Cookies", price: 200, icon: "🤍" },
      { name: "Choco Chip Cookies", price: 240, icon: "🍪" },
      { name: "Oats Cookies", price: 250, icon: "🌾" },
      { name: "Ragi Cookies", price: 250, icon: "🌿" },
      { name: "Desi Ghee Nankhatai", price: 280, icon: "🪔" }
    ]
  }
};

export const cakes = [
  { name: "Theme Cakes", halfKg: 1400, oneKg: 2500, icon: "🎂", image: "https://images.unsplash.com/photo-1693059740560-21151639561f?w=400&q=80" },
  { name: "Pineapple Cake", halfKg: 800, oneKg: 1500, icon: "🍍", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80" },
  { name: "Butterscotch Cake", halfKg: 800, oneKg: 1500, icon: "🥮", image: "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=400&q=80" },
  { name: "Mix Fruit Cake", halfKg: 900, oneKg: 1700, icon: "🍓", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
  { name: "Red Velvet Cake", halfKg: 1000, oneKg: 1800, icon: "❤️", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&q=80" },
  { name: "Hazelnut Cake", halfKg: 1000, oneKg: 1800, icon: "🍫", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80" },
  { name: "Truffle Cake", halfKg: 900, oneKg: 1700, icon: "🍫", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&q=80" },
  { name: "Black Forest Cake", halfKg: 800, oneKg: 1500, icon: "🍒", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&q=80" }
];

export const cheesecakes = [
  { name: "Biscoff Cheesecake", halfKg: 1000, oneKg: 1800, icon: "🍪", image: "https://images.unsplash.com/photo-1676300185983-d5f242babe34?w=400&q=80" },
  { name: "New York Cheesecake", halfKg: 900, oneKg: 1700, icon: "🗽", image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80" },
  { name: "Oreo Cheesecake", halfKg: 900, oneKg: 1700, icon: "🍫", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80" },
  { name: "Blueberry Cheesecake", halfKg: 1000, oneKg: 1800, icon: "🫐", image: "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?w=400&q=80" },
  { name: "Strawberry Cold Cheesecake", halfKg: 800, oneKg: 1500, icon: "🍓", image: "https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=400&q=80" },
  { name: "Classic Cold Cheesecake", halfKg: 800, oneKg: 1500, icon: "🤍", image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80" }
];

export const offers = [
  {
    id: 1,
    title: "Flat ₹50 OFF",
    description: "On orders above ₹499",
    icon: "Tag"
  },
  {
    id: 2,
    title: "Free Delivery",
    description: "On orders above ₹999 (Bhopal)",
    icon: "Truck"
  },
  {
    id: 3,
    title: "Combo Deal",
    description: "Buy 4 jars + get 1 muffin at ₹49",
    icon: "Gift"
  }
];

export const testimonials = [
  { id: 1, text: "Super fresh and premium taste! The Biscoff jar was absolutely divine. Best desserts I've had in Bhopal!", author: "Priya S.", rating: 5 },
  { id: 2, text: "Best jar cakes in Bhopal. Ordered for my anniversary and the theme cake was perfection!", author: "Rahul M.", rating: 5 },
  { id: 3, text: "Theme cake design exceeded expectations. The attention to detail shows the Ex Taj Chef expertise!", author: "Sneha K.", rating: 5 },
  { id: 4, text: "Loved the Biscoff cheesecake! So creamy and rich. Already ordered again for my friend's birthday.", author: "Amit P.", rating: 5 }
];

export const faqs = [
  { question: "Do you take bulk orders?", answer: "Yes, we accept bulk orders for parties, corporate events, and special occasions. Contact us on WhatsApp for bulk pricing and customization options." },
  { question: "Do you customize cakes?", answer: "Absolutely! All cakes can be customized – themes, designs, any size (half kg to multi-tier), flavor variations. Share your vision on WhatsApp!" },
  { question: "How to place order?", answer: "Simply message us on WhatsApp (+91 7906759188) or Instagram DM (@thesugar_story) with your requirements. We'll confirm availability and guide you through." },
  { question: "Delivery available?", answer: "Yes, we deliver across Bhopal. Delivery charges may apply based on location. Confirm your exact address on WhatsApp." },
  { question: "Do you make eggless items?", answer: "All our cookies are 100% eggless, made with pure desi ghee & butter. For other items, please confirm on WhatsApp - we can customize most recipes!" }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Valentine Hampers", href: "#valentine" },
  { name: "Menu", href: "#menu" },
  { name: "Cakes", href: "#cakes" },
  { name: "Cheesecakes", href: "#cheesecakes" },
  { name: "Offers", href: "#offers" },
  { name: "Order", href: "#order" },
  { name: "Contact", href: "#contact" }
];

export const instagramPosts = [
  { id: 1, image: "https://images.unsplash.com/photo-1629980173150-90bb43d8ac50?w=300&q=80", alt: "Jar cake in Bhopal – The Sugar Story" },
  { id: 2, image: "https://images.unsplash.com/photo-1571622840901-92ae138bd36e?w=300&q=80", alt: "Custom theme cake in Bhopal" },
  { id: 3, image: "https://images.unsplash.com/photo-1642423927418-fdac74328f85?w=300&q=80", alt: "Chocolate brownie in Bhopal" },
  { id: 4, image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=300&q=80", alt: "Cheesecake delivery in Bhopal" },
  { id: 5, image: "https://images.pexels.com/photos/20097303/pexels-photo-20097303.jpeg?w=300&q=80", alt: "Valentine hamper in Bhopal" },
  { id: 6, image: "https://images.unsplash.com/photo-1657875857196-433c94fc9666?w=300&q=80", alt: "Premium cookies in Bhopal" }
];
