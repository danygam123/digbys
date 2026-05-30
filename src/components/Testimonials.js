"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "San Ramon Parent",
      rating: 5,
      comment: "Digby's has been our family's Sunday morning tradition for years! The glazed donuts are literally clouds of heaven, and the staff remembers my kids' names. We love them!",
    },
    {
      name: "Marcus Chen",
      role: "Commuter & Tech Lead",
      rating: 5,
      comment: "I grab a Maple Bacon Bliss and a dark roast coffee every Tuesday morning. It's the perfect fuel for my drive, and the quick mobile-friendly site makes viewing new seasonal flavors a breeze.",
    },
    {
      name: "Elena Rostova",
      role: "Event Planner",
      rating: 5,
      comment: "We ordered 150 custom letter donuts for a corporate milestone celebration in San Ramon. The presentation blew everyone away, and they tasted even better than they looked!",
    },
    {
      name: "Officer Dave Martinez",
      role: "San Ramon Police Dept",
      rating: 5,
      comment: "Hands down the best handcrafted donuts in East Bay. Extremely fresh, clean shop, and a family-run business that truly supports our local community.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", padding: "0 40px" }}>
      <div className="testimonial-card">
        <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "16px" }}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={20} style={{ fill: "var(--color-pink)", color: "var(--color-pink)" }} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            style={{ textAlign: "center" }}
          >
            <p
              style={{
                fontSize: "1.2rem",
                fontStyle: "italic",
                color: "var(--color-chocolate)",
                marginBottom: "24px",
                lineHeight: "1.8",
                fontWeight: "500",
              }}
            >
              "{testimonials[activeIndex].comment}"
            </p>
            <h5 style={{ fontSize: "1.1rem", marginBottom: "4px", color: "var(--color-chocolate-dark)" }}>
              {testimonials[activeIndex].name}
            </h5>
            <span style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", fontWeight: "600" }}>
              {testimonials[activeIndex].role}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevTestimonial}
        style={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          background: "var(--color-white)",
          border: "2px solid rgba(92, 61, 46, 0.08)",
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "var(--color-chocolate)",
          boxShadow: "var(--shadow-sm)",
          transition: "all var(--transition-fast)",
        }}
        aria-label="Previous Testimonial"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextTestimonial}
        style={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          background: "var(--color-white)",
          border: "2px solid rgba(92, 61, 46, 0.08)",
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "var(--color-chocolate)",
          boxShadow: "var(--shadow-sm)",
          transition: "all var(--transition-fast)",
        }}
        aria-label="Next Testimonial"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide Indicators */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            style={{
              width: activeIndex === idx ? "24px" : "8px",
              height: "8px",
              borderRadius: "var(--radius-full)",
              background: activeIndex === idx ? "var(--color-pink-dark)" : "var(--color-pink)",
              opacity: activeIndex === idx ? 1 : 0.4,
              border: "none",
              cursor: "pointer",
              transition: "width var(--transition-normal), background var(--transition-normal)",
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
