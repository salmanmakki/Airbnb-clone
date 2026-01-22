import "./Navbar.css";
import { assets } from "../../assets/assets";
import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import home from "../../assets/animations/Home.json";
import bell from "../../assets/animations/Bell.json";
import balloon from "../../assets/animations/Balloon.json";
import Lottie from "lottie-react";

export default function Navbar() {
  // ---- STATES ----
  const [shrink, setShrink] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);

  const navDownRef = useRef(null);
  const navMenuRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const isRoomPage = location.pathname.startsWith("/rooms/");

  const storedUser = localStorage.getItem("airbnb_user");
  const isLoggedIn = !!storedUser;

  // keep track of viewport width so we can match the 750px breakpoint
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 750);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ---- SCROLL EFFECT (Airbnb style) ----
  useEffect(() => {
    if (isRoomPage) return;

    const onScroll = () => {
      const nav = document.querySelector(".navbar");
      if (!nav) return;

      if (window.scrollY > 20) {
        nav.classList.add("shrink");
        setShrink(true);
        document.body.classList.add("nav-shrunk");
      } else {
        nav.classList.remove("shrink");
        setShrink(false);
        document.body.classList.remove("nav-shrunk");
      }
    };

    const nav = document.querySelector(".navbar");
    if (nav) document.body.style.paddingTop = getComputedStyle(nav).height;

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", () => {
      const nav = document.querySelector(".navbar");
      if (nav) document.body.style.paddingTop = getComputedStyle(nav).height;
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [isRoomPage]);

  // ---- FORCE SHRINK ON ROOM PAGE (desktop only) & clean up for mobile ----
  useEffect(() => {
    const nav = document.querySelector(".navbar");

    // Mobile room page: navbar is hidden, so remove any padding/shrink classes
    if (isRoomPage && isMobile) {
      setShrink(false);
      if (nav && nav.classList.contains("shrink")) {
        nav.classList.remove("shrink");
      }
      document.body.classList.remove("nav-shrunk");
      document.body.style.paddingTop = "0px";
      return;
    }

    if (isRoomPage && !isMobile) {
      // ensure state + DOM class + body class reflect compact header on room pages (desktop)
      setShrink(true);
      if (nav && !nav.classList.contains("shrink")) nav.classList.add("shrink");
      document.body.classList.add("nav-shrunk");
    } else {
      // restore normal behaviour on non-room pages
      const currentlyScrolled = window.scrollY > 20;
      setShrink(currentlyScrolled);

      if (nav && nav.classList.contains("shrink"))
        nav.classList.remove("shrink");
      if (!currentlyScrolled) document.body.classList.remove("nav-shrunk");
    }
  }, [isRoomPage, isMobile]);

  // ---- CLICK OUTSIDE LOGIC ----
  useEffect(() => {
    const handleClick = (e) => {
      const clickedInsideSearch =
        navDownRef.current && navDownRef.current.contains(e.target);
      const clickedInsideMenu =
        navMenuRef.current && navMenuRef.current.contains(e.target);

      if (clickedInsideSearch) {
        setSearchExpanded(true);
      } else {
        setSearchExpanded(false);
      }

      if (!clickedInsideMenu) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ---- HOST / LOGOUT ----
  const handleHostClick = (e) => {
    e.preventDefault();
    if (isLoggedIn) navigate("/host");
    else navigate("/login?redirect=/host");
  };

  const handleLogout = () => {
    localStorage.removeItem("airbnb_user");
    alert("Logged out successfully");
    window.location.href = "/";
  };

  // On mobile room detail pages we hide the navbar entirely (to match Airbnb)
  if (isRoomPage && isMobile) {
    return null;
  }

  return (
    <header
      className={`navbar ${isRoomPage ? "navbar-room" : ""} ${
        shrink ? "shrink" : ""
      }`}
    >
      {/* ========== TOP STRIP (.nav-up) ========== */}
      <div className="nav-up">
        {/* LEFT (Logo) */}
        <div className="nav-up-left">
          <div className="logo">
            <Link to="/">
              <img src={assets.AirbnbLogo} alt="" />
            </Link>
          </div>
        </div>

        {/* MIDDLE (Tabs or Shrinked Search) */}
        <div className="nav-up-mid">
          <Link to="/" className="mid-item">
            <Lottie
              animationData={home}
              loop={false}
              style={{ width: 70 }}
              className="mid-icon"
            />
            <span className="mid-label">Homes</span>
          </Link>
          <Link to="/experience" className="mid-item">
            <Lottie
              animationData={balloon}
              loop={false}
              style={{ width: 48 }}
              className="mid-icon"
            />
            <span className="mid-label">Experiences</span>
          </Link>
          <Link to="/service" className="mid-item">
            <Lottie
              animationData={bell}
              loop={false}
              style={{ width: 48 }}
              className="mid-icon"
            />
            <span className="mid-label">Services</span>
          </Link>
        </div>

        {/* RIGHT SECTION (Hosting + Globe + Menu) */}
        <div className="nav-up-right">
          <div className="right">
            <a href="#" onClick={handleHostClick} className="hosting-btn">
              Switch to hosting
            </a>

            <div className="globe">
              <img src={assets.globe} alt="" />
            </div>

            <div
              className="hamburger"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((o) => !o);
              }}
            >
              <img src={assets.hamburger} alt="" />
            </div>

            {menuOpen && (
              <div className="nav-menu" ref={navMenuRef}>
                {isLoggedIn ? (
                  <>
                    <button onClick={() => navigate("/host")}>Host</button>
                    <button onClick={handleLogout}>Log out</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => navigate("/login")}>Login</button>
                    <button onClick={() => navigate("/signup")}>Sign up</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========== BOTTOM STRIP (.nav-down) - ONLY WHEN NOT SHRINKED ========== */}

      <div className="nav-down" ref={navDownRef}>
        <div className="nav-down-inner full-search">
          {/* MOBILE SEARCH PILL */}
{isMobile && (
  <div className="mobile-search-pill">
    <img src={assets.mobilesearch} className="mobile-search-icon" alt="" />
    <span className="mobile-search-text">Start your search</span>
  </div>
)}

          {/* Where */}
          <div className="nav-where">
            <div className="where">{shrink ? "Anywhere" : "Where"}</div>

            {!shrink && <input type="text" placeholder="Search destinations" />}
          </div>

          <div className="divider"></div>

          {/* When */}
          <div className="nav-when">
            <div className="when">{shrink ? "Anytime" : "When"}</div>

            {!shrink && <div className="dates">Add dates</div>}
          </div>

          <div className="divider"></div>

          {/* Who */}
          <div className="nav-who">
            <div className="left">
              <div className="who">{shrink ? "Guests" : "Who"}</div>

              {!shrink && <div className="guest">Add guest</div>}
            </div>

            <div className={`search ${searchExpanded ? "search-active" : ""}`}>
              <img src={assets.search} alt="search" />
              {searchExpanded && <span className="search-text">Search</span>}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
