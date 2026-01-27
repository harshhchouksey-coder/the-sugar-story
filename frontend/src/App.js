import { Helmet } from "react-helmet";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <div className="App">
      <Helmet>
        <title>The Sugar Story | Best Bakery in Bhopal for Cakes, Jar Cakes & Desserts</title>
        <meta name="description" content="Order premium homemade cakes, jar desserts, brownies, cookies & cheesecakes in Bhopal. Crafted with expertise by Ex Taj Chef. Delivery across Bhopal. Custom theme cakes & Valentine hampers available." />
        <meta name="keywords" content="bakery in bhopal, best bakery in bhopal, dessert shop in bhopal, homemade desserts in bhopal, cake delivery in bhopal, jar cakes in bhopal, custom cakes in bhopal, theme cakes bhopal, cheesecake in bhopal, brownies in bhopal" />
        <meta property="og:title" content="The Sugar Story | Premium Homemade Desserts in Bhopal" />
        <meta property="og:description" content="Premium homemade desserts crafted with expertise by Ex Taj Chef. Jar cakes, brownies, cheesecakes, custom theme cakes. Delivery across Bhopal." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://thesugarstory.co.in" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Bakery",
              "name": "The Sugar Story",
              "description": "Premium homemade bakery in Bhopal offering jar cakes, brownies, cheesecakes, cookies, donuts and custom theme cakes. Crafted with expertise by an Ex Taj Chef.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bhopal",
                "addressRegion": "Madhya Pradesh",
                "addressCountry": "IN"
              },
              "telephone": "+917906759188",
              "sameAs": [
                "https://instagram.com/thesugar_story"
              ],
              "servesCuisine": "Desserts, Cakes, Bakery Items",
              "priceRange": "₹₹"
            }
          `}
        </script>
      </Helmet>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
