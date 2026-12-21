import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBag } from "../../Context/BagContext";
import PasswordField, { evaluatePassword } from "../../Components/PasswordField";

const REGEX = {
  name: /^[A-Za-z][A-Za-z\s]{1,49}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  indianMobile: /^[6-9]\d{9}$/,
};

const INITIAL_FORM = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false,
};

function Signup() {
  const navigate = useNavigate();
  const { showToast } = useBag();
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Sign up";
  }, []);

  const errors = {
    fullName: !REGEX.name.test(form.fullName.trim())
      ? "Enter a valid name (2–50 letters only)."
      : "",
    email: !REGEX.email.test(form.email.trim())
      ? "Enter a valid email address (e.g., name@example.com)."
      : "",
    mobile: !REGEX.indianMobile.test(form.mobile.trim())
      ? "Enter a 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      : "",
    password: !evaluatePassword(form.password).allMet
      ? "Password must be 8+ chars with uppercase, lowercase, number, and special character."
      : "",
    confirmPassword:
      !form.confirmPassword || form.confirmPassword !== form.password
        ? "Passwords do not match."
        : "",
    agreeTerms: !form.agreeTerms ? "Please accept the store terms." : "",
  };

  const getValidationClass = (field) => {
    if (!touched[field] && !submitted) return "";
    return errors[field] ? " is-invalid" : " is-valid";
  };

  const handleChange = (field) => (e) => {
    let value = field === "agreeTerms" ? e.target.checked : e.target.value;
    if (field === "mobile") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    setForm((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const hasErrors = Object.values(errors).some(Boolean);
    if (hasErrors) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      showToast("Please fix the highlighted fields.");
      return;
    }

    showToast("Account created! Welcome to PopTech.");
    setForm(INITIAL_FORM);
    setTouched({});
    setSubmitted(false);
    navigate("/login");
  };

  return (
    <main>
      <section className="py-4 py-md-5" aria-label="Create account">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            {/* Left Promo Card (Desktop) */}
            <div className="col-lg-5 d-none d-lg-block">
              <aside
                className="auth-promo d-flex flex-column justify-content-between"
                aria-labelledby="signup-promo-heading"
              >
                <div>
                  <p className="eyebrow eyebrow--light">JOIN POPTECH</p>
                  <h2 id="signup-promo-heading" className="h2 fw-bold mt-2 mb-3">
                    Useful tech, more ease.
                  </h2>
                  <p className="mb-0" style={{ color: "var(--text-on-dark-muted)" }}>
                    Create an account to keep order updates and support details in one simple place.
                  </p>
                </div>
                <div className="auth-promo-inset">
                  <h3 className="h6 fw-bold text-white mb-1">A calmer way to shop</h3>
                  <p className="mb-0">Useful products. Clear information. Helpful support.</p>
                </div>
              </aside>
            </div>

            {/* Right Form Card */}
            <div className="col-12 col-lg-7">
              <div className="card surface-card auth-card-anim p-4 p-md-5 h-100">
                <p className="eyebrow">ACCOUNT ACCESS</p>
                <h1 className="section-heading mb-1">Create your account</h1>
                <p className="section-subcopy mb-4">
                  A few details and you&apos;re ready to browse.
                </p>

                <form
                  noValidate
                  className={shaking ? "is-shaking" : ""}
                  onAnimationEnd={() => setShaking(false)}
                  onSubmit={handleSubmit}
                >
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="signup-name">
                        Full name
                      </label>
                      <input
                        className={`form-control${getValidationClass("fullName")}`}
                        id="signup-name"
                        name="full_name"
                        type="text"
                        placeholder="Your name"
                        value={form.fullName}
                        onChange={handleChange("fullName")}
                        required
                      />
                      <div className="invalid-feedback">
                        {errors.fullName || "Enter a valid name (2–50 letters)."}
                      </div>
                      <div className="valid-feedback">Looks good!</div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="signup-email">
                        Email address
                      </label>
                      <input
                        className={`form-control${getValidationClass("email")}`}
                        id="signup-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange("email")}
                        required
                      />
                      <div className="invalid-feedback">
                        {errors.email || "Enter a valid email address."}
                      </div>
                      <div className="valid-feedback">Looks good!</div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="signup-phone">
                        Mobile number
                      </label>
                      <div className="input-group has-validation">
                        <span className="input-group-text">+91</span>
                        <input
                          className={`form-control${getValidationClass("mobile")}`}
                          id="signup-phone"
                          name="mobile"
                          type="tel"
                          maxLength={10}
                          placeholder="9876543210"
                          value={form.mobile}
                          onChange={handleChange("mobile")}
                          required
                        />
                        <div className="invalid-feedback">
                          {errors.mobile ||
                            "Enter a 10-digit Indian mobile number starting with 6, 7, 8, or 9."}
                        </div>
                        <div className="valid-feedback">Valid +91 number!</div>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <PasswordField
                        id="signup-password"
                        name="password"
                        label="Password"
                        placeholder="Create a password"
                        value={form.password}
                        onChange={handleChange("password")}
                        validationClass={getValidationClass("password")}
                        invalidFeedback={errors.password}
                        showStrength
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <PasswordField
                        id="signup-confirm"
                        name="confirm_password"
                        label="Confirm password"
                        placeholder="Re-enter password"
                        value={form.confirmPassword}
                        onChange={handleChange("confirmPassword")}
                        validationClass={getValidationClass("confirmPassword")}
                        invalidFeedback={errors.confirmPassword}
                        validFeedback="Passwords match!"
                      />
                    </div>

                    <div className="col-12 d-flex align-items-center justify-content-between flex-wrap gap-2 small mt-2">
                      <div className="form-check m-0">
                        <input
                          className={`form-check-input${getValidationClass("agreeTerms")}`}
                          id="signup-terms"
                          name="agree_terms"
                          type="checkbox"
                          checked={form.agreeTerms}
                          onChange={handleChange("agreeTerms")}
                          required
                        />
                        <label className="form-check-label" htmlFor="signup-terms">
                          I agree to the store terms.
                        </label>
                        <div className="invalid-feedback">Please accept the store terms.</div>
                      </div>
                      <Link className="text-link" to="/terms">
                        Terms &amp; conditions
                      </Link>
                    </div>

                    <div className="col-12 mt-3">
                      <button className="btn btn-dark w-100" type="submit">
                        Create account
                      </button>
                    </div>
                  </div>
                </form>

                <div className="small text-secondary d-flex flex-column gap-2 mt-3">
                  <p className="mb-0">Prototype flow only — no account is created.</p>
                  <p className="mb-0">
                    Already have an account?{" "}
                    <Link className="text-link" to="/login">
                      Sign in
                    </Link>
                  </p>
                  <p className="mb-0">
                    <Link className="text-link" to="/faqs">
                      FAQs
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Signup;
