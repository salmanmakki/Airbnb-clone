// client/src/components/ListingCard.jsx
import { Link } from "react-router-dom";
import "./ListingCard.css";
import { assets } from "../assets/assets";

// FIX IMAGE PATHS - robust normalizer
const resolveImageSrc = (img) => {
  const DEFAULT = "/assets/placeholder.jpg";
  if (!img) return DEFAULT;
  if (typeof img !== "string") return DEFAULT;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;

  // remove accidental prefixes
  img = img.replace(/^\/?public\//, "");
  img = img.replace(/^\/?src\//, "");

  // if the DB stores "img1.jpg" or "assets/img1.jpg"
  if (!img.startsWith("assets/") && !img.startsWith("/assets/")) {
    if (!img.includes("/")) return `/assets/${img}`;
  }

  return img.startsWith("/") ? img : `/${img}`;
};

const ListingCard = ({ listing, cityIndex = 0 }) => {
  if (!listing) return null;

  // Prefer images array (frontend expects this); support legacy single 'image'
  const first =
    Array.isArray(listing.images) && listing.images.length
      ? listing.images[0]
      : listing.image || null;

  const thumb = resolveImageSrc(first);

  return (
    <div className="listing-card">
      <div className="image-wrapper">
        <Link to={`/rooms/${listing._id}?cityIndex=${cityIndex}`}>
          <img
            src={thumb}
            alt={listing.title || "listing"}
            className="listing-img"
          />
        </Link>

        <div className="badge">Guest favourite</div>

        <div className="heart">
          <img src={assets.like} alt="" />
        </div>
      </div>

      <Link
        to={`/rooms/${listing._id}?cityIndex=${cityIndex}`}
        className="title-link"
      >
        <h3 className="title">
          {listing.title[cityIndex] || listing.title[0]}
        </h3>
      </Link>

      <div className="details-parent">
        <p className="details">
        ₹{Number(listing.price || 0).toLocaleString()} for {listing.nights || 1}{" "}
        nights
      </p>

      <p className="rating">★ {listing.rating ?? "—"}</p>
      </div>
    </div>
  );
};

export default ListingCard;
