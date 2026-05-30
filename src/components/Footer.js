import Link from "next/link";
import { Phone, MapPin, Clock, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Brand Section */}
        <div className="footer-brand">
          <Link href="/" className="logo-wrapper" style={{ display: "inline-flex" }}>
            <div className="logo-donut-icon"></div>
            <span>Digby's</span>
          </Link>
          <p className="footer-description">
            San Ramon's beloved family-owned donut shop crafting premium, handcrafted glazed, 
            artisan, and custom custom-event donuts fresh every single morning.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
            {/* Social media placeholders */}
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="Instagram">
              Instagram
            </a>
            <span style={{ opacity: 0.3 }}>|</span>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="Facebook">
              Facebook
            </a>
            <span style={{ opacity: 0.3 }}>|</span>
            <a href="https://yelp.com" target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="Yelp">
              Yelp
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="footer-title">Explore</h4>
          <ul className="footer-links">
            <li><Link href="/" className="footer-link">Home Page</Link></li>
            <li><Link href="/menu" className="footer-link">Donut & Coffee Menu</Link></li>
            <li><Link href="/custom-orders" className="footer-link">Custom Celebrations</Link></li>
            <li><Link href="/catering" className="footer-link">Catering Packages</Link></li>
            <li><Link href="/about" className="footer-link">Our Story</Link></li>
            <li><Link href="/contact" className="footer-link">Contact & Map</Link></li>
          </ul>
        </div>

        {/* Catering & Specials */}
        <div>
          <h4 className="footer-title">Catering & Events</h4>
          <ul className="footer-links">
            <li><Link href="/catering" className="footer-link">Office Meetings</Link></li>
            <li><Link href="/catering" className="footer-link">School Events</Link></li>
            <li><Link href="/custom-orders" className="footer-link">Birthday Parties</Link></li>
            <li><Link href="/custom-orders" className="footer-link">Corporate Packages</Link></li>
            <li><Link href="/custom-orders" className="footer-link">Donut Towers</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="footer-title">Visit Digby's</h4>
          <div className="footer-info-item">
            <MapPin size={18} style={{ color: "var(--color-pink)", flexShrink: 0, marginTop: "2px" }} />
            <span>
              2440 San Ramon Valley Blvd,<br />
              San Ramon, CA 94583
            </span>
          </div>
          <div className="footer-info-item">
            <Phone size={18} style={{ color: "var(--color-pink)", flexShrink: 0 }} />
            <a href="tel:+19255550190" className="footer-link" style={{ padding: 0 }}>(925) 555-0190</a>
          </div>
          <div className="footer-info-item">
            <Mail size={18} style={{ color: "var(--color-pink)", flexShrink: 0 }} />
            <a href="mailto:hello@digbysdonuts.com" className="footer-link" style={{ padding: 0 }}>hello@digbysdonuts.com</a>
          </div>
          <div className="footer-info-item">
            <Clock size={18} style={{ color: "var(--color-pink)", flexShrink: 0, marginTop: "2px" }} />
            <span>
              <strong>Tue - Fri:</strong> 5:30 AM - 1:00 PM<br />
              <strong>Sat - Sun:</strong> 6:00 AM - 2:00 PM<br />
              <span style={{ color: "var(--color-pink)", fontSize: "0.85rem" }}>Closed on Mondays</span>
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Digby's Premium Donuts. All rights reserved.</p>
        <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          Made with <Heart size={14} style={{ fill: "var(--color-pink)", color: "var(--color-pink)" }} /> in San Ramon, CA
        </p>
      </div>
    </footer>
  );
}
