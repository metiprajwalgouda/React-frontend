import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../../Context/BagContext";

const PROFILE_KEY = "poptech_profile";

function Profile() {
  const { orders, wishlist, totalCount, showToast } = useBag();
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved
        ? JSON.parse(saved)
        : {
            name: "Prajwal Meti",
            email: "prajwal@poptech.in",
            mobile: "9876543210",
            city: "Bengaluru",
          };
    } catch {
      return {
        name: "Prajwal Meti",
        email: "prajwal@poptech.in",
        mobile: "9876543210",
        city: "Bengaluru",
      };
    }
  });

  useEffect(() => {
    document.title = "PopTech — My Account";
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage error
    }
    showToast("Profile details updated!");
  };

  return (
    <main>
      <section className="band-hero" aria-labelledby="profile-heading">
        <div className="container">
          <p className="eyebrow">POPTECH ACCOUNT</p>
          <h1 id="profile-heading" className="mb-2">
            My profile
          </h1>
          <p className="section-subcopy mb-0">
            Manage your prototype details, orders, and saved gadgets.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-7">
              <div className="card surface-card p-4 p-md-5">
                <h2 className="section-heading mb-3">Personal details</h2>
                <form onSubmit={handleSave}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="prof-name">
                        Full name
                      </label>
                      <input
                        id="prof-name"
                        className="form-control"
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="prof-email">
                        Email
                      </label>
                      <input
                        id="prof-email"
                        className="form-control"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="prof-mobile">
                        Mobile (+91)
                      </label>
                      <input
                        id="prof-mobile"
                        className="form-control"
                        type="tel"
                        maxLength={10}
                        value={profile.mobile}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                          })
                        }
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold small" htmlFor="prof-city">
                        City
                      </label>
                      <input
                        id="prof-city"
                        className="form-control"
                        type="text"
                        value={profile.city}
                        onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                      />
                    </div>
                    <div className="col-12 mt-3">
                      <button className="btn btn-dark" type="submit">
                        Save changes
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="card sage-card p-4">
                <p className="eyebrow">QUICK SUMMARY</p>
                <h2 className="h4 fw-bold mb-3">Your activity</h2>
                <ul className="list-unstyled m-0 d-flex flex-column gap-3">
                  <li className="d-flex justify-content-between align-items-center pb-2 border-bottom">
                    <span>Orders placed</span>
                    <Link className="text-link" to="/orders">
                      {orders.length} view
                    </Link>
                  </li>
                  <li className="d-flex justify-content-between align-items-center pb-2 border-bottom">
                    <span>Wishlist items</span>
                    <Link className="text-link" to="/wishlist">
                      {wishlist.length} saved
                    </Link>
                  </li>
                  <li className="d-flex justify-content-between align-items-center">
                    <span>Items in bag</span>
                    <Link className="text-link" to="/cart">
                      {totalCount} in bag
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Profile;
