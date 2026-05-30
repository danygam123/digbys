"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, ArrowRight } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Our Menu", path: "/menu" },
    { name: "Custom Orders", path: "/custom-orders" },
    { name: "Catering", path: "/catering" },
    { name: "Our Story", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* Logo */}
          <Link href="/" className="logo-wrapper">
            <div className="logo-donut-icon"></div>
            <span>Digby's</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`nav-link ${isActive ? "active" : ""}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <Link href="/menu" className="btn btn-secondary">
              <ShoppingBag size={18} />
              <span>View Menu</span>
            </Link>
            <Link href="/custom-orders" className="btn btn-primary">
              <span>Order Custom</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: isScrolled ? "70px" : "80px",
              left: 0,
              right: 0,
              bottom: 0,
              background: "#FFFDF9",
              zIndex: 999,
              display: "flex",
              flexDirection: "column",
              padding: "40px 24px",
              borderTop: "1px solid rgba(92, 61, 46, 0.08)",
            }}
          >
            <nav style={{ width: "100%", marginBottom: "40px" }}>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                {navItems.map((item, idx) => {
                  const isActive = pathname === item.path;
                  return (
                    <motion.li
                      key={item.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={item.path}
                        style={{
                          fontFamily: "var(--font-headings)",
                          fontWeight: 700,
                          fontSize: "1.8rem",
                          color: isActive ? "var(--color-pink-dark)" : "var(--color-chocolate)",
                          display: "block",
                          padding: "8px 0",
                        }}
                      >
                        {item.name}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              style={{
                marginTop: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/menu" className="btn btn-secondary" style={{ width: "100%" }}>
                <ShoppingBag size={20} />
                <span>View Full Menu</span>
              </Link>
              <Link href="/custom-orders" className="btn btn-primary" style={{ width: "100%" }}>
                <span>Order Custom Donuts</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to push content below the fixed header */}
      <div style={{ height: "80px" }} />
    </>
  );
}
