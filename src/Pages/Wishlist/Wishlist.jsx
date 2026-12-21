import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

function Wishlist() {
  const { wishlist, addItemToBag, toggleWishlist } = useBag();

  useEffect(() => {
    document.title = "PopTech — Wishlist";
  }, []);

  return (
    <main>
      <section className="band-hero" aria-labelledby="wishlist-heading">
        <div className="container">
          <p className="eyebrow">SAVED ITEMS</p>
          <h1 id="wishlist-heading" className="mb-2">
            Your wishlist
          </h1>
          <p className="section-subcopy mb-0">
            Keep track of the everyday tech you want to pick up later.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          {wishlist.length > 0 ? (
            <div className="row g-3 g-md-4">
              {wishlist.map((product) => (
                <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                  <article className="card product-card">
                    <Link className="product-media-btn" to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.alt || product.name} width="400" height="400" />
                    </Link>
                    <div className="card-body d-flex flex-column">
                      <span className="product-category-tag">{product.category}</span>
                      <h2 className="h6 fw-bold mt-1 mb-1">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                      </h2>
                      <p className="small text-secondary mb-3">{product.desc}</p>
                      <div className="d-flex align-items-center justify-content-between mt-auto gap-2">
                        <p className="product-price mb-0">&#8377;{product.price}</p>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => toggleWishlist(product)}
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            className="btn btn-dark btn-sm"
                            onClick={() => addItemToBag(product)}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <div className="card surface-card text-center p-4 p-md-5">
              <div className="check-badge mx-auto mb-3" aria-hidden="true">
                ♡
              </div>
              <h2 className="section-heading mb-2">Your wishlist is empty</h2>
              <p className="text-secondary mx-auto mb-4" style={{ maxWidth: "40ch" }}>
                Tap the heart icon on any gadget in the shop to save it here.
              </p>
              <div>
                <Link className="btn btn-dark" to="/shop">
                  Browse products
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Wishlist;
