"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles, Award, Coffee, ChevronRight, Users, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function AboutPage() {
  const timeline = [
    {
      year: "2012",
      title: "The First Glaze",
      desc: "Digby Senior, after working 20 years in classical San Francisco bread bakeries, follows his dream and opens a tiny 400-sq-ft donut counter in San Ramon with his wife, Maria.",
    },
    {
      year: "2016",
      title: "San Ramon's Favorite",
      desc: "Voted San Ramon's Best Donut Shop by the East Bay Times. We introduce our now-famous Maple Bacon Bliss, which sells out in 30 minutes every Saturday morning.",
    },
    {
      year: "2020",
      title: "Adapting with Love",
      desc: "Introducing safe early-morning deliveries, customized birthday letters, and corporate catering programs to keep San Ramon offices happy and connected.",
    },
    {
      year: "Today",
      title: "Redesigning the Future",
      desc: "With Digby Jr. joining the team, we launch a premium modern brand redesign proposal, committing to the same scratch-made baking while looking forward to serving you tomorrow.",
    },
  ];

  const team = [
    {
      name: "Digby Senior",
      role: "Founder & Head Master Baker",
      fav: "Old Fashioned Sour Cream",
      fun: "Folds donut dough with a perfect 32-layer fold technique.",
      bio: "Digby has spent over 30 years perfecting raised dough formulas. He starts our ovens at 2:30 AM every single morning to guarantee perfect fresh rises.",
      emoji: "👨‍🍳",
    },
    {
      name: "Mama Maria",
      role: "Master Glaze Decorator",
      fav: "Strawberry Shortcake Crown",
      fun: "Can pipe a full cursive birthday message on a donut in under 5 seconds.",
      bio: "Maria handles all custom color themes, celebratory packages, and weddings. She believes that donut frosting is a canvas for artistic culinary happiness.",
      emoji: "👩‍🍳",
    },
    {
      name: "Digby Jr.",
      role: "Head Barista & Coffee Roaster",
      fav: "Maple Bacon Bliss",
      fun: "Built this modern premium web redesign proposal concept!",
      bio: "Jr. manages our local California coffee sourcing, espresso machine calibrations, and coordinates early morning catering routes to San Ramon offices.",
      emoji: "☕",
    },
  ];

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content" style={{ padding: "60px 0 100px" }}>
        <div className="section-container">
          {/* Page title */}
          <div className="section-title-wrapper">
            <span className="section-badge">The Digby's Heritage</span>
            <h1 className="section-title" style={{ fontSize: "3rem" }}>
              Our Sweet Family Story
            </h1>
            <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
              Digby's is a beloved local San Ramon landmark. Meet the bakers and explore the family dedication 
              behind every warm vanilla-glazed sprinkle we serve.
            </p>
          </div>

          {/* Intro Story Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "60px",
              alignItems: "center",
              marginBottom: "80px",
            }}
          >
            <div>
              <span className="section-badge" style={{ background: "var(--color-glaze)" }}>Handcrafted Daily Since 2012</span>
              <h2 style={{ fontSize: "2rem", marginBottom: "20px", color: "var(--color-chocolate)" }}>
                Born in San Ramon, Raised with Love
              </h2>
              <p style={{ color: "var(--color-text-muted)", marginBottom: "20px", fontSize: "1.05rem" }}>
                Digby's Premium Donuts started with a simple belief: that a neighborhood deserves real, 
                honest-to-goodness scratch-baked donuts. While corporate competitors turned to automated machines 
                and frozen dough, we committed to folding, rolling, and frying by hand.
              </p>
              <p style={{ color: "var(--color-text-muted)", marginBottom: "20px", fontSize: "1.05rem" }}>
                Every single night while San Ramon sleeps, our cozy kitchen comes alive. Flour rolls out, yeast rises, 
                and glazes are whipped up from organic fruits and premium vanilla beans. That commitment to premium quality 
                and family heritage has made us San Ramon's favorite stop for over a decade.
              </p>
            </div>

            <div
              style={{
                position: "relative",
                height: "420px",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                border: "4px solid var(--color-white)",
              }}
            >
              <Image
                src="/shop_interior.png"
                alt="Cozy sunlit interior of Digby's Donuts shop in San Ramon"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          {/* STORY TIMELINE */}
          <section style={{ marginBottom: "100px", borderTop: "1px solid rgba(92,61,46,0.08)", paddingTop: "80px" }}>
            <div className="section-title-wrapper">
              <span className="section-badge">Timeline</span>
              <h2 className="section-title">A Decade of Sweet Milestones</h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "24px",
                marginTop: "40px",
              }}
            >
              {timeline.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "var(--color-white)",
                    padding: "32px",
                    borderRadius: "var(--radius-md)",
                    boxShadow: "var(--shadow-sm)",
                    border: "1px solid rgba(92,61,46,0.04)",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-headings)",
                      fontSize: "2.5rem",
                      fontWeight: 800,
                      color: "var(--color-pink-dark)",
                      opacity: 0.8,
                      display: "block",
                      marginBottom: "12px",
                    }}
                  >
                    {step.year}
                  </span>
                  <h3 style={{ fontSize: "1.2rem", marginBottom: "10px", color: "var(--color-chocolate-dark)" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.92rem" }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* MEET THE BAKERS TEAM FLIP-CARDS */}
          <section style={{ borderTop: "1px solid rgba(92,61,46,0.08)", paddingTop: "80px" }}>
            <div className="section-title-wrapper">
              <span className="section-badge">Meet the Bakers</span>
              <h2 className="section-title">The Friendly Digby Family</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
                Hover over our team cards to reveal fun baker facts and their personal favorite donuts!
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "32px",
                marginTop: "40px",
              }}
            >
              {team.map((member, idx) => {
                return (
                  <div
                    key={idx}
                    className="flip-card-container"
                    style={{
                      perspective: "1000px",
                      height: "360px",
                      cursor: "pointer",
                    }}
                  >
                    <motion.div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        transformStyle: "preserve-3d",
                        transition: "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      }}
                      whileHover={{ rotateY: 180 }}
                    >
                      {/* CARD FRONT STATE */}
                      <div
                        style={{
                          position: "absolute",
                          width: "100%",
                          height: "100%",
                          backfaceVisibility: "hidden",
                          background: "var(--color-white)",
                          borderRadius: "var(--radius-lg)",
                          padding: "40px 32px",
                          boxShadow: "var(--shadow-sm)",
                          border: "1px solid rgba(92,61,46,0.05)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "3.5rem",
                            marginBottom: "20px",
                            background: "var(--color-pink-light)",
                            width: "90px",
                            height: "90px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "var(--shadow-inner)",
                          }}
                        >
                          {member.emoji}
                        </div>
                        <h3 style={{ fontSize: "1.45rem", marginBottom: "6px", color: "var(--color-chocolate-dark)" }}>
                          {member.name}
                        </h3>
                        <span
                          style={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "var(--color-pink-dark)",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            marginBottom: "16px",
                          }}
                        >
                          {member.role}
                        </span>
                        <p style={{ fontSize: "0.9rem" }}>{member.bio}</p>
                        <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "20px", fontStyle: "italic" }}>
                          🔀 Hover to Flip Card!
                        </span>
                      </div>

                      {/* CARD BACK STATE */}
                      <div
                        style={{
                          position: "absolute",
                          width: "100%",
                          height: "100%",
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                          background: "linear-gradient(135deg, var(--color-chocolate) 0%, var(--color-chocolate-dark) 100%)",
                          borderRadius: "var(--radius-lg)",
                          padding: "40px 32px",
                          boxShadow: "var(--shadow-md)",
                          color: "var(--color-cream)",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        <Sparkles size={28} style={{ color: "var(--color-pink)", margin: "0 auto 16px" }} />
                        <h4 style={{ color: "var(--color-glaze)", fontSize: "1.25rem", marginBottom: "16px", fontFamily: "var(--font-headings)" }}>
                          Baker Fun Facts
                        </h4>

                        <div style={{ marginBottom: "20px", textAlign: "left" }}>
                          <span style={{ display: "block", fontSize: "0.75rem", color: "rgba(251, 246, 235, 0.6)", textTransform: "uppercase" }}>
                            Favorite Donut
                          </span>
                          <strong style={{ fontSize: "1.1rem", color: "var(--color-cream)" }}>
                            🍩 {member.fav}
                          </strong>
                        </div>

                        <div style={{ textAlign: "left" }}>
                          <span style={{ display: "block", fontSize: "0.75rem", color: "rgba(251, 246, 235, 0.6)", textTransform: "uppercase" }}>
                            Baker Superpower
                          </span>
                          <p style={{ fontSize: "0.95rem", color: "rgba(251, 246, 235, 0.9)" }}>
                            ✨ {member.fun}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
