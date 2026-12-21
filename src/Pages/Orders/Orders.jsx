import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

const TRACK_STEPS = ["Confirmed", "Packed", "Shipped", "Delivered"];

function Orders() {
  const { orders } = useBag();

  useEffect(() => {
    document.title = "PopTech — Orders & Tracking";
  }, []);

  return (
    <main>
      <section className="band-hero" aria-labelledby="orders-heading">
        <div className="container">
          <p className="eyebrow">ORDER TRACKING</p>
          <h1 id="orders-heading" className="mb-2">
            Your orders
          </h1>
          <p className="section-subcopy mb-0">
            Track your recent PopTech purchases and delivery status.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          {orders.length > 0 ? (
            <div className="d-flex flex-column gap-4">
              {orders.map((order) => {
                const activeStep = Math.max(0, TRACK_STEPS.indexOf(order.status || "Confirmed"));
                return (
                  <article className="card surface-card p-4" key={order.id}>
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 mb-3 border-bottom">
                      <div>
                        <p className="eyebrow mb-1">ORDER {order.id}</p>
                        <p className="small text-secondary mb-0">
                          Placed on {order.date} • {order.paymentMethod}
                        </p>
                      </div>
                      <span className="filter-pill is-active">{order.status || "Confirmed"}</span>
                    </div>

                    <div className="row g-2 mb-4">
                      {TRACK_STEPS.map((step, idx) => (
                        <div className="col-6 col-sm-3" key={step}>
                          <div
                            className={`p-2 rounded text-center small fw-semibold ${
                              idx <= activeStep ? "bg-dark text-white" : "bg-light text-secondary"
                            }`}
                          >
                            {step}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="d-flex flex-column gap-2 mb-3">
                      {order.items.map((item) => (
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

                    <div className="d-flex justify-content-between align-items-center pt-3 border-top fw-bold">
                      <span>Total</span>
                      <span>&#8377;{order.total}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="card surface-card text-center p-4 p-md-5">
              <div className="check-badge mx-auto mb-3" aria-hidden="true">
                0
              </div>
              <h2 className="section-heading mb-2">No orders yet</h2>
              <p className="text-secondary mx-auto mb-4" style={{ maxWidth: "42ch" }}>
                Once you place an order through Checkout, your order tracking details will appear here.
              </p>
              <div>
                <Link className="btn btn-dark" to="/shop">
                  Explore the lineup
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Orders;
