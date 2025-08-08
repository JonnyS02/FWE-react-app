import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navbar navbar-expand-sm navbar-light bg-white border-bottom shadow">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand text-primary fw-semibold">
          F-WE
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/personen" className="nav-link">
                Personen
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/formular" className="nav-link">
                Formular
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;