import React, { useState, useEffect } from "react";
import { useBag } from "../../Context/BagContext";
import { useScrollReveal } from "../../Components/useScrollReveal";

const REGEX = {
  name: /^[A-Za-z][A-Za-z\s]{1,49}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  indianMobile: /^[6-9]\d{9}$/,
};

const INITIAL_FORM = {
  name: "",
  email: "",
  mobile: "",
  topic: "",
  message: "",
};

function Contact() {
  useScrollReveal();
  const { showToast } = useBag();
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Contact Us";
  }, []);

  const errors = {
    name: !REGEX.name.test(form.name.trim())
      ? "Enter a valid name (2–50 letters only)."
      : "",
    email: !REGEX.email.test(form.email.trim())
      ? "Enter a valid email address (e.g., name@example.com)."
      : "",
    mobile: !REGEX.indianMobile.test(form.mobile.trim())
      ? "Enter a 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      : "",
    topic: form.topic.trim() === "" ? "Please choose a topic." : "",
    message: form.message.trim() === "" ? "Please enter your message." : "",
  };

  const getValidationClass = (field) => {
    if (!touched[field] && !submitted) return "";
    return errors[field] ? " is-invalid" : " is-valid";
  };

  const handleChange = (field) => (e) => {
    let value = e.target.value;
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
      showToast("Please fix the highlighted fields.");
      return;
    }
    showToast("Message sent! Support will reply soon.");
    setForm(INITIAL_FORM);
    setTouched({});
    setSubmitted(false);
  };

  return (
    <main>
      {/* Section 1: Hero Band */}
      <section className="band-hero" aria-labelledby="contact-hero-heading">
        <div className="container">
          <p className="eyebrow">POPTECH SUPPORT</p>
          <h1 id="contact-hero-heading" className="mb-2">
            Let’s talk tech.
          </h1>
          <p className="section-subcopy mb-0" style={{ maxWidth: "56ch" }}>
            Need help choosing a gadget or have a question about your order? Send us a message.
          </p>
        </div>
      </section>

      {/* Section 2: Support Form & Quick Help */}
      <section className="py-4 py-md-5" aria-label="Contact support">
        <div className="container">
          <div className="row g-4 align-items-start">
            {/* Contact Form Card */}
            <div className="col-12 col-lg-8">
              <div className="card surface-card p-4 p-md-5">
                <h2 className="section-heading mb-1">Send a message</h2>
                <p className="section-subcopy mb-4">All fields are required.</p>

                <form noValidate onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="contact-name">
                        Name
                      </label>
                      <input
                        className={`form-control${getValidationClass("name")}`}
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange("name")}
                        required
                      />
                      <div className="invalid-feedback">{errors.name || "Enter a valid name."}</div>
                      <div className="valid-feedback">Looks good!</div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="contact-email">
                        Email
                      </label>
                      <input
                        className={`form-control${getValidationClass("email")}`}
                        id="contact-email"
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

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="contact-phone">
                        Mobile number
                      </label>
                      <div className="input-group has-validation">
                        <span className="input-group-text">+91</span>
                        <input
                          className={`form-control${getValidationClass("mobile")}`}
                          id="contact-phone"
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
                            "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."}
                        </div>
                        <div className="valid-feedback">Valid +91 number!</div>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="contact-topic">
                        Topic
                      </label>
                      <select
                        className={`form-select${getValidationClass("topic")}`}
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        onChange={handleChange("topic")}
                        required
                      >
                        <option value="" disabled>
                          Choose a topic
                        </option>
                        <option value="order">Order questions</option>
                        <option value="advice">Product advice</option>
                        <option value="compatibility">Compatibility check</option>
                        <option value="other">Anything else</option>
                      </select>
                      <div className="invalid-feedback">Please choose a topic.</div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="contact-message">
                        Message
                      </label>
                      <textarea
                        className={`form-control${getValidationClass("message")}`}
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Tell us how we can help."
                        value={form.message}
                        onChange={handleChange("message")}
                        required
                      ></textarea>
                      <div className="invalid-feedback">Please enter your message.</div>
                    </div>

                    <div className="col-12 mt-3">
                      <button className="btn btn-dark" type="submit">
                        Send message -&gt;
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Quick Help Card */}
            <div className="col-12 col-lg-4">
              <aside className="card sage-card p-4" aria-labelledby="quick-help-heading">
                <p className="eyebrow">QUICK HELP</p>
                <h2 id="quick-help-heading" className="h4 fw-bold mb-3">
                  What can we help with?
                </h2>

                <ul className="list-unstyled m-0">
                  <li
                    className="pb-3 border-bottom"
                    style={{ borderColor: "var(--border-sage)" }}
                  >
                    <h3 className="h6 fw-bold mb-1">Order questions</h3>
                    <p className="small text-secondary mb-0">
                      Share your order number if you have it.
                    </p>
                  </li>
                  <li
                    className="py-3 border-bottom"
                    style={{ borderColor: "var(--border-sage)" }}
                  >
                    <h3 className="h6 fw-bold mb-1">Product advice</h3>
                    <p className="small text-secondary mb-0">
                      Tell us which gadget or device you’re considering.
                    </p>
                  </li>
                  <li className="pt-3">
                    <h3 className="h6 fw-bold mb-1">Anything else</h3>
                    <p className="small text-secondary mb-0">
                      Send us a note with as much detail as you can.
                    </p>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ Block */}
      <section className="py-4 reveal" aria-labelledby="faq-heading">
        <div className="container">
          <p className="eyebrow">BEFORE YOU WRITE</p>
          <h2 id="faq-heading" className="section-heading mb-3">
            Common questions
          </h2>

          <div className="card surface-card p-4">
            <article className="pb-3 border-bottom">
              <h3 className="h6 fw-bold mb-1">
                What should I include in an order question?
              </h3>
              <p className="text-secondary mb-0">
                Include your order number, the email address you used to order, and a short description of what happened.
              </p>
            </article>

            <article className="pt-3">
              <h3 className="h6 fw-bold mb-1">Can you help me check compatibility?</h3>
              <p className="text-secondary mb-0">
                Yes. Tell us the make and model of your device and which gadget you’re considering.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
