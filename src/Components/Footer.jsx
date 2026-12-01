
import React from "react";


const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-about">
            <a href="/" className="footer-logo">
              <span>✦</span> BrandName
            </a>

            <p>
              We create modern digital experiences that help
              businesses grow, innovate, and succeed.
            </p>

            <div className="social-links">
              <a href="https://facebook.com" aria-label="Facebook">f</a>
              <a href="https://instagram.com" aria-label="Instagram">ig</a>
              <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
              <a href="https://twitter.com" aria-label="Twitter">𝕏</a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/services">Services</a>
            <a href="/projects">Our Projects</a>
            <a href="/contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>
            <a href="/services">Web Development</a>
            <a href="/services">UI/UX Design</a>
            <a href="/services">Digital Marketing</a>
            <a href="/services">Brand Strategy</a>
            <a href="/services">Consulting</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>
            <p>Ahmedabad, Gujarat, India</p>
            <a href="mailto:hello@example.com">
              hello@example.com
            </a>
            <a href="tel:+919876543210">
              +91 98765 43210
            </a>
          </div>

        </div>

        <div className="footer-newsletter">
          <div>
            <h3>Stay Connected</h3>
            <p>Get the latest updates and insights from us.</p>
          </div>

          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe ↗</button>
          </form>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BrandName. All rights reserved.</p>

          <div>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
