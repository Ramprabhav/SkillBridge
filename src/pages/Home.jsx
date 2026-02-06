import React from "react";
import maid from '../assets/maid.png';
import "./home.css"; // We'll create this CSS file next

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Find Trusted Local Workers Near You</h1>
        <p>
          SkillBridge connects you with skilled workers like maids, plumbers,
          electricians, and painters in your area.
        </p>
        <button className="hero-btn">Explore Services</button>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="services-preview">
        <h2>Our Popular Services</h2>

        <div className="service-cards">
          <div className="card">
            <img src="/m.png" alt="Maid" />
            <h3>Maid</h3>
          </div>

          <div className="card">
            <img src="/plumber.jpg" alt="Plumber" />
            <h3>Plumber</h3>
          </div>

          <div className="card">
            <img src="/electrician.webp" alt="Electrician" />
            <h3>Electrician</h3>
          </div>

          <div className="card">
            <img src="/painter.png" alt="Painter" />
            <h3>Painter</h3>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <h2>How SkillBridge Works</h2>

        <div className="steps">
          <div className="step">
            <h3>1. Choose Service</h3>
            <p>Select the type of worker you need.</p>
          </div>

          <div className="step">
            <h3>2. Find Worker</h3>
            <p>View nearby skilled workers.</p>
          </div>

          <div className="step">
            <h3>3. Hire Easily</h3>
            <p>Contact and hire instantly.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <h2>Start Hiring Skilled Workers Today</h2>
        <button className="cta-btn">Get Started</button>
      </section>

    </div>
  );
}

export default Home;

