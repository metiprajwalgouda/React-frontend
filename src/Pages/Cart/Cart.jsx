import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

function Cart() {
  const { bag, updateQty, removeItem, clearBag, showToast } = useBag();
  const [removingIds, setRemovingIds] = useState([]);
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    document.title = "PopTech — Your bag";
  }, []);

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 79;
  const total = bag.length ? subtotal + delivery : 0;

  const handleRemoveWithAnimation = (id) => {
    setRemovingIds((prev) => [...prev, id]);
    setTimeout(() => {
      removeItem(id);
      setRemovingIds((prev) => prev.filter((x) => x !== id));
    }, 240);
  };

  const handleCheckout = () => {
    if (!bag.length || placingOrder) return;
    setPlacingOrder(true);
    setTimeout(() => {
      clearBag();
      setPlacingOrder(false);
      showToast("Prototype order placed! Thank you for shopping with PopTech.");
    }, 650);
  };

  return (
    <main>
      {/* Header Band */}
      <section className="band-hero" aria-labelledby="cart-heading">
        <div className="container">
          <p className="eyebrow">SHOPPING BAG</p>
          <h1 id="cart-heading" className="mb-2">
            Your bag
          </h1>
          <p className="section-subcopy mb-0">Review your picks before you check out.</p>
        </div>
      </section>

      {/* 2-Column Body: Bag Contents + Summary */}
      <section className="py-4 py-md-5" aria-label="Bag contents and summary">
        <div className="container">
          <div className="row g-4 align-items-start cart-grid">
            <div className="col-12 col-lg-7">
              {bag.length > 0 ? (
                <div className="cart-items-list d-flex flex-column gap-3">
                  {bag.map((item) => (
                    <article
                      key={item.id}
                      className={`cart-item-card${
                        removingIds.includes(item.id) ? " is-removing" : ""
                      }`}
                    >
                      <img src={item.image} alt={item.name} width="84" height="84" />
                      <div>
                        <h3 className="h6 fw-bold mb-1">{item.name}</h3>
                        <p className="small text-secondary mb-1">{item.desc}</p>
                        <p className="product-price mb-0">&#8377;{item.price}</p>
                      </div>
                      <div className="d-flex flex-column align-items-end gap-2">
                        <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => {
                              if (item.qty > 1) {
                                updateQty(item.id, -1);
                              } else {
                                handleRemoveWithAnimation(item.id);
                              }
                            }}
                          >
                            -
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQty(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => handleRemoveWithAnimation(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="card surface-card empty-bag-card text-center p-4 p-md-5">
                  <div className="check-badge mx-auto mb-3" aria-hidden="true">
                    0
                  </div>
                  <h2 className="section-heading mb-2">Your bag is empty</h2>
                  <p className="text-secondary mx-auto mb-4" style={{ maxWidth: "40ch" }}>
                    Find something useful for your everyday routine. Your chosen items will appear here.
                  </p>
                  <div className="mx-auto w-100 mb-3" style={{ maxWidth: "280px" }}>
                    <Link className="btn btn-dark w-100" to="/">
                      Continue shopping
                    </Link>
                  </div>
                  <p className="small mb-0">
                    Already have an account?{" "}
                    <Link className="text-link" to="/login">
                      Sign in
                    </Link>
                  </p>
                </div>
              )}
            </div>

            <div className="col-12 col-lg-5">
              <aside className="card surface-card p-4" aria-labelledby="summary-heading">
                <h2 id="summary-heading" className="section-heading mb-3">
                  Summary
                </h2>

                <dl className="summary-list mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <dt className="text-secondary fw-normal">Subtotal</dt>
                    <dd className="fw-semibold mb-0">&#8377;{subtotal}</dd>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <dt className="text-secondary fw-normal">Delivery</dt>
                    <dd className="fw-semibold mb-0">
                      {!bag.length
                        ? "Calculated at checkout"
                        : delivery === 0
                        ? "Free"
                        : `₹${delivery}`}
                    </dd>
                  </div>
                  <div className="d-flex justify-content-between pt-3 border-top fw-bold fs-5">
                    <dt>Total</dt>
                    <dd className="mb-0">&#8377;{total}</dd>
                  </div>
                </dl>

                <button
                  id="checkout-btn"
                  className={`btn btn-dark w-100${placingOrder ? " is-loading" : ""}`}
                  type="button"
                  disabled={!bag.length || placingOrder}
                  onClick={handleCheckout}
                >
                  {placingOrder ? "Placing order..." : "Checkout"}
                </button>
                <p className="summary-note text-center small text-secondary mt-2 mb-0">
                  {!bag.length
                    ? "Add an item to enable checkout."
                    : delivery === 0
                    ? "Free delivery unlocked on orders ₹999+."
                    : `Add ₹${999 - subtotal} more for free delivery.`}
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Help Section */}
      <section className="pb-4" aria-labelledby="cart-help-heading">
        <div className="container">
          <h2 id="cart-help-heading" className="h5 fw-bold mb-2">
            Need a hand?
          </h2>
          <ul className="list-unstyled d-flex flex-wrap gap-3 m-0">
            <li>
              <Link className="text-link" to="/faqs">
                FAQs
              </Link>
            </li>
            <li>
              <Link className="text-link" to="/contact">
                Contact support
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Cart;
