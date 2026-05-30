"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function FloatingCTA() {
  return (
    <div className="floating-cta">
      <Link href="/custom-orders">
        <motion.div
          className="btn-floating"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 1,
          }}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Design Custom Donuts"
        >
          <Sparkles size={24} style={{ fill: "rgba(255,255,255,0.4)" }} />
          <span className="btn-floating-tooltip">
            🧁 Order Custom Donuts!
          </span>
        </motion.div>
      </Link>
    </div>
  );
}
