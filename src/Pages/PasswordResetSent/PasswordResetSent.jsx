import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

function PasswordResetSent() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");

  useEffect(() => {
    document.title = "PopTech — Password reset sent";
  }, []);

  return (
    <main>
      <section className="py-4 py-md-5" aria-labelledby="reset-sent-heading">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
              <div className="card surface-card auth-card-anim p-4 p-md-5">
                <div className="check-badge mb-3" aria-hidden="true">
                  &#10003;
                </div>
                <p className="eyebrow">PASSWORD RESET</p>
                <h1 id="reset-sent-heading" className="section-heading mb-1">
                  Check your inbox
                </h1>
                <p className="section-subcopy mb-3">
                  {email ? (
                    <>
                      If an account exists for <strong>{email}</strong>, password reset instructions will be sent there.
                    </>
                  ) : (
                    "If an account exists for that address, password reset instructions will be sent there."
                  )}
                </p>

                <p className="notice-pill mb-4" role="status">
                  This is a prototype confirmation. No email has been sent.
                </p>

                <Link className="btn btn-dark w-100 mb-3" to="/login">
                  Return to sign in
                </Link>

                <div className="d-flex flex-wrap gap-3 small">
                  <Link className="text-link" to="/forgot-password">
                    Try another email
                  </Link>
                  <Link className="text-link" to="/faqs">
                    FAQs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PasswordResetSent;
