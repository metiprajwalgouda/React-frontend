import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import heroHeadphonesImg from "../../Assets/Images/home/hero-headphones.jpg";
import { CATEGORIES, PRODUCTS } from "../../data/products";
import { useBag } from "../../Context/BagContext";
import { useScrollReveal } from "../../Components/useScrollReveal";

function Home() {
  useScrollReveal();
  const { addItemToBag } = useBag();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    document.title = "PopTech — Home";
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && quickViewProduct) {
        setQuickViewProduct(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct]);

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <main>
      {/* Section 1: Hero Banner */}
      <section className="py-4 py-md-5" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero-card">
            <div className="row g-0 align-items-center">
              <div className="col-12 col-lg-6">
                <div className="hero-copy d-flex flex-column align-items-start gap-3">
                  <p className="eyebrow eyebrow--light mb-0">THE EVERYDAY TECH EDIT</p>
                  <h1 id="hero-heading" className="mb-0">
                    Better tech. Better days.
                  </h1>
                  <p className="hero-body mb-0">
                    Well-designed gadgets for work, unwinding, and everything in between.
                  </p>
                  <a className="btn btn-beige mt-1" href="#featured-products">
                    Explore the lineup -&gt;
                  </a>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="hero-media">
                  <img
                    src={heroHeadphonesImg}
                    alt="Matte dark-green over-ear wireless headphones resting on a mossy rock against dark green foliage"
                    width="800"
                    height="520"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Browse by Category */}
      <section className="py-4 reveal" aria-labelledby="category-heading">
        <div className="container">
          <h2 id="category-heading" className="eyebrow mb-3">
            BROWSE BY CATEGORY
          </h2>
          <div className="row g-3">
            {CATEGORIES.filter((c) => c !== "All").map((cat) => (
              <div className="col-6 col-lg-3" key={cat}>
                <a
                  className="category-card"
                  href="#featured-products"
                  onClick={() => handleCategorySelect(cat)}
                >
                  <span>{cat}</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Products */}
      <section
        id="featured-products"
        className="py-4 py-md-5 reveal"
        aria-labelledby="picks-heading"
      >
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
            <div>
              <p className="eyebrow">THE POPTECH PICKS</p>
              <h2 id="picks-heading" className="section-heading mb-1">
                Everyday essentials
              </h2>
              <p className="section-subcopy mb-0">
                Eight useful upgrades for the things you do most.
              </p>
            </div>

            <div
              className="d-flex flex-wrap gap-2"
              role="group"
              aria-label="Filter products by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-pill${selectedCategory === cat ? " is-active" : ""}`}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-3 g-md-4">
            {filteredProducts.map((product) => (
              <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                <article className="card product-card">
                  <button
                    className="product-media-btn"
                    type="button"
                    aria-label={`Quick view ${product.name}`}
                    onClick={() => setQuickViewProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      width="400"
                      height="400"
                    />
                  </button>
                  <div className="card-body d-flex flex-column">
                    <span className="product-category-tag">{product.category}</span>
                    <h3 className="h6 fw-bold mt-1 mb-1">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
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
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: About CTA Banner */}
      <section className="py-4 reveal" aria-labelledby="about-cta-heading">
        <div className="container">
          <div className="cta-banner d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
              <p className="eyebrow">LESS CLUTTER. MORE USE.</p>
              <h2 id="about-cta-heading" className="mb-0">
                Get to know PopTech
              </h2>
            </div>
            <div>
              <Link className="btn btn-dark" to="/about">
                About PopTech -&gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-View Modal */}
      {quickViewProduct && (
        <div
          id="quick-view-modal"
          className="modal-backdrop-custom is-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <div className="modal-card">
            <button
              className="modal-close"
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewProduct(null)}
            >
              &times;
            </button>
            <div className="row g-0">
              <div className="col-12 col-sm-6" style={{ backgroundColor: "var(--bg-beige)" }}>
                <img
                  id="modal-product-image"
                  className="w-100 h-100 object-fit-cover"
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  width="400"
                  height="400"
                />
              </div>
              <div className="col-12 col-sm-6 p-4 d-flex flex-column">
                <p id="modal-product-category" className="eyebrow">
                  {quickViewProduct.category}
                </p>
                <h2 id="modal-product-title" className="section-heading mb-1">
                  {quickViewProduct.name}
                </h2>
                <p id="modal-product-desc" className="section-subcopy mb-2">
                  {quickViewProduct.desc}
                </p>
                <p id="modal-product-specs" className="small text-secondary mb-3">
                  {quickViewProduct.specs}
                </p>
                <p id="modal-product-price" className="fs-4 fw-bold mt-auto mb-3">
                  &#8377;{quickViewProduct.price}
                </p>
                <button
                  id="modal-add-btn"
                  className="btn btn-dark w-100 mb-2"
                  type="button"
                  onClick={() => {
                    addItemToBag(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                >
                  Add to bag
                </button>
                <Link
                  className="btn btn-outline w-100"
                  to={`/product/${quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                >
                  View full details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Home;
