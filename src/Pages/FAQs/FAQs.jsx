import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const FAQ_ITEMS = [
  {
    q: "How do I track an order?",
    a: "Check your order confirmation for the latest status. If you need a hand, share the order number with Support.",
  },
  {
    q: "Can I check device compatibility?",
    a: "Yes. Send us your device make and model along with the gadget you're considering.",
  },
  {
    q: "What if I change my mind?",
    a: "Contact support before returning an item. Eligibility and timelines depend on the published returns policy.",
  },
  {
    q: "How do I reset my password?",
    a: 'Choose "Forgot password?" from Sign in to start the password reset flow.',
  },
  {
    q: "Which payment methods can I use?",
    a: "Available payment options and delivery charges are shown at checkout before you place an order.",
  },
  {
    q: "Where can I get more help?",
    a: "Visit the Contact page and tell us your order number, email address, and what you need.",
  },
];

function FAQs() {
  const [openIndices, setOpenIndices] = useState([0]);

  useEffect(() => {
    document.title = "PopTech — FAQs";
  }, []);

  const toggleIndex = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <main>
      {/* Header Band */}
      <section className="band-hero" aria-labelledby="faqs-heading">
        <div className="container">
          <p className="eyebrow">HELP &amp; SUPPORT</p>
          <h1 id="faqs-heading" className="mb-2">
            Frequently asked questions
          </h1>
          <p className="section-subcopy mb-0">
            Quick answers for choosing, ordering, and using everyday tech.
          </p>
        </div>
      </section>

      {/* FAQ Cards Grid */}
      <section className="py-4 py-md-5" aria-label="Questions and answers">
        <div className="container">
          <div className="row g-3 g-md-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              return (
                <div className="col-12 col-md-6" key={item.q}>
                  <article
                    className={`card faq-card p-4${isOpen ? " is-open" : ""}`}
                    onClick={() => toggleIndex(idx)}
                  >
                    <h2 className="mb-0">{item.q}</h2>
                    <p className="mb-0">{item.a}</p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support CTA Banner */}
      <section className="pb-4" aria-labelledby="faqs-cta-heading">
        <div className="container">
          <div className="cta-banner cta-banner--dark d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
              <p className="eyebrow eyebrow--light">WE'RE HERE TO HELP</p>
              <h2 id="faqs-cta-heading" className="mb-1">
                Still have a question?
              </h2>
              <p className="mb-0" style={{ color: "var(--text-on-dark-muted)" }}>
                Send us a note and we'll point you in the right direction.
              </p>
            </div>
            <div>
              <Link className="btn btn-light" to="/contact">
                Contact support
              </Link>
            </div>
          </div>

          <ul className="list-unstyled d-flex flex-wrap gap-3 mt-4 mb-0">
            <li>
              <Link className="text-link" to="/">
                Browse the store
              </Link>
            </li>
            <li>
              <Link className="text-link" to="/about">
                About PopTech
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default FAQs;
