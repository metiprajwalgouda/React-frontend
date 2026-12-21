import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PRODUCTS } from "../../data/products";
import { useBag } from "../../Context/BagContext";

function ProductDetail() {
  const { id } = useParams();
  const { addItemToBag, toggleWishlist, isInWishlist } = useBag();
  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    setQty(1);
    document.title = product ? `PopTech — ${product.name}` : "PopTech — Product not found";
  }, [id, product]);

  if (!product) {
    return (
      <main>
        <section className="py-5">
          <div className="container">
            <div className="card surface-card text-center p-4 p-md-5">
              <p className="eyebrow">PRODUCT NOT FOUND</p>
              <h1 className="section-heading mb-2">We couldn&apos;t find that gadget</h1>
              <p className="text-secondary mb-4">
                It may have been moved or is no longer listed.
              </p>
              <div>
                <Link className="btn btn-dark" to="/shop">
                  Browse all products
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const saved = isInWishlist(product.id);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);
  const specList = product.specs
    .split(",")
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter(Boolean);

  return (
    <main>
      <section className="py-4 py-md-5" aria-labelledby="product-detail-title">
        <div className="container">
          <nav className="small text-secondary mb-3" aria-label="Breadcrumb">
            <Link className="text-link" to="/">
              Home
            </Link>{" "}
            /{" "}
            <Link className="text-link" to="/shop">
              Shop
            </Link>{" "}
            / <span>{product.name}</span>
          </nav>

          <div className="card surface-card overflow-hidden p-0">
            <div className="row g-0 align-items-stretch">
              <div
                className="col-12 col-lg-6 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: "var(--bg-beige)" }}
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-100 h-100 object-fit-cover"
                  style={{ maxHeight: "520px" }}
                />
              </div>

              <div className="col-12 col-lg-6 p-4 p-md-5 d-flex flex-column">
                <p className="eyebrow">{product.category}</p>
                <h1 id="product-detail-title" className="section-heading mb-2">
                  {product.name}
                </h1>
                <p className="section-subcopy mb-3">{product.desc}</p>
                <p className="fs-3 fw-bold mb-4">&#8377;{product.price}</p>

                <div className="mb-4">
                  <h2 className="h6 fw-bold mb-2">Key highlights</h2>
                  <ul className="text-secondary small ps-3 mb-0 d-flex flex-column gap-1">
                    {specList.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 mt-auto">
                  <div className="qty-stepper" aria-label="Quantity selector">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    >
                      -
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((prev) => prev + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-dark flex-grow-1"
                    onClick={() => addItemToBag(product, qty)}
                  >
                    Add to bag — &#8377;{product.price * qty}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => toggleWishlist(product)}
                  >
                    {saved ? "Saved ♥" : "Save ♡"}
                  </button>
                </div>

                <div className="small text-secondary mt-4 pt-3 border-top d-flex flex-wrap gap-3">
                  <span>Free delivery on orders ₹999+</span>
                  <span>•</span>
                  <Link className="text-link" to="/returns">
                    Returns &amp; warranty
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-5">
              <p className="eyebrow">MORE IN {product.category.toUpperCase()}</p>
              <h2 className="section-heading mb-4">You might also like</h2>
              <div className="row g-3 g-md-4">
                {related.map((item) => (
                  <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
                    <article className="card product-card">
                      <Link className="product-media-btn" to={`/product/${item.id}`}>
                        <img src={item.image} alt={item.alt} width="400" height="400" />
                      </Link>
                      <div className="card-body d-flex flex-column">
                        <span className="product-category-tag">{item.category}</span>
                        <h3 className="h6 fw-bold mt-1 mb-1">
                          <Link to={`/product/${item.id}`}>{item.name}</Link>
                        </h3>
                        <p className="small text-secondary mb-3">{item.desc}</p>
                        <div className="d-flex align-items-center justify-content-between mt-auto gap-2">
                          <p className="product-price mb-0">&#8377;{item.price}</p>
                          <button
                            className="btn btn-dark btn-sm"
                            type="button"
                            onClick={() => addItemToBag(item)}
                          >
                            Add to bag
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;
