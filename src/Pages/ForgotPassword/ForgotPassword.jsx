import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function ForgotPassword() {
  const navigate = useNavigate();
  const { showToast } = useBag();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Forgot password";
  }, []);

  const isInvalid = !EMAIL_REGEX.test(email.trim());
  const validationClass =
    !touched && !submitted ? "" : isInvalid ? " is-invalid" : " is-valid";

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (isInvalid) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      showToast("Please fix the highlighted fields.");
      return;
    }

    navigate(`/password-reset-sent?email=${encodeURIComponent(email.trim())}`);
  };

  return (
    <main>
      <section className="py-4 py-md-5" aria-labelledby="forgot-heading">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
              <div className="card surface-card auth-card-anim p-4 p-md-5">
                <p className="eyebrow">ACCOUNT ACCESS</p>
                <h1 id="forgot-heading" className="section-heading mb-1">
                  Forgot your password?
                </h1>
                <p className="section-subcopy mb-4">
                  Enter the email address linked to your account and we&apos;ll show the next step.
                </p>

                <form
                  noValidate
                  className={shaking ? "is-shaking" : ""}
                  onAnimationEnd={() => setShaking(false)}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold small" htmlFor="forgot-email">
                      Email address
                    </label>
                    <input
                      className={`form-control${validationClass}`}
                      id="forgot-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setTouched(true);
                      }}
                      required
                    />
                    <div className="invalid-feedback">
                      Enter a valid email address (e.g., name@example.com).
                    </div>
                    <div className="valid-feedback">Looks good!</div>
                  </div>

                  <button className="btn btn-dark w-100 mb-3" type="submit">
                    Send reset link
                  </button>
                </form>

                <div className="small text-secondary d-flex flex-column gap-2 mt-2">
                  <p className="mb-0">Prototype confirmation only — no email is sent.</p>
                  <p className="mb-0">
                    Remember your password?{" "}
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

export default ForgotPassword;
