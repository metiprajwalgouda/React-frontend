import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import FAQs from "../Pages/FAQs/FAQs";
import Cart from "../Pages/Cart/Cart";
import Terms from "../Pages/Terms/Terms";
import Login from "../Pages/Login/Login";
import Signup from "../Pages/Signup/Signup";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";
import PasswordResetSent from "../Pages/PasswordResetSent/PasswordResetSent";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/password-reset-sent" element={<PasswordResetSent />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default AppRoutes;
