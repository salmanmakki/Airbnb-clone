import { useEffect, useState } from "react";
import {
  useParams,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";
import axios from "axios";
import { assets } from "../../assets/assets";
import Calendar from "../../components/calendar/Calendar";
import "./Room.css";
import FootNav from "../../components/footNav/FootNav";

const DEFAULT_PLACEHOLDER = "/assets/placeholder.jpg";

// robust resolver (same logic as ListingCard)
const resolveImageSrc = (img) => {
  if (!img) return DEFAULT_PLACEHOLDER;
  if (typeof img !== "string") return DEFAULT_PLACEHOLDER;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  img = img.replace(/^\/?public\//, "");
  img = img.replace(/^\/?src\//, "");
  if (!img.startsWith("assets/") && !img.startsWith("/assets/")) {
    if (!img.includes("/")) return `/assets/${img}`;
  }
  return img.startsWith("/") ? img : `/${img}`;
};

const Room = () => {
  const { id } = useParams();
  const location = useLocation();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const rawCityIndex = searchParams.get("cityIndex");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);

  // Calendar range state (lifted up so FootNav can read it)
  const [range, setRange] = useState({ startDate: null, endDate: null });

  // called by Calendar via onRangeChange({ startDate, endDate })
  const handleRangeChange = ({ startDate, endDate }) => {
    setRange({ startDate, endDate });
  };

  const handleReserve = () => {
    const { startDate, endDate } = range;
    if (!startDate || !endDate) {
      return alert("Please choose start and end dates first.");
    }
    // navigate to reserve with query params (change route if you prefer state)
    const qs = `?start=${startDate.toISOString().slice(0, 10)}&end=${endDate
      .toISOString()
      .slice(0, 10)}`;
    navigate(`/reserve${qs}`);
  };

  // safe integer fallback
  const cityIndex =
    Number.isFinite(+rawCityIndex) && !Number.isNaN(+rawCityIndex)
      ? Math.max(0, parseInt(rawCityIndex, 10))
      : 0;

  useEffect(() => {
    const fetchListing = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/listings/${id}`);
        setListing(res.data);
      } catch (e) {
        console.error("Could not load listing:", e);
        setErr("Could not load listing");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchListing();
  }, [id]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 750);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (loading)
    return (
      <div className="room-page">
        <p>Loading…</p>
      </div>
    );
  if (err)
    return (
      <div className="room-page">
        <p style={{ color: "red" }}>{err}</p>
      </div>
    );
  if (!listing)
    return (
      <div className="room-page">
        <p>Not found</p>
      </div>
    );

  const images =
    Array.isArray(listing.images) && listing.images.length > 0
      ? listing.images.map(resolveImageSrc)
      : listing.image
      ? [resolveImageSrc(listing.image)]
      : [DEFAULT_PLACEHOLDER];

  return (
    <>
      <div className="heading">
        <div className="heading-in">
          <div className="heading-left">
            <h1>
              {/* {(listing.heading && listing.heading[cityIndex]) ||
                listing.heading?.[0] ||
                "Listing"} */}
                {listing.heading || "Listing"}
            </h1>
          </div>
          <button className="action-btn">
            <div className="share-icon">
              <img src={assets.upload} alt="share" />
              <p>Share</p>
            </div>
          </button>
          <button className="action-btn">
            <div className="heart-icon">
              <img src={assets.like} alt="save" />
              <p>Save</p>
            </div>
          </button>
        </div>
      </div>
      <div className="photos">
        <div className="photos-in">
          {/* <div className="photo-left">
            <img
              src={images[0]}
              alt={`${listing.title} main`}
              className="main-photo"
            />
            <div className="room-top-button">
              <div className="room-top-button-left">
                <img src={assets.back} onClick={()=>navigate(-1)} alt="" />
              </div>
              <div className="room-top-button-right">
                <div className="top-right-upload">
                  <img src={assets.upload} alt="" />
                </div>
                <div className="top-right-like">
                  <img src={assets.like} alt="" />
                </div>
              </div>
            </div>
          </div> */}
          <div className="photo-left">
            {isMobile ? (
              <div className="mobile-scroll">
                {images.map((img, i) => (
                  <img key={i} src={img} alt={`room ${i}`} />
                ))}
              </div>
            ) : (
              <img
                src={images[0]}
                alt={`${listing.title} main`}
                className="main-photo"
              />
            )}

            <div className="room-top-button">
              <div className="room-top-button-left">
                <img src={assets.back} onClick={() => navigate(-1)} alt="" />
              </div>
              <div className="room-top-button-right">
                <div className="top-right-upload">
                  <img src={assets.upload} alt="" />
                </div>
                <div className="top-right-like">
                  <img src={assets.like} alt="" />
                </div>
              </div>
            </div>
          </div>

          <div className="photo-right">
            <div className="photo-right-first">
              <div className="left-top">
                <img
                  src={images[1] || DEFAULT_PLACEHOLDER}
                  alt={`${listing.title} 2`}
                />
              </div>
              <div className="left-bottom">
                <img
                  src={images[2] || DEFAULT_PLACEHOLDER}
                  alt={`${listing.title} 3`}
                />
              </div>
            </div>
            <div className="photo-right-second">
              <div className="right-top">
                <img
                  src={images[3] || DEFAULT_PLACEHOLDER}
                  alt={`${listing.title} 4`}
                />
              </div>
              <div className="right-bottom">
                <img
                  src={images[4] || DEFAULT_PLACEHOLDER}
                  alt={`${listing.title} 5`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="description">
        <div className="desc-in">
          <div className="desc-left">
            <div className="room-desc">
              <section>
                <h1>
                  {(listing.title && listing.title[cityIndex]) ||
                    listing.title?.[0] ||
                    "About this place"}
                </h1>
                <ol>
                  <li>{listing.guests}.guests </li>
                  <span>,</span>
                  <li>{listing.bedrooms}.bedrooms </li>
                  <span>,</span>
                  <li>{listing.beds}.beds </li>
                  <span>,</span>
                  <li>{listing.bathrooms}.bathrooms</li>
                </ol>
              </section>
            </div>

            <div className="policy-divider" />

            <div className="host-profile">
              <div className="host-profile-in">
                <div className="profile-image">
                  <img src={assets.profileImage} alt="host" />
                </div>
                <div className="host-profile-right">
                  <div className="name">
                    Hosted by {listing.hostName || "Host"}
                  </div>
                  <div className="time">
                    {listing.hostSince || "Joined recently"}
                  </div>
                </div>
              </div>
            </div>

            <div className="policy-divider" />

            <div className="description-main">
              <p>{listing.longDescription || listing.description}</p>
            </div>

            <div className="policy-divider" />

            <div className="calender">
              <Calendar onRangeChange={handleRangeChange} />
            </div>

            <div className="policy-divider" />
          </div>

          <div className="desc-right">
            <div className="desc-right-in">
              <div className="desc-up">
                <img src={assets.diamond} alt="rare" />
                <h3>Rare find! This place is usually booked</h3>
              </div>
              <div className="desc-down">
                {/* <div className="desc-down-content">
                  <div className="price-row">
                    <h2>₹{listing.price}</h2>
                    <p>night</p>
                  </div>

                  <div className="date-box">
                    <div className="checkin">
                      <p>CHECK-IN</p>
                      <h4>Select date</h4>
                    </div>
                    <div className="checkout">
                      <p>CHECKOUT</p>
                      <h4>Select date</h4>
                    </div>
                  </div>

                  <div className="guests-box">
                    <p>GUESTS</p>
                    <h4>1 guest</h4>
                  </div>

                  <button className="reserve-btn">Reserve</button>

                  <p className="no-charge">You won’t be charged yet</p>

                  <div className="booking-price">
                    <span>₹{listing.price} × 1 night</span>
                    <span>₹{listing.price}</span>
                  </div>

                  <div className="service-fee">
                    <span>Service fee</span>
                    <span>₹400</span>
                  </div>

                  <div className="total-row">
                    <h3>Total before taxes</h3>
                    <h3>₹{listing.price + 400}</h3>
                  </div>
                </div> */}
                <div className="desc-down-content" aria-label="booking-card">
                  <div>
                    <div className="price">₹{listing.price}</div>
                    <small className="subtext">
                      {range.startDate && range.endDate
                        ? `for ${
                            (range.endDate - range.startDate) /
                            (1000 * 60 * 60 * 24)
                          } nights`
                        : "Choose dates"}
                    </small>
                  </div>

                  <div
                    className="date-box"
                    role="group"
                    aria-label="dates-and-guests"
                  >
                    <div className="date-grid">
                      <div className="date-cell">
                        <div className="date-label">CHECK-IN</div>
                        <div className="date-value">
                          {range.startDate?.toDateString() || "Select date"}
                        </div>
                      </div>
                      <div className="date-cell">
                        <div className="date-label">CHECKOUT</div>
                        <div className="date-value">
                          {range.endDate?.toDateString() || "Select date"}
                        </div>
                      </div>
                    </div>

                    <div className="guests-row">
                      <div className="guests-left">
                        <div className="label">GUESTS</div>
                        <div className="value">1 guest</div>
                      </div>
                      <div className="caret" aria-hidden="true">
                        <img src={assets.down} alt="" />
                      </div>
                    </div>
                  </div>

                  <button className="reserve-btn" type="button">
                    Reserve
                  </button>

                  <div className="note">You won't be charged yet</div>
                </div>
              </div>
              <div className="desc-bottom">
                <span>
                  <img src={assets.flag} alt="report" />
                  <h4>Report this listing</h4>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FootNav
        price={listing.price}
        startDate={range.startDate}
        endDate={range.endDate}
        onReserve={handleReserve}
      />
    </>
  );
};

export default Room;
