"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Heart, Award, ArrowRight, ArrowLeft, CheckCircle2, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function CustomOrdersPage() {
  const [step, setStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    eventType: "Birthday",
    date: "",
    deliveryMethod: "Pickup",
    designStyle: "Donut Letters (Spelling Happy Birthday)",
    flavors: "Assorted Mix",
    customText: "",
    customColors: "",
    quantity: "24",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.date) newErrors.date = "Please select an event date.";
    } else if (step === 3) {
      if (!formData.name.trim()) newErrors.name = "Name is required.";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setFormSubmitted(true);
    }
  };

  const celebrationPackages = [
    {
      title: "Birthday Donut Letters",
      desc: "Customize spelling of 'HAPPY BIRTHDAY [NAME]' in gorgeous, giant custom-decorated yeast donuts.",
      details: "Choose up to 3 custom glaze colors and custom sprinkles.",
      emoji: "🎂",
    },
    {
      title: "Corporate branding sets",
      desc: "Gourmet custom assortments matching company brand colors, complete with custom logo edible toppers.",
      details: "Perfect for office launch events, milestones, and employee treats.",
      emoji: "🏢",
    },
    {
      title: "Wedding & Party Towers",
      desc: "Elegant cascading donut tower structures featuring hand-piped gold leaf, pearls, and edible flowers.",
      details: "Comes with structural stand rental and customized display setups.",
      emoji: "💍",
    },
  ];

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content" style={{ padding: "60px 0 100px" }}>
        <div className="section-container">
          {/* Section title */}
          <div className="section-title-wrapper">
            <span className="section-badge">Custom Bakery Design</span>
            <h1 className="section-title" style={{ fontSize: "3rem" }}>
              Custom Donut Creations
            </h1>
            <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
              Make your San Ramon celebrations unforgettable! We bake and custom decorate donuts to fit your theme, 
              colors, and messaging perfectly.
            </p>
          </div>

          {/* Core Info & Showcase grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.1fr",
              gap: "48px",
              alignItems: "start",
              marginBottom: "80px",
            }}
          >
            {/* Visual description */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div
                style={{
                  position: "relative",
                  height: "360px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <Image
                  src="/custom_donuts.png"
                  alt="Premium custom event decorated floral donuts"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "20px", color: "var(--color-chocolate)" }}>
                  Celebration Packages We Offer
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {celebrationPackages.map((pkg, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: "var(--color-white)",
                        padding: "24px",
                        borderRadius: "var(--radius-md)",
                        borderLeft: "5px solid var(--color-pink)",
                        boxShadow: "var(--shadow-sm)",
                      }}
                    >
                      <h3 style={{ fontSize: "1.2rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                        <span>{pkg.emoji}</span> {pkg.title}
                      </h3>
                      <p style={{ fontSize: "0.92rem", marginBottom: "8px" }}>{pkg.desc}</p>
                      <small style={{ color: "var(--color-pink-dark)", fontWeight: "600" }}>{pkg.details}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step-by-Step Interactive Inquiry Form */}
            <div
              style={{
                background: "var(--color-white)",
                borderRadius: "var(--radius-lg)",
                padding: "40px",
                boxShadow: "var(--shadow-md)",
                border: "1px solid rgba(92, 61, 46, 0.05)",
                minHeight: "520px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {!formSubmitted ? (
                <form onSubmit={handleSubmit} style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    {/* Stepper Status Indicator */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "36px", position: "relative" }}>
                      {/* Connection bar */}
                      <div
                        style={{
                          position: "absolute",
                          top: "20px",
                          left: "10%",
                          right: "10%",
                          height: "4px",
                          background: "var(--color-pink-light)",
                          zIndex: 1,
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "20px",
                          left: "10%",
                          width: step === 1 ? "0%" : step === 2 ? "40%" : "80%",
                          height: "4px",
                          background: "var(--color-pink-dark)",
                          zIndex: 2,
                          transition: "width var(--transition-normal)",
                        }}
                      />

                      {[1, 2, 3].map((s) => (
                        <div
                          key={s}
                          onClick={() => s < step && setStep(s)}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            background: step >= s ? "var(--color-chocolate)" : "var(--color-pink-light)",
                            color: step >= s ? "var(--color-cream)" : "var(--color-chocolate)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--font-headings)",
                            fontWeight: 700,
                            zIndex: 3,
                            cursor: s < step ? "pointer" : "default",
                            transition: "all var(--transition-fast)",
                            boxShadow: step === s ? "0 0 0 4px rgba(92, 61, 46, 0.15)" : "none",
                          }}
                        >
                          {s}
                        </div>
                      ))}
                    </div>

                    {/* Step Title */}
                    <div style={{ marginBottom: "28px" }}>
                      <h3 style={{ fontSize: "1.4rem", color: "var(--color-chocolate-dark)" }}>
                        {step === 1 && "Step 1: Event Details"}
                        {step === 2 && "Step 2: Customization & Colors"}
                        {step === 3 && "Step 3: Contact & Notes"}
                      </h3>
                      <p style={{ fontSize: "0.9rem" }}>
                        {step === 1 && "Tell us when your event is happening in San Ramon."}
                        {step === 2 && "Unleash your bakery creativity! Choose shapes, colors, and flavors."}
                        {step === 3 && "Where can we send your quote proposal?"}
                      </p>
                    </div>

                    {/* Form Fields Step 1 */}
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="form-group">
                            <label className="form-label">Type of Celebration</label>
                            <select
                              name="eventType"
                              value={formData.eventType}
                              onChange={handleInputChange}
                              className="form-select"
                            >
                              <option value="Birthday">🎂 Birthday Party</option>
                              <option value="Corporate">🏢 Corporate Event</option>
                              <option value="Wedding">💍 Wedding / Engagement</option>
                              <option value="Baby Shower">🍼 Baby Shower</option>
                              <option value="Other">🎉 Other Milestone Celebration</option>
                            </select>
                          </div>

                          <div className="form-group">
                            <label className="form-label">Event Date *</label>
                            <div style={{ position: "relative" }}>
                              <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                className="form-input"
                                style={{ minHeight: "52px" }}
                              />
                            </div>
                            {errors.date && <small style={{ color: "red", fontWeight: "600" }}>{errors.date}</small>}
                          </div>

                          <div className="form-group">
                            <label className="form-label">Preferred Fulfillment</label>
                            <div style={{ display: "flex", gap: "16px" }}>
                              {["Pickup", "Delivery (San Ramon Only)"].map((method) => (
                                <label
                                  key={method}
                                  style={{
                                    flex: 1,
                                    padding: "14px",
                                    borderRadius: "var(--radius-md)",
                                    border: "2px solid",
                                    borderColor: formData.deliveryMethod === method ? "var(--color-pink)" : "rgba(92,61,46,0.08)",
                                    background: formData.deliveryMethod === method ? "var(--color-pink-light)" : "transparent",
                                    textAlign: "center",
                                    cursor: "pointer",
                                    fontWeight: 600,
                                    fontSize: "0.9rem",
                                    fontFamily: "var(--font-headings)",
                                    color: "var(--color-chocolate)",
                                  }}
                                >
                                  <input
                                    type="radio"
                                    name="deliveryMethod"
                                    value={method}
                                    checked={formData.deliveryMethod === method}
                                    onChange={handleInputChange}
                                    style={{ display: "none" }}
                                  />
                                  {method}
                                </label>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Form Fields Step 2 */}
                      {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="form-group">
                            <label className="form-label">Custom Design Format</label>
                            <select
                              name="designStyle"
                              value={formData.designStyle}
                              onChange={handleInputChange}
                              className="form-select"
                            >
                              <option value="Donut Letters (Spelling Happy Birthday)">🍩 Donut Letters (Spelling Letters)</option>
                              <option value="Custom Sprinkle Assortment">🎨 Custom Glaze & Sprinkle Colors</option>
                              <option value="Floral Frosting Platter">🌸 Edible Flowers & Piping</option>
                              <option value="Corporate Logo Edibles">🏢 Logo Topper Assortments</option>
                            </select>
                          </div>

                          <div className="form-group">
                            <label className="form-label">Flavour Preferences</label>
                            <select
                              name="flavors"
                              value={formData.flavors}
                              onChange={handleInputChange}
                              className="form-select"
                            >
                              <option value="Assorted Mix">Assorted Chef Mix (Recommended)</option>
                              <option value="Vanilla Yeast">Vanilla Bean Glazed Raised</option>
                              <option value="Chocolate Cake">Belgian Chocolate Cake Donuts</option>
                              <option value="Jelly Stuffed">Powdered Raspberry Jam Stuffed</option>
                            </select>
                          </div>

                          <div className="form-group">
                            <label className="form-label">Custom Text / Messages (If letters or logo)</label>
                            <input
                              type="text"
                              name="customText"
                              placeholder="e.g. HAPPY 30TH LEO or DIGBY CO"
                              value={formData.customText}
                              onChange={handleInputChange}
                              className="form-input"
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label">Custom Theme Colors</label>
                            <input
                              type="text"
                              name="customColors"
                              placeholder="e.g. Baby pink and cream, pastel yellow"
                              value={formData.customColors}
                              onChange={handleInputChange}
                              className="form-input"
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Form Fields Step 3 */}
                      {step === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "16px" }}>
                            <div className="form-group">
                              <label className="form-label">Approx. Quantity</label>
                              <select
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleInputChange}
                                className="form-select"
                              >
                                <option value="12">1 Dozen (12 Donuts)</option>
                                <option value="24">2 Dozens (24 Donuts)</option>
                                <option value="36">3 Dozens (36 Donuts)</option>
                                <option value="48">4 Dozens (48 Donuts)</option>
                                <option value="100+">Corporate Bulk (100+ Donuts)</option>
                              </select>
                            </div>
                            <div className="form-group">
                              <label className="form-label">Your Full Name *</label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="form-input"
                              />
                              {errors.name && <small style={{ color: "red", fontWeight: "600" }}>{errors.name}</small>}
                            </div>
                          </div>

                          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "16px" }}>
                            <div className="form-group">
                              <label className="form-label">Your Email *</label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="form-input"
                              />
                              {errors.email && <small style={{ color: "red", fontWeight: "600" }}>{errors.email}</small>}
                            </div>
                            <div className="form-group">
                              <label className="form-label">Your Phone *</label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="form-input"
                              />
                              {errors.phone && <small style={{ color: "red", fontWeight: "600" }}>{errors.phone}</small>}
                            </div>
                          </div>

                          <div className="form-group">
                            <label className="form-label">Special requests / notes</label>
                            <textarea
                              name="notes"
                              rows={2}
                              placeholder="e.g. Peanut allergens in the party, requesting gluten-free alternatives..."
                              value={formData.notes}
                              onChange={handleInputChange}
                              className="form-textarea"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Form Action Buttons */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderTop: "1px solid rgba(92, 61, 46, 0.08)",
                      paddingTop: "24px",
                      marginTop: "24px",
                    }}
                  >
                    {step > 1 ? (
                      <button type="button" onClick={prevStep} className="btn btn-secondary">
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <button type="button" onClick={nextStep} className="btn btn-primary">
                        <span>Continue</span>
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="submit" className="btn btn-primary" style={{ backgroundColor: "var(--color-pink-dark)", borderColor: "var(--color-pink-dark)" }}>
                        <span>Submit Custom Quote</span>
                        <Sparkles size={16} />
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                /* Success Checkout State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    textAlign: "center",
                    padding: "40px 0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    style={{ color: "#4CAF50", marginBottom: "24px" }}
                  >
                    <CheckCircle2 size={72} style={{ fill: "rgba(76,175,80,0.1)" }} />
                  </motion.div>

                  <h3
                    style={{
                      fontFamily: "var(--font-headings)",
                      fontSize: "2rem",
                      marginBottom: "12px",
                      color: "var(--color-chocolate-dark)",
                    }}
                  >
                    Quote Request Received!
                  </h3>
                  <p style={{ maxWidth: "420px", margin: "0 auto 24px", fontSize: "1.05rem" }}>
                    Thank you, <strong>{formData.name}</strong>! Your inquiry for a custom{" "}
                    <strong>{formData.eventType}</strong> setup has been cataloged.
                  </p>

                  <div
                    style={{
                      background: "var(--color-cream)",
                      padding: "20px",
                      borderRadius: "var(--radius-md)",
                      border: "2px dashed var(--color-glaze)",
                      textAlign: "left",
                      width: "100%",
                      maxWidth: "400px",
                      marginBottom: "32px",
                      fontSize: "0.92rem",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span>Inquiry Status:</span>
                      <strong style={{ color: "var(--color-pink-dark)" }}>Processing</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span>Event Date:</span>
                      <strong>{formData.date}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span>Design:</span>
                      <strong>{formData.designStyle}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Quantity:</span>
                      <strong>{formData.quantity} Donuts</strong>
                    </div>
                  </div>

                  <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)", maxWidth: "420px", marginBottom: "32px" }}>
                    Our master decorator, Digby Senior, will email you a beautiful custom visual menu draft and 
                    pricing proposal within 24 hours. Keep an eye on your inbox!
                  </p>

                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setStep(1);
                      setFormData({
                        eventType: "Birthday",
                        date: "",
                        deliveryMethod: "Pickup",
                        designStyle: "Donut Letters (Spelling Happy Birthday)",
                        flavors: "Assorted Mix",
                        customText: "",
                        customColors: "",
                        quantity: "24",
                        name: "",
                        email: "",
                        phone: "",
                        notes: "",
                      });
                    }}
                    className="btn btn-secondary"
                  >
                    Submit Another Inquiry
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
