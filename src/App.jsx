import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
  const handleScroll = () => {
    const hero = document.querySelector(".hero");
    if (!hero) {return};

    // Disable scroll animation for small screens
    if (window.innerWidth <= 768) {
      setScrollProgress(0);
      return;
    }

    const heroTop = hero.offsetTop;
    const heroHeight = hero.offsetHeight;
    const scrolled = window.scrollY - heroTop;
    const progress = Math.max(0, Math.min(scrolled / heroHeight, 1));
    setScrollProgress(progress);
  };

  // Trigger once initially
  handleScroll();

  // Add listeners
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("resize", handleScroll);

  // Cleanup
  return () => {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
  };
}, []);



  return (
    <div className="app">
      <header className="hero">
        <div
          className="hero-image-wrapper"
          style={{
            transform: `scale(${1 + scrollProgress * 0.2}) translateY(${scrollProgress * 80}px)`,
            opacity: 1 - scrollProgress * 0.3,
          }}
        >
          <img
            src="/flyer-2.jpg"
            alt="46 Hours of Praise Flyer"
            className="hero-img"
          />
          <div className="hero-overlay">
            <span className="overlay-badge">The Esther Generation Presents</span>
            <h1>46 Hours of Unstoppable Praise & Celebration</h1>
            <div className="date-badge">
              <span className="date-icon">📅</span>
              <span>Oct 8 - Oct 10, 2025</span>
            </div>
            <p style={{ marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "600", color: "#ffd700" }}>
              A Day of Book Launching, Thanksgiving and Joy
            </p>
            <p style={{ marginBottom: "1.5rem", fontSize: "0.85rem" }}>
              Join us as we celebrate Bukola Alla's birthday
            </p>
            <div className="hero-buttons">
              <a
                href="https://us06web.zoom.us/j/89475928384?pwd=p1BitJiEbjK4m8ghVg8FtUeMM8hwQM.1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn zoom"
              >
                <span className="btn-icon">🎥</span>
                Join on Zoom
              </a>
              <a
                href="https://drbukola.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn site"
              >
                <span className="btn-icon">🌐</span>
                Visit DrBukola.com
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="flyer-section">
        <h2>Ministers Line-Up</h2>
        <img src="/flyer.jpg" alt="Ministers flyer" className="flyer-img" />
      </section>

      {/* Updated Venue Section */}
      <section className="hybrid-card">
        <div className="venue-header">
          <div className="venue-icon"></div>
          <h2>Event Schedule</h2>
          <p className="venue-subtitle">
            46 Hours of Praise starts online and ends with a physical gathering!
          </p>
        </div>

        <div className="venue-details">
          <div className="venue-card online">
            <div className="venue-card-icon"></div>
            <h3>Starts Online</h3>
            <p className="venue-description">
              Begins on <strong>Wednesday, Oct 8, 2025</strong> at <strong>00:00 (GMT+1)</strong>
            </p>
            <a
              href="https://us06web.zoom.us/j/89475928384?pwd=p1BitJiEbjK4m8ghVg8FtUeMM8hwQM.1"
              target="_blank"
              rel="noopener noreferrer"
              className="venue-link"
            >
              Join on Zoom
              <span className="link-arrow">→</span>
            </a>
            <div className="venue-decoration"></div>
          </div>

          <div className="venue-divider">
            <span>THEN</span>
          </div>

          <div className="venue-card physical">
            <div className="venue-card-icon"></div>
            <h3>Ends with Physical Gathering</h3>
            <p className="venue-description">
              Concludes on <strong>Friday, Oct 10, 2025</strong> at <strong>7:00 PM (GMT+1)</strong>
            </p>
            <p className="venue-location">Sweet Sensation, Opebi, close to Opebi Roundabout, Off Toyin Street, Ikeja, Lagos</p>
            <div className="venue-decoration"></div>
          </div>
        </div>
      </section>

      <section className="live">
        <h2>Watch Live</h2>
        <div className="video-container">
          <iframe
            src="https://www.youtube.com/embed/LIVE_STREAM_ID"
            title="46 Hours of Praise Live Stream"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <footer>
        <p>Contact: +2348062418844 | +2349133475034</p>
        <div className="social">
          <a
            href="https://instagram.com/theesthergenerationmins/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>{" "}
          |{" "}
          <a
            href="https://www.facebook.com/theesthergen"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </div>
        <p>
          © 2025 The Esther Generation |{" "}
          <a href="https://drbukola.com">DrBukola.com</a>
        </p>
      </footer>
    </div>
  );
}
