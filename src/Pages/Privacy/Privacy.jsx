import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const PRIVACY_SECTIONS = [
  {
    title: "1. Information we collect",
    body: "In this frontend prototype, details you enter in forms or your shopping bag stay locally in your browser (localStorage) and are not transmitted to an external server.",
  },
  {
    title: "2. How information is used",
    body: "Saved bag items, wishlist selections, and prototype order records are used solely to power your storefront experience across page reloads.",
  },
  {
    title: "3. Cookies & local storage",
    body: "You can clear your browser storage at any time to reset your shopping bag, saved profile, wishlist, and prototype order history.",
  },
  {
    title: "4. Questions & updates",
    body: "Before launching a production store, replace this prototype notice with your official privacy policy and data controller contact details.",
  },
];

function Privacy() {
  useEffect(() => {
    document.title = "PopTech — Privacy Policy";
  }, []);

  return (
    <main>
      <section className="band-hero" aria-labelledby="privacy-heading">
        <div className="container">
          <p className="eyebrow">STORE INFORMATION</p>
          <h1 id="privacy-heading" className="mb-2">
            Privacy policy
          </h1>
          <p className="section-subcopy mb-0">
            How PopTech handles your details in this storefront prototype.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="card surface-card p-4 p-md-5">
            {PRIVACY_SECTIONS.map((item, idx) => (
              <article
                key={item.title}
                className={
                  idx === 0
                    ? "pb-3 border-bottom"
                    : idx === PRIVACY_SECTIONS.length - 1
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
            <Link className="text-link" to="/terms">
              Terms &amp; conditions
            </Link>
            <Link className="text-link" to="/contact">
              Contact support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Privacy;
