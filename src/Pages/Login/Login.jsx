import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBag } from "../../Context/BagContext";
import PasswordField, { evaluatePassword } from "../../Components/PasswordField";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function Login() {
  const navigate = useNavigate();
  const { showToast } = useBag();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Login";
  }, []);

  const errors = {
    email: !EMAIL_REGEX.test(email.trim())
      ? "Enter a valid email address (e.g., name@example.com)."
      : "",
    password: !evaluatePassword(password).allMet
      ? "Password must be 8+ chars with uppercase, lowercase, number, and special character."
      : "",
  };

  const getValidationClass = (field) => {
    if (!touched[field] && !submitted) return "";
    return errors[field] ? " is-invalid" : " is-valid";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (errors.email || errors.password) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      showToast("Please fix the highlighted fields.");
      return;
    }

    showToast("Signed in! Welcome back to PopTech.");
    setEmail("");
    setPassword("");
    setTouched({});
    setSubmitted(false);
    navigate("/");
  };

  return (
    <main>
      <section className="py-4 py-md-5" aria-label="Account sign in">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            {/* Left Promo Card (Desktop) */}
            <div className="col-lg-5 d-none d-lg-block">
              <aside
                className="auth-promo d-flex flex-column justify-content-between"
                aria-labelledby="login-promo-heading"
              >
                <div>
                  <p className="eyebrow eyebrow--light">POPTECH ACCOUNT</p>
                  <h2 id="login-promo-heading" className="h2 fw-bold mt-2 mb-3">
                    Good tech. Better days.
                  </h2>
                  <p className="mb-0" style={{ color: "var(--text-on-dark-muted)" }}>
                    Sign in to keep your details and order updates close at hand.
                  </p>
                </div>
                <div className="auth-promo-inset">
                  <p className="mb-0">
                    Thoughtful technology, simple routines, and support when you need it.
                  </p>
                </div>
              </aside>
            </div>

            {/* Right Form Card */}
            <div className="col-12 col-lg-7">
              <div className="card surface-card auth-card-anim p-4 p-md-5 h-100">
                <p className="eyebrow">ACCOUNT ACCESS</p>
                <h1 className="section-heading mb-1">Welcome back</h1>
                <p className="section-subcopy mb-4">Sign in to view your PopTech account.</p>

                <form
                  noValidate
                  className={shaking ? "is-shaking" : ""}
                  onAnimationEnd={() => setShaking(false)}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold small" htmlFor="login-email">
                      Email address
                    </label>
                    <input
                      className={`form-control${getValidationClass("email")}`}
                      id="login-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setTouched((prev) => ({ ...prev, email: true }));
                      }}
                      required
                    />
                    <div className="invalid-feedback">
                      {errors.email || "Enter a valid email address."}
                    </div>
                    <div className="valid-feedback">Looks good!</div>
                  </div>

                  <div className="mb-3">
                    <PasswordField
                      id="login-password"
                      name="password"
                      label="Password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setTouched((prev) => ({ ...prev, password: true }));
                      }}
                      validationClass={getValidationClass("password")}
                      invalidFeedback={errors.password}
                      showStrength
                    />
                  </div>

                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4 small">
                    <div className="form-check m-0">
                      <input
                        className="form-check-input"
                        id="login-remember"
                        name="remember"
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="login-remember">
                        Remember me
                      </label>
                    </div>
                    <Link className="text-link" to="/forgot-password">
                      Forgot password?
                    </Link>
                  </div>

                  <button className="btn btn-dark w-100 mb-3" type="submit">
                    Sign in
                  </button>
                </form>

                <div className="small text-secondary d-flex flex-column gap-2 mt-2">
                  <p className="mb-0">
                    New to PopTech?{" "}
                    <Link className="text-link" to="/signup">
                      Create account
                    </Link>
                  </p>
                  <p className="mb-0">Prototype flow only — no real account is created.</p>
                  <p className="mb-0">
                    By continuing, you agree to our{" "}
                    <Link className="text-link" to="/terms">
                      Terms &amp; conditions
                    </Link>
                    .
                  </p>
                  <p className="mb-0">
                    Need help?{" "}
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

export default Login;
