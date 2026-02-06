import React from "react";
import "./services.css";
import { Link } from "react-router-dom";

function Services() {
  return (
    <div className="services-page">
      <h1>Our Services</h1>

      <div className="services-grid">

        <div className="service-card">
          <img src="/m.png" alt="Maid" />
          <h3>Maid</h3>
          <p>Professional home cleaning and housekeeping services.</p>
          <Link to="/workers/maid" className="view-btn">View Workers</Link>
        </div>

        <div className="service-card">
          <img src="/plumber.jpg" alt="Plumber" />
          <h3>Plumber</h3>
          <p>Expert plumbing solutions for your home and office.</p>
          <Link to="/workers/plumber" className="view-btn">View Workers</Link>
        </div>

        <div className="service-card">
          <img src="/electrician.webp" alt="Electrician" />
          <h3>Electrician</h3>
          <p>Safe and reliable electrical repair services.</p>
          <Link to="/workers/electrician" className="view-btn">View Workers</Link>
        </div>

        <div className="service-card">
          <img src="/carpenter.webp" alt="Carpenter" />
          <h3>Carpenter</h3>
          <p>Quality woodwork and furniture repair services.</p>
          <Link to="/workers/carpenter" className="view-btn">View Workers</Link>
        </div>

        <div className="service-card">
          <img src="/painter.png" alt="Painter" />
          <h3>Painter</h3>
          <p>Professional wall painting and decoration services.</p>
          <Link to="/workers/painter" className="view-btn">View Workers</Link>
        </div>

      </div>
    </div>
  );
}

export default Services;
