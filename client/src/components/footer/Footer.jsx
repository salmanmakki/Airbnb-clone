import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-list">
              <li>Help Centre</li>
              <li>Get help with a safety issue</li>
              <li>AirCover</li>
              <li>Anti-discrimination</li>
              <li>Disability support</li>
              <li>Cancellation options</li>
              <li>Report neighbourhood concern</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Hosting</h4>
            <ul className="footer-list">
              <li>Airbnb your home</li>
              <li>Airbnb your experience</li>
              <li>Airbnb your service</li>
              <li>AirCover for Hosts</li>
              <li>Hosting resources</li>
              <li>Community forum</li>
              <li>Hosting responsibly</li>
              <li>Join a free Hosting class</li>
              <li>Find a co-host</li>
              <li>Refer a host</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Airbnb</h4>
            <ul className="footer-list">
              <li>2025 Summer Release</li>
              <li>Newsroom</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Airbnb.org emergency stays</li>
            </ul>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <div className="bottom-main">
            <div className="bottom-left">
            <p>© 2025 Airbnb, Inc.</p>
            <span className="dot">·</span>
            <button>Privacy</button>
            <span className="dot">·</span>
            <button>Terms</button>
            <span className="dot">·</span>
            <div className="link">Company details</div>
          </div>

          <div className="bottom-right">
            <div className="locale">
              <span className="globe" aria-hidden>
                🌐
              </span>
              <div className="link">English (IN) ₹ INR</div>
            </div>

            <div className="socials" aria-hidden>
              <button className="icon-btn">f</button>
              <button className="icon-btn">✕</button>
              <button className="icon-btn">♡</button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
