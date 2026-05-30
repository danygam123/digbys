"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ value, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    // Extract numeric part
    const end = parseInt(value.toString().replace(/,/g, ""), 10);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  // Format count back with commas if needed
  const formattedCount = count.toLocaleString();

  return (
    <span ref={ref}>
      {formattedCount}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statsData = [
    { value: 15000, suffix: "+", label: "Happy Local Families Served" },
    { value: 30, suffix: "+", label: "Donut Flavors & Varieties" },
    { value: 100, suffix: "%", label: "Handcrafted Daily with Love" },
    { value: 4.9, suffix: " ★", label: "Yelp & Google Rating" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "40px",
        textAlign: "center",
        width: "100%",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {statsData.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-headings)",
              fontSize: "3.5rem",
              fontWeight: 800,
              color: "var(--color-pink-dark)",
              lineHeight: "1.1",
              marginBottom: "8px",
            }}
          >
            {stat.value === 4.9 ? (
              <span>4.9★</span>
            ) : (
              <Counter value={stat.value} suffix={stat.suffix} />
            )}
          </span>
          <span
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--color-chocolate)",
              maxWidth: "160px",
            }}
          >
            {stat.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
