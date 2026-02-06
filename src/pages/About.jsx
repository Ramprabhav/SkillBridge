import React from "react";
import "./about.css";

function About() {
  return (
    <div className="about-page">
      <h1>About SkillBridge</h1>

      <div className="about-section">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            SkillBridge is a platform that connects people with trusted local
            skilled workers like maids, plumbers, electricians, carpenters, and
            painters. Our goal is to make finding daily service workers simple,
            fast, and reliable.
          </p>

          <h2>Our Mission</h2>
          <p>
            To provide an easy way for people to hire skilled workers in their
            locality without the need to visit physical labour markets.
          </p>

          <h2>Our Vision</h2>
          <p>
            To digitize the traditional labour chowk system and make it
            accessible online for everyone.
          </p>
        </div>

        <div className="about-image">
          <img src="workers.png" alt="Workers" />
        </div>
      </div>
    </div>
  );
}

export default About;
