import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, LayoutDashboard, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar glass">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <Activity className="brand-icon" size={28} />
          <span className="brand-text">Health<span className="gradient-text">Sync</span></span>
        </Link>
        <ul className="navbar-links">
          <li>
            <Link to="/" className={`nav-link ${location.pathname === '/' || location.pathname.includes('/doctor') ? 'active' : ''}`}>
              <Search size={18} /> Find Doctors
            </Link>
          </li>
          <li>
            <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
