import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const TERMS_CLAUSES = [
  {
    title: "1. Using PopTech",
    body: "These terms are a prototype draft for the PopTech store. Use the site lawfully and provide accurate information when you place an order or contact support.",
  },
  {
    title: "2. Accounts and security",
    body: "Keep your account details current and your sign-in credentials private. Let us know if you believe someone has used your account without permission.",
  },
  {
    title: "3. Products and availability",
    body: "We aim to keep product descriptions, images, specifications, and compatibility information current. Availability can change, and an item is confirmed only when an order is accepted.",
  },
  {
    title: "4. Prices and payment",
    body: "Prices are shown in INR. Any delivery charges and available payment options should be displayed before an order is completed.",
  },
  {
    title: "5. Orders and delivery",
    body: "An order confirmation will summarize the items and delivery details. Delivery estimates are indicative and may vary by location or other circumstances.",
  },
  {
    title: "6. Returns and refunds",
    body: "Contact support before sending an item back. Eligibility, time limits, and refund methods must follow the final published returns policy.",
  },
  {
    title: "7. Use of site content",
    body: "PopTech names, marks, product copy, and imagery are provided for this store experience. Do not copy or reuse them in a way that misleads people about the source.",
  },
  {
    title: "8. Changes and support",
    body: "These terms may be updated. The final page should show the approved effective date and link any related privacy or returns policy. For questions, contact PopTech support.",
  },
];

function Terms() {
  useEffect(() => {
    document.title = "PopTech — Terms & conditions";
  }, []);

  return (
    <main>
      {/* Header Band */}
      <section className="band-hero" aria-labelledby="terms-heading">
        <div className="container">
          <p className="eyebrow">STORE INFORMATION</p>
          <h1 id="terms-heading" className="mb-2">
            Terms &amp; conditions
          </h1>
          <p className="section-subcopy mb-4">
            A clear overview of how this PopTech store prototype is intended to work.
          </p>

          <aside className="legal-notice" aria-label="Legal review notice">
            <p className="mb-1">
              <strong>DRAFT FOR LEGAL REVIEW</strong>
            </p>
            <p className="small text-secondary mb-0">
              Replace this sample copy with approved terms, jurisdiction details, and related policies before publishing.
            </p>
          </aside>
        </div>
      </section>

      {/* Terms Clauses */}
      <section className="py-4 py-md-5" aria-label="Terms clauses">
        <div className="container">
          <div className="card surface-card p-4 p-md-5">
            {TERMS_CLAUSES.map((clause, index) => {
              const isFirst = index === 0;
              const isLast = index === TERMS_CLAUSES.length - 1;
              const spacingClass = isFirst
                ? "pb-3 border-bottom"
                : isLast
                ? "pt-3"
                : "py-3 border-bottom";

              return (
                <article className={spacingClass} key={clause.title}>
                  <h2 className="h5 fw-bold mb-2">{clause.title}</h2>
                  <p className="text-secondary mb-0">{clause.body}</p>
                </article>
              );
            })}
          </div>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <Link className="btn btn-dark" to="/signup">
              Continue to sign up
            </Link>
            <Link className="btn btn-outline" to="/login">
              Sign in
            </Link>
          </div>
          <p className="mt-3 mb-0 d-flex flex-wrap gap-3">
            <Link className="text-link" to="/privacy">
              Privacy policy
            </Link>
            <Link className="text-link" to="/returns">
              Returns &amp; warranty
            </Link>
            <Link className="text-link" to="/contact">
              Contact support
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Terms;
