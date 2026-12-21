import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, PRODUCTS } from "../../data/products";
import { useBag } from "../../Context/BagContext";

function Shop() {
  const { addItemToBag, toggleWishlist, isInWishlist } = useBag();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    document.title = "PopTech — Shop";
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const textMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main>
      <section className="band-hero" aria-labelledby="shop-heading">
        <div className="container">
          <p className="eyebrow">ALL PRODUCTS</p>
          <h1 id="shop-heading" className="mb-2">
            The PopTech lineup
          </h1>
          <p className="section-subcopy mb-0" style={{ maxWidth: "56ch" }}>
            Thoughtful everyday tech for your desk, commute, and downtime.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5" aria-label="Product catalog">
        <div className="container">
          <div className="card surface-card p-3 p-md-4 mb-4">
            <div className="row g-3 align-items-center">
              <div className="col-12 col-md-5">
                <label className="visually-hidden" htmlFor="shop-search">
                  Search products
                </label>
                <input
                  id="shop-search"
                  className="form-control"
                  type="search"
                  placeholder="Search headphones, chargers, sleeves..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="col-12 col-md-4">
                <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-pill${selectedCategory === cat ? " is-active" : ""}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-12 col-md-3">
                <label className="visually-hidden" htmlFor="shop-sort">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="row g-3 g-md-4">
              {filteredProducts.map((product) => {
                const saved = isInWishlist(product.id);
                return (
                  <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                    <article className="card product-card">
                      <div className="position-relative">
                        <Link
                          className="product-media-btn"
                          to={`/product/${product.id}`}
                          aria-label={`View ${product.name}`}
                        >
                          <img
                            src={product.image}
                            alt={product.alt}
                            width="400"
                            height="400"
                          />
                        </Link>
                        <button
                          type="button"
                          className={`wishlist-heart-btn${saved ? " is-saved" : ""}`}
                          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                          onClick={() => toggleWishlist(product)}
                        >
                          {saved ? "♥" : "♡"}
                        </button>
                      </div>
                      <div className="card-body d-flex flex-column">
                        <span className="product-category-tag">{product.category}</span>
                        <h2 className="h6 fw-bold mt-1 mb-1">
                          <Link to={`/product/${product.id}`}>{product.name}</Link>
                        </h2>
                        <p className="small text-secondary mb-3">{product.desc}</p>
                        <div className="d-flex align-items-center justify-content-between mt-auto gap-2">
                          <p className="product-price mb-0">&#8377;{product.price}</p>
                          <button
                            className="btn btn-dark btn-sm add-to-bag-btn"
                            type="button"
                            onClick={() => addItemToBag(product)}
                          >
                            Add to bag
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card surface-card text-center p-4 p-md-5">
              <h2 className="section-heading mb-2">No matching gadgets</h2>
              <p className="text-secondary mb-3">
                Try clearing your search or switching back to all categories.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSortBy("featured");
                  }}
                >
                  Reset filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Shop;
