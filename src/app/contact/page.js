"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Navigation, Send, CheckCircle2, Clock, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import HoursStatus from "@/components/HoursStatus";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Your name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Your email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) newErrors.message = "Message content is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content" style={{ padding: "60px 0 100px" }}>
        <div className="section-container">
          {/* Page title */}
          <div className="section-title-wrapper">
            <span className="section-badge">Get In Touch</span>
            <h1 className="section-title" style={{ fontSize: "3rem" }}>
              Contact Digby's Donuts
            </h1>
            <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
              Have questions about daily flavors, ingredients, custom lettering, or just want to leave our family 
              some feedback? We would love to hear from you.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.1fr",
              gap: "60px",
              alignItems: "start",
            }}
          >
            {/* Left Column: Info Hub */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "16px", color: "var(--color-chocolate)" }}>
                  Visit Our Bakery Shop
                </h2>
                <p style={{ color: "var(--color-text-muted)", marginBottom: "28px" }}>
                  Pop in to smell the vanilla bean glaze! We are located right in the heart of San Ramon 
                  Valley, easily accessible with plenty of parking right out front.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <MapPin size={22} style={{ color: "var(--color-pink-dark)", flexShrink: 0, marginTop: "3px" }} />
                    <div>
                      <h4 style={{ fontSize: "1.05rem", color: "var(--color-chocolate-dark)" }}>Our Address</h4>
                      <p style={{ fontSize: "0.95rem" }}>
                        2440 San Ramon Valley Blvd, San Ramon, CA 94583
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <Phone size={22} style={{ color: "var(--color-pink-dark)", flexShrink: 0, marginTop: "3px" }} />
                    <div>
                      <h4 style={{ fontSize: "1.05rem", color: "var(--color-chocolate-dark)" }}>Call Us</h4>
                      <p style={{ fontSize: "0.95rem" }}>
                        <a href="tel:+19255550190" style={{ fontWeight: 600, color: "var(--color-chocolate)" }}>(925) 555-0190</a>
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <Mail size={22} style={{ color: "var(--color-pink-dark)", flexShrink: 0, marginTop: "3px" }} />
                    <div>
                      <h4 style={{ fontSize: "1.05rem", color: "var(--color-chocolate-dark)" }}>Email Us</h4>
                      <p style={{ fontSize: "0.95rem" }}>
                        <a href="mailto:hello@digbysdonuts.com" style={{ color: "var(--color-chocolate)" }}>hello@digbysdonuts.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic live hours */}
              <HoursStatus />

              {/* Styled Mock Map */}
              <div
                style={{
                  position: "relative",
                  height: "280px",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                  border: "2px solid rgba(92,61,46,0.06)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#e5e3df",
                    backgroundImage: "radial-gradient(#dfdbd7 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ position: "absolute", width: "100%", height: "4px", background: "var(--color-white)", top: "40%" }} />
                  <div style={{ position: "absolute", width: "4px", height: "100%", background: "var(--color-white)", left: "45%" }} />

                  <motion.div
                    initial={{ y: -6, opacity: 0.9 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.2 }}
                    style={{
                      background: "var(--color-white)",
                      padding: "12px 18px",
                      borderRadius: "var(--radius-md)",
                      boxShadow: "var(--shadow-md)",
                      border: "2px solid var(--color-chocolate)",
                      zIndex: 10,
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div className="logo-donut-icon" style={{ width: "20px", height: "20px", borderWidth: "3px" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>Digby's Donuts Shop</span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Message Form */}
            <div
              style={{
                background: "var(--color-white)",
                borderRadius: "var(--radius-lg)",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                border: "1px solid rgba(92, 61, 46, 0.05)",
                minHeight: "520px",
              }}
            >
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
                    <Sparkles size={24} style={{ color: "var(--color-pink-dark)" }} />
                    <h2 style={{ fontFamily: "var(--font-headings)", fontSize: "1.6rem", color: "var(--color-chocolate-dark)", margin: 0 }}>
                      Send Us a Quick Message
                    </h2>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Danny Smith"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                    {errors.name && <small style={{ color: "red", fontWeight: "600" }}>{errors.name}</small>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. danny@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                    {errors.email && <small style={{ color: "red", fontWeight: "600" }}>{errors.email}</small>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="General Inquiry">🍩 General Donut Question</option>
                      <option value="Custom Event Feedbacks">🎉 Custom Birthday/Wedding Feedback</option>
                      <option value="Catering Quote Help">🏢 Catering Assortment Support</option>
                      <option value="Job Openings">👨‍🍳 Join Our Baker Team</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Message *</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Type your message details here..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-textarea"
                    />
                    {errors.message && <small style={{ color: "red", fontWeight: "600" }}>{errors.message}</small>}
                  </div>

                  <div style={{ marginTop: "28px" }}>
                    <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "14px", display: "flex", justifyContent: "center", gap: "10px" }}>
                      <span>Send Glazed Greetings</span>
                      <Send size={18} />
                    </button>
                  </div>
                </form>
              ) : (
                /* Submission Successful Block */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <div style={{ color: "#4CAF50", marginBottom: "24px" }}>
                    <CheckCircle2 size={72} style={{ fill: "rgba(76,175,80,0.1)" }} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-headings)", fontSize: "1.8rem", marginBottom: "12px", color: "var(--color-chocolate-dark)" }}>
                    Message Dispatched!
                  </h3>
                  <p style={{ maxWidth: "380px", margin: "0 auto 24px", fontSize: "1.05rem" }}>
                    Thank you, <strong>{formData.name}</strong>! Your message regarding <strong>{formData.subject}</strong> 
                    has been delivered straight to Digby Senior.
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", maxWidth: "380px", marginBottom: "32px" }}>
                    We read and respond to every single customer message. You can expect a warm greeting back from our 
                    family within 12 hours. Have a beautiful day in San Ramon!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "General Inquiry",
                        message: "",
                      });
                    }}
                    className="btn btn-secondary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
