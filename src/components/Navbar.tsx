import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <nav>
      <Link to="/" onClick={closeMenu}>
        <img src={logoImg} alt="AI Recruiter Logo" />
        AI Recruiter
      </Link>

      <button
        className="menu-toggle"
        aria-label="Toggle Menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        ☰
      </button>

      <ul className={menuOpen ? 'open' : ''}>
        <li>
          <NavLink to="/" title="Go to the Homepage" onClick={closeMenu} end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" title="View Candidate Analytics Dashboard" onClick={closeMenu}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/candidates" title="Browse Candidate Pool" onClick={closeMenu}>
            Candidates
          </NavLink>
        </li>
        <li>
          <NavLink to="/jobs" title="Manage Active Job Postings" onClick={closeMenu}>
            Jobs
          </NavLink>
        </li>
        <li className={`dropdown${servicesOpen ? ' open' : ''}`}>
          <NavLink
            to="/services"
            title="Explore Our AI Services"
            onClick={(e) => {
              if (menuOpen) {
                e.preventDefault();
                setServicesOpen((prev) => !prev);
              } else {
                closeMenu();
              }
            }}
          >
            Services ▾
          </NavLink>
          <div className="dropdown-menu">
            <Link to="/services#screening" title="AI Resume Screening" onClick={closeMenu}>
              Resume Screening
            </Link>
            <Link to="/services#interviews" title="Automated AI Interviews" onClick={closeMenu}>
              AI Interviews
            </Link>
          </div>
        </li>
        <li>
          <NavLink to="/about" title="Learn About AI Recruiter" onClick={closeMenu}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" title="Get in Touch with Us" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className="link-button sm-button border-button"
            title="Log into your account"
            onClick={closeMenu}
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/signup"
            className="link-button sm-button"
            title="Create a new account"
            onClick={closeMenu}
          >
            Sign Up
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
