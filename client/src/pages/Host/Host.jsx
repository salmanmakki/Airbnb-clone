import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Host.css";

const initialState = {
  title: "",
  heading: "",
  description: "",
  price: "",
  location: "",
  city: "",
  guests: "",
  bedrooms: "",
  beds: "",
  bathrooms: "",
  amenities: "",
  hostName: "",
  hostSince: "",
};

const Host = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Listings for the current logged-in host
  const [listings, setListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [listError, setListError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    // Append to any already-selected images so user can pick more than once
    setImages((prev) => [...prev, ...files]);
  };

  // redirect to login if not logged in
  useEffect(() => {
    const stored = localStorage.getItem("airbnb_user");
    if (!stored) {
      navigate("/login?redirect=/host");
    }
  }, [navigate]);

  // Load existing listings for management section
  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoadingListings(true);
        const res = await axios.get("/api/listings");

        const stored = localStorage.getItem("airbnb_user");
        const current = stored ? JSON.parse(stored) : {};
        const email = current.email;

        const all = res.data || [];
        const mine = email ? all.filter((l) => l.ownerEmail === email) : [];
        setListings(mine);
      } catch (err) {
        console.error("Error loading listings for host page", err);
        setListError("Could not load your hosted places.");
      } finally {
        setLoadingListings(false);
      }
    };

    fetchListings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      // ensure user is logged in before allowing create
      const storedUser = localStorage.getItem("airbnb_user");
      const currentUser = storedUser ? JSON.parse(storedUser) : null;
      if (!currentUser || !currentUser.email) {
        alert("Please log in to host a place.");
        navigate("/login?redirect=/host");
        setLoading(false);
        return;
      }

      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // attach owner email so only this user controls the listing
      formData.append("ownerEmail", currentUser.email);

      // amenities: split by comma
      if (form.amenities) {
        form.amenities
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean)
          .forEach((a) => formData.append("amenities", a));
      }

      images.forEach((file) => {
        formData.append("images", file);
      });

      const res = await axios.post("/api/listings", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data?.success || res.status === 201) {
        setMessage("Your place is live! It will now appear on the home and room pages.");
        setForm(initialState);
        setImages([]);
        // Optimistically add new listing to managed list if API returned it
        if (res.data?.listing) {
          setListings((prev) => [res.data.listing, ...prev]);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      const apiMsg = err.response?.data?.message || err.response?.data?.error;
      setError(apiMsg || "Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteListing = async (id) => {
    const ok = window.confirm("Remove this place from hosting?");
    if (!ok) return;

    try {
      const stored = localStorage.getItem("airbnb_user");
      const current = stored ? JSON.parse(stored) : null;
      if (!current || !current.email) {
        alert("Please log in to manage your listings.");
        navigate("/login?redirect=/host");
        return;
      }

      await axios.delete(`/api/listings/${id}` , {
        data: { requesterEmail: current.email }
      });
      setListings((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      console.error("Error deleting listing", err);
      alert("Failed to delete listing. Please try again.");
    }
  };

  return (
    <main className="host-page">
      <section className="host-hero">
        <h1>Airbnb it. You could earn money hosting.</h1>
        <p>Share your extra room, entire place, or anything in between.</p>
      </section>

      <section className="host-form-section">
        <form className="host-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Cozy studio in the city center"
              required
            />
          </div>

          <div className="form-group">
            <label>Heading</label>
            <input
              type="text"
              name="heading"
              value={form.heading}
              onChange={handleChange}
              placeholder="Describe you place heading."
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Price per night (₹)</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Neighbourhood, landmark, etc."
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <select name="city" value={form.city} onChange={handleChange} required>
                <option value="">Select city</option>
                <option value="Varanasi">Varanasi</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
                <option value="Noida">Noida</option>
              </select>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Guests</label>
              <input
                type="number"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={form.bedrooms}
                onChange={handleChange}
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Beds</label>
              <input
                type="number"
                name="beds"
                value={form.beds}
                onChange={handleChange}
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                value={form.bathrooms}
                onChange={handleChange}
                step="0.5"
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe what makes your place special."
            />
          </div>

          <div className="form-group">
            <label>Amenities (comma separated)</label>
            <input
              type="text"
              name="amenities"
              value={form.amenities}
              onChange={handleChange}
              placeholder="Wi‑Fi, AC, Kitchen, Parking"
            />
          </div>

          <div className="form-group">
            <label>Your name (host)</label>
            <input
              type="text"
              name="hostName"
              value={form.hostName}
              onChange={handleChange}
              placeholder="Your name"
            />
          </div>
          <div className="form-group">
            <label>Host Year</label>
            <input
              type="text"
              name="hostSince"
              value={form.hostSince}
              onChange={handleChange}
              placeholder="Host Since"
            />
          </div>

          <div className="form-group">
            <label>Photos</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImagesChange}
            />
            <small>Select one or more images. You can open the picker again to add more.</small>

            {images.length > 0 && (
              <div className="host-image-preview">
                {images.map((file, idx) => (
                  <div key={idx} className="host-image-chip">
                    <span>{file.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && <p className="host-error">{error}</p>}
          {message && <p className="host-success">{message}</p>}

          <button className="host-submit" type="submit" disabled={loading}>
            {loading ? "Publishing your place..." : "Publish listing"}
          </button>
        </form>
      </section>

      {/* Simple host management section to remove hosted properties */}
      <section className="host-managed">
        <h2>Your hosted places</h2>
        {loadingListings && <p>Loading your listings…</p>}
        {listError && <p className="host-error">{listError}</p>}
        {!loadingListings && !listError && listings.length === 0 && (
          <p>You haven't hosted any places yet.</p>
        )}
        {!loadingListings && listings.length > 0 && (
          <ul className="host-list">
            {listings.map((listing) => (
              <li key={listing._id} className="host-list-item">
                <div className="host-list-main">
                  <div className="host-list-title">
                    {listing.title?.[0] || listing.title || "Untitled place"}
                  </div>
                  <div className="host-list-meta">
                    {listing.location && <span>{listing.location}</span>}
                    {listing.price && (
                      <span>₹{Number(listing.price).toLocaleString()}</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="host-remove-btn"
                  onClick={() => handleDeleteListing(listing._id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default Host;
