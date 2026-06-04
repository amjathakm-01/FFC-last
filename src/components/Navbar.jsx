import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const links = [
    { path: '/', label: 'Home' },
    { path: '/courses', label: 'Courses' },
    { path: '/school-classes', label: 'School Classes' },
    { path: '/about', label: 'About Us' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
    { path: '/admin', label: 'Admin' },
  ];

  return (
    <nav className="navbar" id="main-navbar" ref={navbarRef}>
      <div className="nav-container">
        <button
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="nav-toggle"
        >
          <span></span><span></span><span></span>
        </button>

        <Link to="/" className="nav-logo" id="nav-logo">
          <span className="logo-icon">👨‍👩‍👧‍👦</span>
          <span className="logo-text">Family and Friend<span className="logo-accent"> Center</span></span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`} id="nav-links">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" className="btn btn-primary nav-cta" onClick={() => setMenuOpen(false)}>
              Join Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
