import "./footer.css";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About Section */}
        <div className="footer-section">
          <h2 className="logo">SkillBridge</h2>
          <p>
            SkillBridge connects daily wage workers like maids, plumbers,
            electricians, and carpenters with people who need services nearby.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>About</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li>Maid</li>
            <li>Plumber</li>
            <li>Electrician</li>
            <li>Carpenter</li>
            <li>Painter</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p><FaEnvelope /> support@skillbridge.in</p>
          <p><FaPhoneAlt /> +91 XXXXX XXXXX</p>
          <p><FaMapMarkerAlt /> Your City, India</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="social-icons">
          <FaFacebookF />
          <FaInstagram />
          <FaWhatsapp />
        </div>
        <p>© 2026 SkillBridge. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
