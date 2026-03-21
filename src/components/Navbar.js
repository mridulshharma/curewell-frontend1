// src/components/Navbar.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg cw-navbar px-4">
      <Link className="navbar-brand cw-brand" to="/">
        <span className="brand-cure">Cure</span><span className="brand-well">Well</span>
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#cwNav"
        aria-controls="cwNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="cwNav">
        <ul className="navbar-nav ms-auto gap-1">
          {[
            { path: '/view-doctors',       label: 'View Doctors'       },
            { path: '/view-specializations', label: 'View Specializations' },
            { path: '/view-todays-surgery', label: "View Today's Surgery" },
            { path: '/add-doctor',         label: 'Add Doctor'         },
          ].map(({ path, label }) => (
            <li className="nav-item" key={path}>
              <Link
                className={`nav-link cw-nav-link ${isActive(path) ? 'active' : ''}`}
                to={path}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
