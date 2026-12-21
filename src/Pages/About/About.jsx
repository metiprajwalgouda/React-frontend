import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import deskSetupImg from "../../Assets/Images/about/desk-setup.jpg";
import { useScrollReveal } from "../../Components/useScrollReveal";

const VALUES = [
  {
    num: "01",
    title: "Useful by design",
    desc: "We look for gadgets that solve everyday problems, not features you’ll never use.",
  },
  {
    num: "02",
    title: "Easy to choose",
    desc: "Clear specs and plain-language descriptions help you compare what matters.",
  },
  {
    num: "03",
    title: "Made for routines",
    desc: "From desk setups to weekend bags, we look for gear that fits the way you work and travel.",
  },
];

function About() {
  useScrollReveal();

  useEffect(() => {
    document.title = "PopTech — About";
  }, []);

  return (
    <main>
      {/* Section 1: About Hero Card */}
      <section className="py-4 py-md-5" aria-labelledby="about-hero-heading">
        <div className="container">
          <div className="hero-card hero-card--beige">
            <div className="row g-0 align-items-center">
              <div className="col-12 col-lg-6">
                <div className="hero-copy d-flex flex-column align-items-start gap-3">
                  <p className="eyebrow mb-0">01 / THE POPTECH STORY</p>
                  <h1 id="about-hero-heading" className="mb-0">
                    Good tech fits real life.
                  </h1>
                  <p className="hero-body mb-0">
                    PopTech is a gadget shop for the way you actually live. We focus on useful tech that makes your day a little easier, wherever it takes you.
                  </p>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="hero-media">
                  <img
                    src={deskSetupImg}
                    alt="Sunlit wooden desk with an olive-green laptop sleeve, wireless earbuds case, USB-C hub, dark green headphones, notebook, and potted plant"
                    width="800"
                    height="520"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Values / Selection Principles */}
      <section className="py-4 reveal" aria-labelledby="values-heading">
        <div className="container">
          <p className="eyebrow">02 / WHAT MATTERS TO US</p>
          <h2 id="values-heading" className="section-heading mb-4">
            How we choose what to carry
          </h2>

          <div className="row g-3 g-md-4">
            {VALUES.map((item) => (
              <div className="col-12 col-md-4" key={item.num}>
                <article className="card value-card p-4">
                  <p className="small fw-bold text-secondary mb-2">{item.num}</p>
                  <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                  <p className="text-secondary mb-0">{item.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Contact CTA Banner */}
      <section className="py-4 reveal" aria-labelledby="contact-cta-heading">
        <div className="container">
          <div className="cta-banner cta-banner--dark d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
              <p className="eyebrow eyebrow--light">03 / HERE TO HELP</p>
              <h2 id="contact-cta-heading" className="mb-1">
                Not sure what to pick?
              </h2>
              <p className="mb-0" style={{ color: "var(--text-on-dark-muted)" }}>
                Tell us what you need your gear to do.
              </p>
            </div>
            <div>
              <Link className="btn btn-beige" to="/contact">
                Get in touch -&gt;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
