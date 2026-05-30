"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Heart, Coffee, ShieldCheck, MapPin, Sparkles, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import HoursStatus from "@/components/HoursStatus";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  const specialties = [
    {
      title: "Maple Bacon Bliss",
      desc: "Our signature fluffy donut glazed in real maple syrup, topped with thick-cut crispy smoked bacon.",
      price: "$4.50",
      tag: "Best Seller",
      color: "var(--color-glaze-light)",
    },
    {
      title: "San Ramon Glazed Royale",
      desc: "A melt-in-your-mouth yeast donut glazed in our signature Madagascar vanilla bean glaze.",
      price: "$3.50",
      tag: "Daily Classic",
      color: "var(--color-pink-light)",
    },
    {
      title: "Salted Caramel Dust",
      desc: "Filled with house-made salted caramel custard, glazed in chocolate and dusted with gold glaze flakes.",
      price: "$4.75",
      tag: "Baker's Choice",
      color: "var(--color-glaze-light)",
    },
  ];

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content">
        {/* HERO SECTION */}
        <section style={{ position: "relative", overflow: "hidden", padding: "120px 0 80px" }}>
          {/* Subtle backgrounds */}
          <div
            style={{
              position: "absolute",
              top: "-10%",
              right: "-5%",
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,158,174,0.15) 0%, rgba(255,253,249,0) 70%)",
              zIndex: -1,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "10%",
              left: "-10%",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(242,227,198,0.2) 0%, rgba(255,253,249,0) 70%)",
              zIndex: -1,
            }}
          />

          <div
            className="section-container"
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "48px",
              alignItems: "center",
              paddingTop: "40px",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
                <span className="section-badge">✨ Voted #1 in San Ramon</span>
              </div>
              <h1 className="hero-headline">
                San Ramon's Favorite <br />
                <span style={{ color: "var(--color-pink-dark)" }}>Donuts</span>, Made Fresh Daily
              </h1>
              <p className="hero-subheadline">
                Welcome to Digby's Premium Donuts! We are a family-owned bakery dedicated to bringing 
                warmth, joy, and handcrafted deliciousness to our San Ramon community. Made from scratch 
                at 3:00 AM every single morning.
              </p>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/menu" className="btn btn-primary" style={{ padding: "16px 36px", fontSize: "1.05rem" }}>
                  <span>View Our Menu</span>
                  <ArrowRight size={18} />
                </Link>
                <Link href="/custom-orders" className="btn btn-secondary" style={{ padding: "16px 36px", fontSize: "1.05rem" }}>
                  <span>Order Custom Donuts</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
              style={{ display: "flex", justifyContent: "center", position: "relative" }}
            >
              {/* Circular backdrop decoration */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  maxWidth: "420px",
                  maxHeight: "420px",
                  borderRadius: "50%",
                  background: "var(--color-pink-light)",
                  zIndex: -1,
                  transform: "scale(1.05)",
                  border: "2px dashed rgba(92,61,46,0.1)",
                }}
              />

              <Image
                src="/hero_donut.png"
                alt="Gourmet glazed donut with pink icing and sprinkles sitting on a plate"
                width={450}
                height={450}
                priority
                style={{
                  objectFit: "contain",
                  filter: "drop-shadow(0 20px 30px rgba(92,61,46,0.18))",
                  borderRadius: "var(--radius-lg)",
                }}
              />

              {/* Sparkle micro-decorations */}
              <div className="sparkle" style={{ top: "10%", right: "15%", animationDelay: "0s" }} />
              <div className="sparkle" style={{ bottom: "20%", left: "10%", animationDelay: "1s" }} />
              <div className="sparkle" style={{ top: "50%", left: "5%", animationDelay: "2s" }} />
            </motion.div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section style={{ backgroundColor: "#FFFDF9", padding: "60px 0" }}>
          <div className="section-container" style={{ borderTop: "1px solid rgba(92,61,46,0.06)", paddingTop: "60px" }}>
            <Stats />
          </div>
        </section>

        {/* CORE PROMISE SECTION */}
        <section style={{ backgroundColor: "var(--color-pink-light)", padding: "100px 0" }}>
          <div className="section-container">
            <div className="section-title-wrapper">
              <span className="section-badge">Our Commitment</span>
              <h2 className="section-title">The Digby's Baker's Promise</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
                We believe that a donut is more than just dough and glaze—it is a smile waiting to happen. 
                Here is why our donuts taste like home:
              </p>
            </div>

            <div className="card-grid">
              <div className="premium-card">
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-glaze)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", color: "var(--color-chocolate)" }}>
                  <Award size={24} style={{ marginTop: "12px" }} />
                </div>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "12px" }}>Premium Ingredients</h3>
                <p>We source local California fruits, organic dairy, and premium Madagascar vanilla beans. Zero artificial preservatives.</p>
              </div>

              <div className="premium-card">
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-pink)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", color: "var(--color-chocolate)" }}>
                  <Heart size={24} style={{ marginTop: "12px" }} />
                </div>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "12px" }}>Handcrafted from Scratch</h3>
                <p>No automated machines. Our dough is mixed, raised, rolled, cut, and fried by hand fresh at 3:00 AM daily.</p>
              </div>

              <div className="premium-card">
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-glaze)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", color: "var(--color-chocolate)" }}>
                  <Coffee size={24} style={{ marginTop: "12px" }} />
                </div>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "12px" }}>Perfect Pair Coffee</h3>
                <p>We serve locally roasted premium beans, brewed meticulously to complement our sweet glazes flawlessly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED SPECIALTIES */}
        <section style={{ padding: "100px 0" }}>
          <div className="section-container">
            <div className="section-title-wrapper">
              <span className="section-badge">Gourmet Creations</span>
              <h2 className="section-title">Fresh Featured Specialties</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
                Indulge in our craft chef creations, combining unexpected flavor combinations with the classic bakery comfort.
              </p>
            </div>

            <motion.div
              className="card-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {specialties.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="premium-card"
                  variants={itemVariants}
                  style={{
                    backgroundColor: item.color,
                    border: "1px solid rgba(92,61,46,0.06)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "340px",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          padding: "6px 12px",
                          borderRadius: "var(--radius-full)",
                          background: "var(--color-chocolate)",
                          color: "var(--color-cream)",
                        }}
                      >
                        {item.tag}
                      </span>
                      <strong style={{ fontFamily: "var(--font-headings)", fontSize: "1.4rem", color: "var(--color-chocolate-dark)" }}>
                        {item.price}
                      </strong>
                    </div>
                    <h3 style={{ fontSize: "1.6rem", marginBottom: "12px", color: "var(--color-chocolate-dark)" }}>
                      {item.title}
                    </h3>
                    <p style={{ color: "var(--color-text)", opacity: 0.95 }}>{item.desc}</p>
                  </div>

                  <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid rgba(92,61,46,0.06)" }}>
                    <Link
                      href="/menu"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        color: "var(--color-chocolate-dark)",
                      }}
                    >
                      <span>Explore Flavors</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* IMAGE GALLERY SECTION */}
        <section style={{ backgroundColor: "var(--color-glaze-light)", padding: "100px 0" }}>
          <div className="section-container">
            <div className="section-title-wrapper">
              <span className="section-badge">Life at Digby's</span>
              <h2 className="section-title">Redesign Concept Gallery</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
                A visual peek into our cozy shop interior, handcrafted custom catering sets, and delicious treats.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "24px",
                marginTop: "40px",
              }}
            >
              {[
                { src: "/hero_donut.png", title: "Signature Sprinkled" },
                { src: "/shop_interior.png", title: "San Ramon Bakery Cozy Spot" },
                { src: "/custom_donuts.png", title: "Celebration Floral Box" },
                { src: "/catering_display.png", title: "Office Meeting Catering" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  style={{
                    position: "relative",
                    height: "300px",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    boxShadow: "var(--shadow-sm)",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "linear-gradient(to top, rgba(44,26,17,0.85) 0%, rgba(44,26,17,0) 100%)",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      height: "100px",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--color-cream)",
                        fontFamily: "var(--font-headings)",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section style={{ padding: "100px 0" }}>
          <div className="section-container">
            <div className="section-title-wrapper" style={{ marginBottom: "40px" }}>
              <span className="section-badge">Love from San Ramon</span>
              <h2 className="section-title">What Our Community Says</h2>
            </div>
            <Testimonials />
          </div>
        </section>

        {/* CATERING AD PROMOTION BANNER */}
        <section style={{ padding: "0 0 100px" }}>
          <div className="section-container">
            <motion.div
              style={{
                background: "linear-gradient(135deg, var(--color-chocolate) 0%, var(--color-chocolate-dark) 100%)",
                borderRadius: "var(--radius-lg)",
                padding: "60px 48px",
                display: "grid",
                gridTemplateColumns: "1.2fr 0.8fr",
                gap: "48px",
                alignItems: "center",
                color: "var(--color-cream)",
                boxShadow: "var(--shadow-lg)",
              }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <span
                  style={{
                    backgroundColor: "rgba(255,158,174,0.15)",
                    color: "var(--color-pink)",
                    border: "1px solid rgba(255,158,174,0.3)",
                    padding: "6px 16px",
                    borderRadius: "var(--radius-full)",
                    fontFamily: "var(--font-headings)",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    display: "inline-block",
                    marginBottom: "16px",
                  }}
                >
                  Office Events & Parties
                </span>
                <h2 style={{ color: "var(--color-cream)", fontSize: "2.5rem", marginBottom: "20px" }}>
                  Make Your Next San Ramon Event Sweet
                </h2>
                <p style={{ color: "rgba(255,253,249,0.8)", marginBottom: "32px", fontSize: "1.1rem" }}>
                  Planning an office meeting, birthday, school gathering, or celebration? Digby's delivers large, 
                  gorgeous assortments of fresh gourmet donuts and warm coffee boxes directly to you.
                </p>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <Link href="/catering" className="btn btn-primary" style={{ backgroundColor: "var(--color-pink)", color: "var(--color-chocolate-dark)", border: "none" }}>
                    <span>Catering Packages</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link href="/custom-orders" className="btn btn-outline" style={{ borderColor: "var(--color-cream)", color: "var(--color-cream)" }}>
                    <span>Request Custom Quote</span>
                  </Link>
                </div>
              </div>
              <div style={{ position: "relative", height: "300px", display: "flex", justifyContent: "center" }}>
                <Image
                  src="/catering_display.png"
                  alt="Corporate catering assortments of donuts and coffee"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  style={{
                    objectFit: "cover",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "var(--shadow-md)",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* LOCATION & HOURS SECTION */}
        <section style={{ backgroundColor: "var(--color-pink-light)", padding: "100px 0" }}>
          <div className="section-container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "60px",
                alignItems: "center",
              }}
            >
              <div>
                <span className="section-badge">Visit Our Shop</span>
                <h2 style={{ fontSize: "2.4rem", marginBottom: "20px" }}>
                  Fresh Donuts Waiting for You in San Ramon
                </h2>
                <p style={{ color: "var(--color-text-muted)", marginBottom: "24px" }}>
                  Conveniently located right off the San Ramon Valley Boulevard, our shop smells like vanilla 
                  glaze and warm espresso every single day. Pop in for a breakfast boost or custom box!
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <MapPin size={22} style={{ color: "var(--color-pink-dark)", flexShrink: 0, marginTop: "2px" }} />
                    <span style={{ fontSize: "1.05rem", fontWeight: "600", color: "var(--color-chocolate)" }}>
                      2440 San Ramon Valley Blvd, San Ramon, CA 94583
                    </span>
                  </div>
                </div>

                <HoursStatus />
              </div>

              {/* Styled Mock Map Representation */}
              <div
                style={{
                  position: "relative",
                  height: "450px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                  border: "4px solid var(--color-white)",
                }}
              >
                {/* Visual stylization of a premium local map */}
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#e5e3df",
                    backgroundImage: "radial-gradient(#dfdbd7 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Grid Lines resembling roads */}
                  <div style={{ position: "absolute", width: "100%", height: "4px", background: "var(--color-white)", top: "35%" }} />
                  <div style={{ position: "absolute", width: "100%", height: "4px", background: "var(--color-white)", top: "70%" }} />
                  <div style={{ position: "absolute", width: "4px", height: "100%", background: "var(--color-white)", left: "30%" }} />
                  <div style={{ position: "absolute", width: "4px", height: "100%", background: "var(--color-white)", left: "65%" }} />

                  {/* Road Names */}
                  <span style={{ position: "absolute", top: "30%", left: "5%", fontSize: "0.75rem", fontWeight: 700, color: "#999", textTransform: "uppercase" }}>
                    San Ramon Valley Blvd
                  </span>
                  <span style={{ position: "absolute", top: "8%", left: "68%", fontSize: "0.75rem", fontWeight: 700, color: "#999", textTransform: "uppercase", transform: "rotate(90deg)" }}>
                    I-680 Freeway
                  </span>

                  {/* Map Pin Card */}
                  <motion.div
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                    style={{
                      background: "var(--color-white)",
                      padding: "16px 20px",
                      borderRadius: "var(--radius-md)",
                      boxShadow: "var(--shadow-lg)",
                      border: "2px solid var(--color-chocolate)",
                      zIndex: 10,
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div className="logo-donut-icon" style={{ width: "24px", height: "24px", borderWidth: "3px" }} />
                    <div>
                      <h4 style={{ fontSize: "0.95rem", margin: 0 }}>Digby's Donuts</h4>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>We are here!</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
