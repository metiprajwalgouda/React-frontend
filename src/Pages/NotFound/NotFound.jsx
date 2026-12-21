import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  useEffect(() => {
    document.title = "PopTech — Page not found";
  }, []);

  return (
    <main>
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="card surface-card text-center p-4 p-md-5">
                <div className="check-badge mx-auto mb-3" aria-hidden="true">
                  404
                </div>
                <p className="eyebrow">PAGE NOT FOUND</p>
                <h1 className="section-heading mb-2">Nothing to see here</h1>
                <p className="text-secondary mb-4">
                  The page you&apos;re looking for doesn&apos;t exist or may have moved.
                </p>
                <div className="d-flex flex-wrap justify-content-center gap-2">
                  <Link className="btn btn-dark" to="/">
                    Back to Home
                  </Link>
                  <Link className="btn btn-outline" to="/shop">
                    Browse Shop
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

export default NotFound;
