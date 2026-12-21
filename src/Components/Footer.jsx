import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-start justify-content-between gap-4">
          <div className="footer-brand">
            <Link className="brand-mark" to="/">
              poptech
            </Link>
            <p className="footer-tagline mb-0">Useful tech for real life.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <ul className="list-unstyled d-flex flex-wrap gap-3 m-0">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/shop">Shop</Link>
              </li>
              <li>
                <Link to="/orders">Orders</Link>
              </li>
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <Link to="/faqs">FAQs</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/login">Sign in</Link>
              </li>
            </ul>
          </nav>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
          <p className="mb-0">&copy; PopTech</p>
          <p className="mb-0">Made in India Products</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
