import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

function OrderConfirmation() {
  const { state } = useLocation();
  const { orders } = useBag();
  const order = state?.order || orders[0];

  useEffect(() => {
    document.title = "PopTech — Order confirmed";
  }, []);

  if (!order) {
    return (
      <main>
        <section className="py-5">
          <div className="container">
            <div className="card surface-card text-center p-4 p-md-5">
              <h1 className="section-heading mb-2">No recent order found</h1>
              <p className="text-secondary mb-4">
                Start shopping to place a prototype order.
              </p>
              <div>
                <Link className="btn btn-dark" to="/shop">
                  Browse products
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
      <section className="py-4 py-md-5" aria-labelledby="order-confirm-heading">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card surface-card p-4 p-md-5">
                <div className="check-badge mb-3" aria-hidden="true">
                  &#10003;
                </div>
                <p className="eyebrow">ORDER CONFIRMED</p>
                <h1 id="order-confirm-heading" className="section-heading mb-2">
                  Thank you for your order!
                </h1>
                <p className="section-subcopy mb-4">
                  Order <strong>{order.id}</strong> placed on {order.date} via{" "}
                  <strong>{order.paymentMethod}</strong>.
                </p>

                <div className="card sage-card p-3 p-md-4 mb-4">
                  <p className="eyebrow mb-1">DELIVERING TO</p>
                  <p className="fw-bold mb-1">{order.shipping.fullName}</p>
                  <p className="small text-secondary mb-0">
                    {order.shipping.address}, {order.shipping.city} — {order.shipping.pinCode} • +91{" "}
                    {order.shipping.mobile}
                  </p>
                </div>

                <div className="mb-4">
                  <h2 className="h6 fw-bold mb-2">Items</h2>
                  <div className="d-flex flex-column gap-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex justify-content-between align-items-center small pb-2 border-bottom"
                      >
                        <span>
                          {item.name} &times; {item.qty}
                        </span>
                        <span className="fw-semibold">&#8377;{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between fw-bold fs-5 pt-3">
                    <span>Total paid</span>
                    <span>&#8377;{order.total}</span>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <Link className="btn btn-dark" to="/orders">
                    Track order
                  </Link>
                  <Link className="btn btn-outline" to="/shop">
                    Continue shopping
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

export default OrderConfirmation;
