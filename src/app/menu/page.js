"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Coffee, Sparkles, Filter, Search, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function MenuPage() {
  const categories = [
    { id: "all", name: "All Offerings" },
    { id: "classic", name: "Daily Classics" },
    { id: "specialty", name: "Chef Specialties" },
    { id: "seasonal", name: "Seasonal Creations" },
    { id: "drinks", name: "Espresso & Coffee" },
  ];

  const menuItems = [
    // CLASSICS
    {
      id: "classic-1",
      category: "classic",
      title: "San Ramon Glazed Royale",
      desc: "Our gold standard melt-in-your-mouth yeast donut glazed in Madagascar vanilla bean glaze.",
      price: "$3.50",
      allergens: ["Dairy", "Gluten"],
      rating: 4.9,
      isBestSeller: true,
      emoji: "🍩",
    },
    {
      id: "classic-2",
      category: "classic",
      title: "Silky Chocolate Iced Ring",
      desc: "Fluffy glazed ring coated in rich, velvety organic Belgian milk chocolate frosting.",
      price: "$3.50",
      allergens: ["Dairy", "Gluten"],
      rating: 4.8,
      emoji: "🍫",
    },
    {
      id: "classic-3",
      category: "classic",
      title: "Old Fashioned Sour Cream",
      desc: "Crumbly, cake-style donut with a crunchy exterior and rich vanilla glaze.",
      price: "$3.75",
      allergens: ["Dairy", "Gluten", "Eggs"],
      rating: 4.7,
      emoji: "🍯",
    },
    {
      id: "classic-4",
      category: "classic",
      title: "Cinnamon Sugar Twist",
      desc: "Twisted ribbon yeast dough rolled while hot in organic cinnamon and organic sugar.",
      price: "$3.50",
      allergens: ["Gluten"],
      rating: 4.6,
      emoji: "🥨",
    },
    {
      id: "classic-5",
      category: "classic",
      title: "Raspberry Jelly Filled",
      desc: "Sugar-dusted shell generously filled with house-simmered local raspberry jam.",
      price: "$3.95",
      allergens: ["Gluten"],
      rating: 4.8,
      emoji: "🍓",
    },

    // SPECIALTIES
    {
      id: "specialty-1",
      category: "specialty",
      title: "Maple Bacon Bliss",
      desc: "Our signature fluffy donut glazed in real maple syrup, topped with thick-cut crispy smoked bacon.",
      price: "$4.50",
      allergens: ["Gluten", "Pork"],
      rating: 5.0,
      isBestSeller: true,
      emoji: "🥓",
    },
    {
      id: "specialty-2",
      category: "specialty",
      title: "Salted Caramel Custard",
      desc: "Filled with house-made salted caramel custard, glazed in chocolate and dusted with gold flakes.",
      price: "$4.75",
      allergens: ["Dairy", "Gluten", "Eggs"],
      rating: 4.9,
      emoji: "🍮",
    },
    {
      id: "specialty-3",
      category: "specialty",
      title: "Cookies & Cream Dream",
      desc: "Fluffy yeast donut dipped in vanilla cream frosting and crusted with crushed chocolate Oreos.",
      price: "$4.50",
      allergens: ["Dairy", "Gluten"],
      rating: 4.7,
      emoji: "🍪",
    },
    {
      id: "specialty-4",
      category: "specialty",
      title: "Ceremonial Matcha Glaze",
      desc: "Rich cake ring coated in organic Japanese Uji ceremonial matcha white-chocolate glaze.",
      price: "$4.50",
      allergens: ["Dairy", "Gluten"],
      rating: 4.8,
      emoji: "🍵",
    },
    {
      id: "specialty-5",
      category: "specialty",
      title: "Lemon Blueberry Crown",
      desc: "Sweet lemon-glaze donut topped with a swirl of vanilla cream and fresh local California blueberries.",
      price: "$4.25",
      allergens: ["Dairy", "Gluten"],
      rating: 4.9,
      emoji: "🍋",
    },

    // SEASONAL
    {
      id: "seasonal-1",
      category: "seasonal",
      title: "Pumpkin Spice Custard",
      desc: "Autumn specialty filled with spiced local pumpkin custard, glazed and dusted with pumpkin spices.",
      price: "$4.95",
      allergens: ["Dairy", "Gluten", "Eggs"],
      rating: 4.9,
      emoji: "🎃",
    },
    {
      id: "seasonal-2",
      category: "seasonal",
      title: "Strawberry Shortcake Crown",
      desc: "Raised ring sliced and stuffed with organic sweetened whipped cream and fresh organic San Ramon strawberries.",
      price: "$4.95",
      allergens: ["Dairy", "Gluten"],
      rating: 5.0,
      isBestSeller: true,
      emoji: "🍰",
    },
    {
      id: "seasonal-3",
      category: "seasonal",
      title: "Toasted Coconut Lime",
      desc: "Key lime glaze topped with organic toasted coconut flakes and lime zest. Extremely fresh and tropical.",
      price: "$4.75",
      allergens: ["Gluten", "Coconut"],
      rating: 4.7,
      emoji: "🥥",
    },

    // DRINKS
    {
      id: "drink-1",
      category: "drinks",
      title: "Signature Cold Brew",
      desc: "Premium single-origin beans steeped in-house for 18 hours. Ultra smooth and naturally sweet.",
      price: "$4.50",
      rating: 4.9,
      isBestSeller: true,
      emoji: "🧊",
    },
    {
      id: "drink-2",
      category: "drinks",
      title: "Madagascar Vanilla Latte",
      desc: "Double shot of premium local espresso, vanilla bean syrup, and perfectly steamed organic milk.",
      price: "$4.95",
      allergens: ["Dairy"],
      rating: 4.8,
      emoji: "☕",
    },
    {
      id: "drink-3",
      category: "drinks",
      title: "Baker's Blend Drip Coffee",
      desc: "Freshly brewed medium roast blend. Robust, aromatic, and roasted locally to pair perfectly with sweet glazes.",
      price: "$3.00",
      rating: 4.7,
      emoji: "☕",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content" style={{ padding: "60px 0 100px" }}>
        <div className="section-container">
          {/* Page Title */}
          <div className="section-title-wrapper">
            <span className="section-badge">Handcrafted Sweetness</span>
            <h1 className="section-title" style={{ fontSize: "3rem" }}>
              The Digby's Fresh Menu
            </h1>
            <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
              Every donut is baked from scratch daily in San Ramon. Explore our gourmet collection of classics, 
              custom creations, and locally roasted espresso.
            </p>
          </div>

          {/* Search & Category Filter Hub */}
          <div
            style={{
              background: "var(--color-white)",
              borderRadius: "var(--radius-lg)",
              padding: "24px",
              boxShadow: "var(--shadow-sm)",
              border: "1px solid rgba(92, 61, 46, 0.05)",
              marginBottom: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Search Input */}
            <div style={{ position: "relative", width: "100%" }}>
              <Search
                size={20}
                style={{
                  position: "absolute",
                  left: "20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--color-chocolate)",
                  opacity: 0.5,
                }}
              />
              <input
                type="text"
                placeholder="Search donuts (e.g. Maple, Vanilla, Matcha, Cold Brew)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{ paddingLeft: "52px" }}
              />
            </div>

            {/* Category Tabs */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                borderTop: "1px solid rgba(92, 61, 46, 0.08)",
                paddingTop: "20px",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "var(--radius-full)",
                    border: "none",
                    fontFamily: "var(--font-headings)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    background: activeCategory === cat.id ? "var(--color-chocolate)" : "var(--color-pink-light)",
                    color: activeCategory === cat.id ? "var(--color-cream)" : "var(--color-chocolate)",
                    transition: "all var(--transition-fast)",
                    boxShadow: activeCategory === cat.id ? "var(--shadow-sm)" : "none",
                  }}
                >
                  {cat.id === "drinks" ? "☕ " : cat.id === "specialty" ? "✨ " : cat.id === "seasonal" ? "🍁 " : ""}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <motion.div
            layout
            className="card-grid"
            style={{ minHeight: "400px" }}
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="premium-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "28px",
                    background: item.isBestSeller ? "var(--color-glaze-light)" : "var(--color-white)",
                    borderColor: item.isBestSeller ? "var(--color-pink)" : "rgba(92,61,46,0.04)",
                  }}
                  whileHover={{ y: -6, boxShadow: "var(--shadow-md)" }}
                >
                  <div>
                    {/* Badge & Rating bar */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                      <span
                        style={{
                          fontSize: "2rem",
                          lineHeight: 1,
                        }}
                      >
                        {item.emoji}
                      </span>

                      <div style={{ display: "flex", gap: "8px" }}>
                        {item.isBestSeller && (
                          <span
                            style={{
                              background: "var(--color-pink-dark)",
                              color: "var(--color-white)",
                              fontFamily: "var(--font-headings)",
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              textTransform: "uppercase",
                              padding: "4px 10px",
                              borderRadius: "var(--radius-full)",
                            }}
                          >
                            Popular
                          </span>
                        )}
                        <span
                          style={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "var(--color-chocolate)",
                            display: "flex",
                            alignItems: "center",
                            gap: "2px",
                          }}
                        >
                          <Star size={14} style={{ fill: "var(--color-pink)", color: "var(--color-pink)" }} />
                          {item.rating}
                        </span>
                      </div>
                    </div>

                    <h3 style={{ fontSize: "1.35rem", marginBottom: "8px", color: "var(--color-chocolate-dark)" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.92rem", marginBottom: "16px" }}>{item.desc}</p>
                  </div>

                  <div>
                    {/* Allergens block */}
                    {item.allergens && item.allergens.length > 0 && (
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
                        {item.allergens.map((alg) => (
                          <span
                            key={alg}
                            style={{
                              fontSize: "0.75rem",
                              background: "rgba(92, 61, 46, 0.05)",
                              color: "var(--color-text-muted)",
                              padding: "2px 8px",
                              borderRadius: "var(--radius-sm)",
                              fontWeight: 500,
                            }}
                          >
                            {alg}
                          </span>
                        ))}
                      </div>
                    )}

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingTop: "14px",
                        borderTop: "1px dashed rgba(92, 61, 46, 0.08)",
                      }}
                    >
                      <strong
                        style={{
                          fontFamily: "var(--font-headings)",
                          fontSize: "1.4rem",
                          color: "var(--color-chocolate-dark)",
                        }}
                      >
                        {item.price}
                      </strong>

                      <Link href="/custom-orders" className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                        <span>Order Now</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Empty State */}
            {filteredItems.length === 0 && (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "80px 24px",
                  background: "var(--color-white)",
                  borderRadius: "var(--radius-lg)",
                  border: "1px dashed rgba(92,61,46,0.1)",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🍩</div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "8px" }}>No delicious treats found</h3>
                <p style={{ maxWidth: "400px", margin: "0 auto 24px" }}>
                  We couldn't find anything matching "{searchQuery}". Check the spelling or select another category!
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className="btn btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>

          {/* Special Order Banner */}
          <div
            style={{
              marginTop: "80px",
              background: "var(--color-pink-light)",
              borderRadius: "var(--radius-lg)",
              padding: "40px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "24px",
              border: "1px solid rgba(224, 108, 126, 0.1)",
            }}
          >
            <div style={{ maxWidth: "540px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <Sparkles size={20} style={{ color: "var(--color-pink-dark)" }} />
                <h4 style={{ fontFamily: "var(--font-headings)", fontSize: "1.35rem", margin: 0 }}>
                  Need Custom Colors or Shapes?
                </h4>
              </div>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
                Whether it is spelling "HAPPY BIRTHDAY" in donuts or requesting specific baby shower colors, 
                our bakers customize your designs meticulously.
              </p>
            </div>
            <Link href="/custom-orders" className="btn btn-primary">
              <span>Order Custom Lettering</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
