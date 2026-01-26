// Mock data for The Sugar Story - Premium Bakery Website

export const brandInfo = {
  name: "The Sugar Story",
  tagline: "Premium Homemade Desserts in Bhopal",
  subTagline: "Crafted by an Ex-Taj Chef • Freshly baked • Premium ingredients • Made to order",
  whatsapp: "+917906759188",
  whatsappLink: "https://wa.me/917906759188",
  instagram: "@thesugar_story",
  instagramLink: "https://instagram.com/thesugar_story",
  city: "Bhopal",
  deliveryNote: "Delivery Available Across Bhopal"
};

export const trustBadges = [
  { icon: "ChefHat", text: "Ex-Taj Chef" },
  { icon: "Cake", text: "Freshly Made" },
  { icon: "Gift", text: "Perfect for Gifting" }
];

export const valentineHampers = [
  {
    id: 1,
    name: "Mini Love Hamper",
    price: 499,
    badge: "Valentine Offer",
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
    items: [
      "1 Bento / Mini Cake",
      "4 Dessert Jars",
      "4 Donuts"
    ]
  },
  {
    id: 4,
    name: "Luxury Valentine Hamper",
    price: 1999,
    badge: "Premium",
    items: [
      "1 Half Kg Cake (Any Flavour)",
      "1 Cheesecake (Half Kg)",
      "Premium Gift Box + Note"
    ]
  }
];

export const bestSellers = [
  { id: 1, name: "Lotus Biscoff Jar", price: 150, description: "Freshly made, premium taste", image: "biscoff" },
  { id: 2, name: "Red Velvet Jar", price: 150, description: "Freshly made, premium taste", image: "redvelvet" },
  { id: 3, name: "Rasmalai Fusion Jar", price: 130, description: "Freshly made, premium taste", image: "rasmalai" },
  { id: 4, name: "Chocolate Walnut Brownie", price: 250, description: "Freshly made, premium taste", image: "brownie" },
  { id: 5, name: "Biscoff Cheesecake", price: 1000, description: "Freshly made, premium taste", image: "cheesecake" },
  { id: 6, name: "Theme Cake", price: 1400, description: "Freshly made, premium taste", image: "themecake" }
];

export const menuCategories = {
  jarCakes: {
    title: "Jar Cake / Dessert Jar",
    emoji: "🫙",
    items: [
      { name: "Pineapple", price: 100, icon: "🍍" },
      { name: "Butterscotch Crunch", price: 100, icon: "🍯" },
      { name: "Vanilla Caramel Swirl", price: 100, icon: "🍮" },
      { name: "Black Forest", price: 100, icon: "🍒" },
      { name: "White Forest", price: 100, icon: "🤍" },
      { name: "Mix Fruit", price: 120, icon: "🍓" },
      { name: "Chocolate Choco Chip", price: 120, icon: "🍫" },
      { name: "Blueberry Bliss", price: 120, icon: "🫐" },
      { name: "Oreo Chocolate", price: 120, icon: "🍪" },
      { name: "Tiramisu", price: 120, icon: "☕" },
      { name: "Rasmalai Fusion", price: 130, icon: "🪔" },
      { name: "Chocolate Hazelnut", price: 140, icon: "🌰" },
      { name: "Red Velvet", price: 150, icon: "❤️" },
      { name: "Lotus Biscoff", price: 150, icon: "✨" }
    ]
  },
  brownies: {
    title: "Brownie Menu",
    emoji: "🍫",
    note: "Other flavours available on pre-order!",
    items: [
      { name: "Chocolate Walnut Brownie", price: 250, weight: "250g", icon: "🌰" },
      { name: "Chocolate Fudge Brownie", price: 250, weight: "250g", icon: "🤎" }
    ]
  },
  teaCakes: {
    title: "Tea Cake Menu",
    emoji: "🍰",
    note: "250g Each",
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
    note: "250g Each – Premium Quality | Made with premium ingredients • Pure desi ghee & 100% butter • Eggless | Minimum Order: 250g per flavour",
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
  { name: "Theme Cakes", halfKg: 1400, oneKg: 2300, icon: "🎂" },
  { name: "Pineapple Cake", halfKg: 800, oneKg: 1500, icon: "🍍" },
  { name: "Butterscotch Cake", halfKg: 800, oneKg: 1500, icon: "🥮" },
  { name: "Mix Fruit Cake", halfKg: 900, oneKg: 1700, icon: "🍓" },
  { name: "Red Velvet Cake", halfKg: 1000, oneKg: 1800, icon: "❤️" },
  { name: "Hazelnut Cake", halfKg: 1000, oneKg: 1800, icon: "🍫" },
  { name: "Truffle Cake", halfKg: 900, oneKg: 1700, icon: "🍫" },
  { name: "Black Forest Cake", halfKg: 800, oneKg: 1500, icon: "🍒" }
];

export const cheesecakes = [
  { name: "Biscoff Cheesecake", halfKg: 1000, oneKg: 1800, icon: "🍪" },
  { name: "New York Cheesecake", halfKg: 900, oneKg: 1700, icon: "🗽" },
  { name: "Oreo Cheesecake", halfKg: 900, oneKg: 1700, icon: "🍫" },
  { name: "Blueberry Cheesecake", halfKg: 1000, oneKg: 1800, icon: "🫐" },
  { name: "Strawberry Cold Cheesecake", halfKg: 800, oneKg: 1500, icon: "🍓" },
  { name: "Classic Cold Cheesecake", halfKg: 800, oneKg: 1500, icon: "🤍" }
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
  { id: 1, text: "Super fresh and premium taste!", author: "Priya S." },
  { id: 2, text: "Best jar cakes in Bhopal.", author: "Rahul M." },
  { id: 3, text: "Theme cake design was perfect.", author: "Sneha K." },
  { id: 4, text: "Loved the Biscoff cheesecake!", author: "Amit P." }
];

export const faqs = [
  { question: "Do you take bulk orders?", answer: "Yes, we accept bulk orders for parties, corporate events, and special occasions. Contact us on WhatsApp for bulk pricing." },
  { question: "Do you customize cakes?", answer: "Yes, all cakes can be customized – themes, designs, any size (half kg to multi-tier), flavor variations." },
  { question: "How to place order?", answer: "Simply message us on WhatsApp (+91 7906759188) or Instagram DM (@thesugar_story) with your requirements." },
  { question: "Delivery available?", answer: "Yes, we deliver across Bhopal. Confirm your exact location on WhatsApp for delivery availability." },
  { question: "Do you make eggless items?", answer: "All our cookies are 100% eggless. For other items, please confirm on WhatsApp." }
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
  { id: 1, type: "jar", alt: "Dessert jar in Bhopal" },
  { id: 2, type: "cake", alt: "Custom theme cake in Bhopal" },
  { id: 3, type: "brownie", alt: "Chocolate brownie in Bhopal" },
  { id: 4, type: "cheesecake", alt: "Cheesecake delivery in Bhopal" },
  { id: 5, type: "hamper", alt: "Valentine hamper in Bhopal" },
  { id: 6, type: "cookies", alt: "Premium cookies in Bhopal" }
];
