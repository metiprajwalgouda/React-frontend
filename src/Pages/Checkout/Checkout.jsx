import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

const REGEX = {
  name: /^[A-Za-z][A-Za-z\s]{1,49}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  mobile: /^[6-9]\d{9}$/,
  pin: /^\d{6}$/,
};

function Checkout() {
  const navigate = useNavigate();
  const { bag, placeOrder, showToast } = useBag();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    address: "",
    city: "",
    pinCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Checkout";
  }, []);

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 79;
  const total = subtotal + delivery;

  const errors = {
    fullName: !REGEX.name.test(form.fullName.trim()) ? "Enter a valid full name." : "",
    email: !REGEX.email.test(form.email.trim()) ? "Enter a valid email address." : "",
    mobile: !REGEX.mobile.test(form.mobile.trim()) ? "Enter a 10-digit Indian mobile number." : "",
    address: form.address.trim().length < 5 ? "Enter your street address." : "",
    city: form.city.trim().length < 2 ? "Enter your city." : "",
    pinCode: !REGEX.pin.test(form.pinCode.trim()) ? "Enter a valid 6-digit PIN code." : "",
  };

  const getValidationClass = (field) => {
    if (!touched[field] && !submitted) return "";
    return errors[field] ? " is-invalid" : " is-valid";
  };

  const handleChange = (field) => (e) => {
    let val = e.target.value;
    if (field === "mobile") val = val.replace(/\D/g, "").slice(0, 10);
    if (field === "pinCode") val = val.replace(/\D/g, "").slice(0, 6);
    setForm((prev) => ({ ...prev, [field]: val }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      showToast("Please complete all shipping details.");
      return;
    }

    const order = placeOrder({
      shipping: { ...form },
      paymentMethod,
    });
    showToast("Order placed successfully!");
    navigate("/order-confirmation", { state: { order } });
  };

  if (!bag.length) {
    return (
      <main>
        <section className="py-5">
          <div className="container">
            <div className="card surface-card text-center p-4 p-md-5">
              <p className="eyebrow">CHECKOUT</p>
              <h1 className="section-heading mb-2">Your bag is empty</h1>
              <p className="text-secondary mb-4">
                Add at least one gadget before proceeding to checkout.
              </p>
              <div>
                <Link className="btn btn-dark" to="/shop">
                  Browse the store
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="band-hero" aria-labelledby="checkout-heading">
        <div className="container">
          <p className="eyebrow">CHECKOUT</p>
          <h1 id="checkout-heading" className="mb-2">
            Shipping &amp; payment
          </h1>
          <p className="section-subcopy mb-0">
            Prototype checkout — no real payment is processed.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-7">
              <div className="card surface-card p-4 p-md-5">
                <h2 className="section-heading mb-3">Delivery details</h2>
                <form
                  noValidate
                  className={shaking ? "is-shaking" : ""}
                  onAnimationEnd={() => setShaking(false)}
                  onSubmit={handleSubmit}
                >
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="chk-name">
                        Full name
                      </label>
                      <input
                        id="chk-name"
                        className={`form-control${getValidationClass("fullName")}`}
                        type="text"
                        placeholder="Your name"
                        value={form.fullName}
                        onChange={handleChange("fullName")}
                      />
                      <div className="invalid-feedback">{errors.fullName}</div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="chk-email">
                        Email
                      </label>
                      <input
                        id="chk-email"
                        className={`form-control${getValidationClass("email")}`}
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange("email")}
                      />
                      <div className="invalid-feedback">{errors.email}</div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="chk-mobile">
                        Mobile number
                      </label>
                      <div className="input-group has-validation">
                        <span className="input-group-text">+91</span>
                        <input
                          id="chk-mobile"
                          className={`form-control${getValidationClass("mobile")}`}
                          type="tel"
                          placeholder="9876543210"
                          value={form.mobile}
                          onChange={handleChange("mobile")}
                        />
                        <div className="invalid-feedback">{errors.mobile}</div>
                      </div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="chk-address">
                        Street address
                      </label>
                      <input
                        id="chk-address"
                        className={`form-control${getValidationClass("address")}`}
                        type="text"
                        placeholder="House / Flat no., Street, Area"
                        value={form.address}
                        onChange={handleChange("address")}
                      />
                      <div className="invalid-feedback">{errors.address}</div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="chk-city">
                        City
                      </label>
                      <input
                        id="chk-city"
                        className={`form-control${getValidationClass("city")}`}
                        type="text"
                        placeholder="Bengaluru"
                        value={form.city}
                        onChange={handleChange("city")}
                      />
                      <div className="invalid-feedback">{errors.city}</div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="chk-pin">
                        PIN code
                      </label>
                      <input
                        id="chk-pin"
                        className={`form-control${getValidationClass("pinCode")}`}
                        type="text"
                        placeholder="560001"
                        value={form.pinCode}
                        onChange={handleChange("pinCode")}
                      />
                      <div className="invalid-feedback">{errors.pinCode}</div>
                    </div>

                    <div className="col-12 mt-4">
                      <h3 className="h6 fw-bold mb-2">Payment method</h3>
                      <div className="d-flex flex-wrap gap-2">
                        {["UPI", "Card", "Cash on Delivery"].map((method) => (
                          <button
                            key={method}
                            type="button"
                            className={`filter-pill${paymentMethod === method ? " is-active" : ""}`}
                            onClick={() => setPaymentMethod(method)}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="col-12 mt-4">
                      <button className="btn btn-dark w-100" type="submit">
                        Place order — &#8377;{total}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <aside className="card surface-card p-4" aria-labelledby="chk-summary-heading">
                <h2 id="chk-summary-heading" className="section-heading mb-3">
                  Order summary
                </h2>
                <div className="d-flex flex-column gap-2 pb-3 mb-3 border-bottom">
                  {bag.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between align-items-center small"
                    >
                      <span>
                        {item.name} &times; {item.qty}
                      </span>
                      <span className="fw-semibold">&#8377;{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>
                <dl className="summary-list mb-0">
                  <div className="d-flex justify-content-between mb-2">
                    <dt className="text-secondary fw-normal">Subtotal</dt>
                    <dd className="fw-semibold mb-0">&#8377;{subtotal}</dd>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <dt className="text-secondary fw-normal">Delivery</dt>
                    <dd className="fw-semibold mb-0">
                      {delivery === 0 ? "Free" : `₹${delivery}`}
                    </dd>
                  </div>
                  <div className="d-flex justify-content-between pt-3 border-top fw-bold fs-5">
                    <dt>Total</dt>
                    <dd className="mb-0">&#8377;{total}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Checkout;
