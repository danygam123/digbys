"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, ChevronRight, Calculator, Sparkles, Building, Landmark, Compass, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function CateringPage() {
  const [guests, setGuests] = useState(25);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    eventType: "Corporate Meeting",
    comments: "",
  });

  const [errors, setErrors] = useState({});

  // Calculations
  const averageDonutsPerPerson = 1.5;
  const totalDonutsNeeded = Math.ceil(guests * averageDonutsPerPerson);
  const dozensNeeded = Math.ceil(totalDonutsNeeded / 12);
  const coffeeBoxesNeeded = Math.ceil(guests / 10);

  // Pricing constants
  const dozenPrice = 38.0; // Premium dozen price
  const coffeeBoxPrice = 28.0; // Premium coffee box price
  const estimatedCost = dozensNeeded * dozenPrice + coffeeBoxesNeeded * coffeeBoxPrice;

  // Recommendations based on size
  let packTitle = "The Boardroom Builder";
  let packDesc = "Perfect for standard team syncs and cozy family celebrations.";
  if (guests < 15) {
    packTitle = "The Sweet Starter Pack";
    packDesc = "Ideal for small office morning check-ins and boutique brunches.";
  } else if (guests > 60) {
    packTitle = "The San Ramon Grand Assembly";
    packDesc = "Tailored for major conferences, high school events, and large weddings.";
  }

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
    if (!formData.name.trim()) newErrors.name = "Contact name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setSubmitted(true);
    }
  };

  const cateringCards = [
    {
      title: "Corporate & Offices",
      desc: "Immensely popular among local San Ramon tech companies, clinics, and offices. Delivered hot in premium wooden-styled assortments.",
      icon: <Building size={24} />,
      color: "var(--color-glaze-light)",
    },
    {
      title: "Schools & Booster Clubs",
      desc: "From Cal High events to booster drives, we provide custom school-themed assortments at school-event friendly pricing structures.",
      icon: <Landmark size={24} />,
      color: "var(--color-pink-light)",
    },
    {
      title: "Showers & Milestones",
      desc: "Charming displays crafted beautifully with pastel glazes and organic toppings to perfectly complete baby shower and birthday setups.",
      icon: <Compass size={24} />,
      color: "var(--color-glaze-light)",
    },
  ];

  return (
    <div className="layout-container">
      <Header />

      <main className="main-content" style={{ padding: "60px 0 100px" }}>
        <div className="section-container">
          {/* Page title */}
          <div className="section-title-wrapper">
            <span className="section-badge">Catering & Events</span>
            <h1 className="section-title" style={{ fontSize: "3rem" }}>
              Catering Packages & Calculator
            </h1>
            <p style={{ maxWidth: "600px", margin: "16px auto 0" }}>
              Indulge your team, family, or event guests in San Ramon with the freshest bakery catering in the East Bay. 
              Use our live estimator tool to build your custom package.
            </p>
          </div>

          {/* Core visual banner and services grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.9fr 1.1fr",
              gap: "48px",
              alignItems: "center",
              marginBottom: "80px",
            }}
          >
            <div
              style={{
                position: "relative",
                height: "400px",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <Image
                src="/catering_display.png"
                alt="Gourmet donuts and coffee catering table display"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div>
              <h2 style={{ fontSize: "1.8rem", marginBottom: "16px", color: "var(--color-chocolate)" }}>
                San Ramon's Choice Event Partner
              </h2>
              <p style={{ color: "var(--color-text-muted)", marginBottom: "32px" }}>
                At Digby's, we are committed to making your events run flawlessly. Every catering order is packed with 
                insulating warm coffee boxes and beautifully crafted displays. Available for early morning delivery 
                across San Ramon Valley.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {cateringCards.map((card, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: card.color,
                      padding: "24px",
                      borderRadius: "var(--radius-md)",
                      display: "flex",
                      gap: "20px",
                      alignItems: "flex-start",
                      border: "1px solid rgba(92,61,46,0.04)",
                    }}
                  >
                    <div style={{ color: "var(--color-chocolate-dark)", background: "var(--color-white)", padding: "12px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-sm)" }}>
                      {card.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.15rem", marginBottom: "6px", color: "var(--color-chocolate-dark)" }}>
                        {card.title}
                      </h3>
                      <p style={{ fontSize: "0.92rem", color: "var(--color-text-muted)" }}>{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DYNAMIC CATERING CALCULATOR SECTION */}
          <section
            style={{
              background: "var(--color-white)",
              borderRadius: "var(--radius-lg)",
              padding: "48px",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid rgba(92, 61, 46, 0.05)",
              marginBottom: "80px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
              <Calculator size={28} style={{ color: "var(--color-pink-dark)" }} />
              <h2 style={{ fontFamily: "var(--font-headings)", fontSize: "1.8rem", color: "var(--color-chocolate-dark)" }}>
                Live Bulk Catering Estimator
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 0.9fr",
                gap: "48px",
                alignItems: "start",
              }}
            >
              {/* Slider Control */}
              <div>
                <div style={{ marginBottom: "36px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <label className="form-label" style={{ fontSize: "1.05rem" }}>Number of Attending Guests</label>
                    <strong
                      style={{
                        fontFamily: "var(--font-headings)",
                        fontSize: "2rem",
                        color: "var(--color-pink-dark)",
                      }}
                    >
                      {guests} People
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    step="5"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    style={{
                      width: "100%",
                      accentColor: "var(--color-pink-dark)",
                      height: "8px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "8px" }}>
                    <span>10 guests</span>
                    <span>50 guests</span>
                    <span>100 guests</span>
                    <span>150 guests</span>
                  </div>
                </div>

                {/* Estimate breakdown cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", background: "var(--color-cream)", padding: "20px", borderRadius: "var(--radius-md)", border: "1px solid rgba(92,61,46,0.06)" }}>
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--color-chocolate-dark)" }}>Estimated Donuts Needed</h4>
                      <small style={{ color: "var(--color-text-muted)" }}>Based on ~1.5 donuts per person</small>
                    </div>
                    <strong style={{ fontSize: "1.5rem", color: "var(--color-chocolate-dark)", fontFamily: "var(--font-headings)" }}>
                      {dozensNeeded} Dozen ({totalDonutsNeeded} units)
                    </strong>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", background: "var(--color-cream)", padding: "20px", borderRadius: "var(--radius-md)", border: "1px solid rgba(92,61,46,0.06)" }}>
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--color-chocolate-dark)" }}>Premium Brew Coffee Boxes</h4>
                      <small style={{ color: "var(--color-text-muted)" }}>1 box serves ~10 guests (cups/sugars incl.)</small>
                    </div>
                    <strong style={{ fontSize: "1.5rem", color: "var(--color-chocolate-dark)", fontFamily: "var(--font-headings)" }}>
                      {coffeeBoxesNeeded} Brew Boxes
                    </strong>
                  </div>
                </div>
              </div>

              {/* Recommendation Card */}
              <div
                style={{
                  background: "var(--color-glaze-light)",
                  borderRadius: "var(--radius-md)",
                  padding: "36px",
                  border: "2px dashed var(--color-glaze)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <span
                    style={{
                      background: "var(--color-chocolate)",
                      color: "var(--color-cream)",
                      fontFamily: "var(--font-headings)",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      textTransform: "uppercase",
                      padding: "4px 12px",
                      borderRadius: "var(--radius-full)",
                      display: "inline-block",
                      marginBottom: "16px",
                    }}
                  >
                    Recommended Package
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-headings)",
                      fontSize: "1.6rem",
                      marginBottom: "8px",
                      color: "var(--color-chocolate-dark)",
                    }}
                  >
                    {packTitle}
                  </h3>
                  <p style={{ fontSize: "0.92rem", marginBottom: "24px" }}>{packDesc}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderBottom: "1px solid rgba(92,61,46,0.1)", paddingBottom: "20px", marginBottom: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem" }}>
                      <span>{dozensNeeded} Dozens Assorted Donuts:</span>
                      <strong>${(dozensNeeded * dozenPrice).toFixed(2)}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem" }}>
                      <span>{coffeeBoxesNeeded} Brew Coffee Boxes:</span>
                      <strong>${(coffeeBoxesNeeded * coffeeBoxPrice).toFixed(2)}</strong>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <span>Estimated Total:</span>
                    <strong
                      style={{
                        fontFamily: "var(--font-headings)",
                        fontSize: "2rem",
                        color: "var(--color-chocolate-dark)",
                      }}
                    >
                      ${estimatedCost.toFixed(2)}
                    </strong>
                  </div>
                  <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", fontStyle: "italic" }}>
                    * Taxes, custom lettering, and delivery fees will be detailed in the finalized quote proposal.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* QUOTE REQUEST FORM */}
          <section
            style={{
              background: "var(--color-pink-light)",
              borderRadius: "var(--radius-lg)",
              padding: "48px",
              border: "1px solid rgba(224,108,126,0.1)",
            }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
                  <Sparkles size={24} style={{ color: "var(--color-pink-dark)" }} />
                  <h2 style={{ fontFamily: "var(--font-headings)", fontSize: "1.8rem", color: "var(--color-chocolate-dark)", margin: 0 }}>
                    Request a Professional Event Quote
                  </h2>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                  <div className="form-group">
                    <label className="form-label">Contact Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                    {errors.name && <small style={{ color: "red", fontWeight: "600" }}>{errors.name}</small>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Company / Organization (Optional)</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="e.g. Chevron San Ramon"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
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
                    <label className="form-label">Phone Number *</label>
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
                  <label className="form-label">Event Type</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="Corporate Meeting">🏢 Office Meeting / Sync</option>
                    <option value="School Event">🎒 School / Classroom Gathering</option>
                    <option value="Community Fundraiser">🏆 Community / Sports Fundraiser</option>
                    <option value="Large Festival">🎪 Public Festival / Carnival</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Special Delivery Instructions / Flavours Preferred</label>
                  <textarea
                    name="comments"
                    rows={3}
                    placeholder="e.g. Please deliver to corporate building lobby at 7:30 AM sharp. Assorted glaze and sprinkles, half classic and half specialty..."
                    value={formData.comments}
                    onChange={handleInputChange}
                    className="form-textarea"
                  />
                </div>

                <div style={{ textAlign: "right", marginTop: "12px" }}>
                  <button type="submit" className="btn btn-primary" style={{ padding: "14px 40px", fontSize: "1.05rem" }}>
                    <span>Submit Quote Proposal</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </form>
            ) : (
              /* Submission Successful Block */
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  textAlign: "center",
                  padding: "40px 0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div style={{ color: "#4CAF50", marginBottom: "20px" }}>
                  <CheckCircle size={64} style={{ fill: "rgba(76,175,80,0.1)" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-headings)", fontSize: "1.8rem", marginBottom: "12px" }}>
                  Catering Request Cataloged!
                </h3>
                <p style={{ maxWidth: "480px", margin: "0 auto 24px", fontSize: "1.05rem" }}>
                  Thank you, <strong>{formData.name}</strong>! Your catering quote request has been processed 
                  with the estimated counts for <strong>{guests} guests</strong>.
                </p>
                <div
                  style={{
                    background: "var(--color-white)",
                    padding: "24px",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid rgba(92,61,46,0.08)",
                    textAlign: "left",
                    width: "100%",
                    maxWidth: "420px",
                    marginBottom: "32px",
                    fontSize: "0.95rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span>Catering Status:</span>
                    <strong style={{ color: "var(--color-pink-dark)" }}>Drafting Proposal</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span>Estimated Pack:</span>
                    <strong>{packTitle}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span>Donut Count:</span>
                    <strong>{dozensNeeded} Dozens ({totalDonutsNeeded} donuts)</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Coffee Box Count:</span>
                    <strong>{coffeeBoxesNeeded} Boxes</strong>
                  </div>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", maxWidth: "480px", marginBottom: "32px" }}>
                  Our event coordinator will email your finalized quote sheet, custom delivery invoice, and payment 
                  portals shortly. Warm glazed greetings from the family!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setGuests(25);
                    setFormData({
                      company: "",
                      name: "",
                      email: "",
                      phone: "",
                      eventType: "Corporate Meeting",
                      comments: "",
                    });
                  }}
                  className="btn btn-secondary"
                >
                  Calculate Another Package
                </button>
              </motion.div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
