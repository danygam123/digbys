"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Navigation } from "lucide-react";

export default function HoursStatus() {
  const [status, setStatus] = useState({ isOpen: false, text: "Checking shop status..." });

  useEffect(() => {
    const checkOpenStatus = () => {
      // Local time in California (Pacific Time)
      // Since the user is in California (San Ramon), standard JS Date is perfect!
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hour = now.getHours();
      const min = now.getMinutes();
      const currentMinutes = hour * 60 + min;

      // Tue - Fri: 5:30 AM - 1:00 PM (330 mins to 780 mins)
      const weekdayStart = 5 * 60 + 30; // 330
      const weekdayEnd = 13 * 60; // 780

      // Sat - Sun: 6:00 AM - 2:00 PM (360 mins to 840 mins)
      const weekendStart = 6 * 60; // 360
      const weekendEnd = 14 * 60; // 840

      let isOpen = false;
      let statusText = "";

      if (day === 1) {
        // Monday
        isOpen = false;
        statusText = "Closed Today (Monday) • Opens Tuesday at 5:30 AM";
      } else if (day >= 2 && day <= 5) {
        // Tuesday to Friday
        if (currentMinutes >= weekdayStart && currentMinutes < weekdayEnd) {
          isOpen = true;
          statusText = `Open Now • Closes at 1:00 PM`;
        } else if (currentMinutes < weekdayStart) {
          isOpen = false;
          statusText = `Closed • Opens at 5:30 AM Today`;
        } else {
          isOpen = false;
          statusText = `Closed Now • Opens Tomorrow at 5:30 AM`;
        }
      } else {
        // Saturday and Sunday
        if (currentMinutes >= weekendStart && currentMinutes < weekendEnd) {
          isOpen = true;
          statusText = `Open Now • Closes at 2:00 PM`;
        } else if (currentMinutes < weekendStart) {
          isOpen = false;
          statusText = `Closed • Opens at 6:00 AM Today`;
        } else {
          isOpen = false;
          statusText = day === 0 
            ? "Closed Now • Opens Tuesday at 5:30 AM" 
            : "Closed Now • Opens Sunday at 6:00 AM";
        }
      }

      setStatus({ isOpen, text: statusText });
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "24px",
        marginTop: "32px",
        background: "var(--color-white)",
        padding: "24px",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid rgba(92, 61, 46, 0.06)",
        maxWidth: "600px",
      }}
    >
      <div style={{ flex: 1, minWidth: "200px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <Clock size={20} style={{ color: "var(--color-chocolate)" }} />
          <span style={{ fontFamily: "var(--font-headings)", fontWeight: 700, fontSize: "1.1rem" }}>
            Store Hours
          </span>
        </div>
        <div style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Tuesday - Friday</span>
            <strong>5:30 AM - 1:00 PM</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Saturday - Sunday</span>
            <strong>6:00 AM - 2:00 PM</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-pink-dark)" }}>
            <span>Monday</span>
            <strong>Closed</strong>
          </div>
        </div>
      </div>

      <div style={{ width: "2px", background: "rgba(92, 61, 46, 0.08)" }} className="hours-divider" />

      <div style={{ flex: 1, minWidth: "200px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {/* Status Indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: status.isOpen ? "#4CAF50" : "#F44336",
              boxShadow: status.isOpen 
                ? "0 0 10px rgba(76, 175, 80, 0.6)" 
                : "0 0 10px rgba(244, 67, 54, 0.6)",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-headings)",
              fontWeight: 700,
              color: status.isOpen ? "#388E3C" : "#D32F2F",
              fontSize: "1.1rem",
            }}
          >
            {status.isOpen ? "Fresh Donuts Hot!" : "Freshly Baking..."}
          </span>
        </div>
        <p style={{ fontSize: "0.95rem", color: "var(--color-text)", fontWeight: "500", marginBottom: "12px" }}>
          {status.text}
        </p>
        <a
          href="https://maps.google.com/?q=2440+San+Ramon+Valley+Blvd,+San+Ramon,+CA+94583"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "var(--color-pink-dark)",
            fontFamily: "var(--font-headings)",
          }}
        >
          <Navigation size={14} />
          <span>Get Live Directions</span>
        </a>
      </div>
    </div>
  );
}
