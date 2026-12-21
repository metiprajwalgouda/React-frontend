import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useBag } from "../Context/BagContext";

function Navbar() {
  const { totalCount, bagBounce, wishlist } = useBag();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const isLoginPage = pathname === "/login";
  const authPath = isLoginPage ? "/signup" : "/login";
  const authLabel = isLoginPage ? "Create account" : "Sign in";

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg py-2" aria-label="Primary">
        <div className="container">
          <Link className="brand-mark navbar-brand m-0" to="/" onClick={closeMenu}>
            poptech
          </Link>

          <div className="d-flex align-items-center gap-2 order-lg-3">
            <NavLink
              className="header-action-pill d-none d-md-inline-flex"
              to="/wishlist"
              onClick={closeMenu}
            >
              Saved ({wishlist.length})
            </NavLink>
            <NavLink
              className="header-action-pill d-none d-sm-inline-flex"
              to={authPath}
              onClick={closeMenu}
            >
              {authLabel}
            </NavLink>
            <NavLink
              className={`header-action-pill bag-link${bagBounce ? " bag-bounce" : ""}`}
              to="/cart"
              onClick={closeMenu}
            >
              Bag ({totalCount})
            </NavLink>
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="mainNav"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div
            className={`collapse navbar-collapse justify-content-center primary-nav order-lg-2${
              menuOpen ? " show" : ""
            }`}
            id="mainNav"
          >
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/"
                  end
                  onClick={closeMenu}
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/shop"
                  onClick={closeMenu}
                >
                  Shop
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/about"
                  onClick={closeMenu}
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/contact"
                  onClick={closeMenu}
                >
                  Contact
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/faqs"
                  onClick={closeMenu}
                >
                  FAQs
                </NavLink>
              </li>
              <li className="nav-item d-md-none">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to="/wishlist"
                  onClick={closeMenu}
                >
                  Saved ({wishlist.length})
                </NavLink>
              </li>
              <li className="nav-item d-sm-none">
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                  to={authPath}
                  onClick={closeMenu}
                >
                  {authLabel}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
