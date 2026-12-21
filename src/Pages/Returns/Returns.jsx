import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const RETURN_ITEMS = [
  {
    title: "1. 7-day return window",
    body: "Unused gadgets in original packaging with all cables and accessories are eligible for a return within 7 days of delivery.",
  },
  {
    title: "2. 1-year PopTech warranty",
    body: "All PopTech audio, power, and desk accessories include a 1-year replacement warranty against manufacturing defects.",
  },
  {
    title: "3. How to start a return",
    body: "Visit the Contact page with your order ID (e.g. PT-123456) and a brief note on the issue.",
  },
];

function Returns() {
  useEffect(() => {
    document.title = "PopTech — Returns & Warranty";
  }, []);

  return (
    <main>
      <section className="band-hero" aria-labelledby="returns-heading">
        <div className="container">
          <p className="eyebrow">HELP &amp; POLICIES</p>
          <h1 id="returns-heading" className="mb-2">
            Returns &amp; warranty
          </h1>
          <p className="section-subcopy mb-0">
            Simple, clear guidelines if something isn&apos;t quite right.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="card surface-card p-4 p-md-5">
            {RETURN_ITEMS.map((item, idx) => (
              <article
                key={item.title}
                className={
                  idx === 0
                    ? "pb-3 border-bottom"
                    : idx === RETURN_ITEMS.length - 1
                    ? "pt-3"
                    : "py-3 border-bottom"
                }
              >
                <h2 className="h5 fw-bold mb-2">{item.title}</h2>
                <p className="text-secondary mb-0">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link className="btn btn-dark" to="/contact">
              Contact support
            </Link>
            <Link className="btn btn-outline" to="/faqs">
              Read FAQs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Returns;
