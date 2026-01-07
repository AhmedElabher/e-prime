import React from "react";
import "../CSS/Footer.css";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>E-PRIME</h3>
          <p>Your trusted store for the best products.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Hot Offers</a>
            </li>
            <li>
              <a href="#">Categories</a>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📍 Cairo, Egypt</p>
          <p>📞 +20 100 000 0000</p>
          <a
            href="mailto:ahmed.s.elabher@gmail.com"
            className="text-decoration-none text-white"
          >
            ahmed.s.elabher@gmail.com
          </a>
        </div>
      </div>

      <div className="copy">© 2025 E-PRIME. All Rights Reserved.</div>
    </footer>
  );
}

export default Footer;
