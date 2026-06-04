import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-glow"></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3><span className="logo-icon">👨‍👩‍👧‍👦</span> Family and Friend<span className="logo-accent"> Center</span></h3>
            <p>Family and Friend Center — empowering students from Grade 6 to university level with essential ICT skills for the digital world.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="WhatsApp">💬</a>
              <a href="#" aria-label="YouTube">▶️</a>
              <a href="#" aria-label="Instagram">📷</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/school-classes">School Classes</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Our Courses</h4>
            <Link to="/courses">FFC Kids Pack</Link>
            <Link to="/courses">Web Designing</Link>
            <Link to="/courses">Programming</Link>
            <Link to="/courses">ICT for University</Link>
            <Link to="/courses">ICT for Workers</Link>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <p>📍 Family and Friend Center</p>
            <p>📧 info@ffccenter.edu</p>
            <p>📞 +94 XX XXX XXXX</p>
            <p>⏰ Mon - Sat: 8AM - 6PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Family and Friend Center. All rights reserved.</p>
          <p>Made with 💙 for our FFC Family</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
