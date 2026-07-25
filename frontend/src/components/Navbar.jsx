import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-custom shadow-sm">
      <div className="container">
        <Link className="navbar-brand navbar-brand-logo" to="/">
          <div className="bg-housing text-white rounded-3 px-2 py-1 fs-4 d-inline-flex align-items-center justify-content-center">
            <i className="bi bi-house-door-fill"></i>
          </div>
          <span>House<span className="text-housing">Hunt</span> <small className="fs-6 text-muted fw-normal d-none d-sm-inline">| India</small></span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/')}`} to="/">
                <i className="bi bi-house me-1"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/properties')}`} to="/properties">
                <i className="bi bi-search me-1"></i> All Metro Cities
              </Link>
            </li>

            {/* Renter specific links */}
            {isAuthenticated && user?.role === 'user' && (
              <li className="nav-item">
                <Link className={`nav-link nav-link-custom ${isActive('/my-bookings')}`} to="/my-bookings">
                  <i className="bi bi-calendar-check me-1"></i> My Bookings
                </Link>
              </li>
            )}

            {/* Host / Owner specific links */}
            {isAuthenticated && (user?.role === 'owner' || user?.role === 'admin') && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link nav-link-custom ${isActive('/owner/dashboard')}`} to="/owner/dashboard">
                    <i className="bi bi-building-gear me-1"></i> Host Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link nav-link-custom ${isActive('/add-property')}`} to="/add-property">
                    <i className="bi bi-plus-circle me-1"></i> Add Property Listing
                  </Link>
                </li>
              </>
            )}

            {/* Admin specific link */}
            {isAuthenticated && user?.role === 'admin' && (
              <li className="nav-item">
                <Link className={`nav-link nav-link-custom ${isActive('/admin/dashboard')}`} to="/admin/dashboard">
                  <i className="bi bi-shield-check me-1 text-danger"></i> Admin Portal
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="btn btn-outline-housing rounded-pill px-4">
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary-gradient rounded-pill px-4">
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="dropdown">
                <button
                  className="btn btn-light rounded-pill dropdown-toggle d-flex align-items-center gap-2 px-3 py-2 border"
                  type="button"
                  id="userMenu"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="rounded-circle"
                    width="30"
                    height="30"
                    style={{ objectFit: 'cover' }}
                  />
                  <span className="fw-semibold small">{user.name}</span>
                  <span className="badge bg-housing text-capitalize ms-1" style={{ fontSize: '0.68rem' }}>
                    {user.role}
                  </span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2" aria-labelledby="userMenu">
                  <li className="px-3 py-2 border-bottom">
                    <div className="fw-bold">{user.name}</div>
                    <div className="text-muted small">{user.email}</div>
                  </li>
                  {user.role === 'user' && (
                    <li>
                      <Link className="dropdown-item py-2" to="/my-bookings">
                        <i className="bi bi-calendar-range me-2 text-housing"></i> My Bookings
                      </Link>
                    </li>
                  )}
                  {(user.role === 'owner' || user.role === 'admin') && (
                    <li>
                      <Link className="dropdown-item py-2" to="/owner/dashboard">
                        <i className="bi bi-building me-2 text-housing"></i> My Property Listings
                      </Link>
                    </li>
                  )}
                  {user.role === 'admin' && (
                    <li>
                      <Link className="dropdown-item py-2" to="/admin/dashboard">
                        <i className="bi bi-shield-check me-2 text-danger"></i> Admin Dashboard
                      </Link>
                    </li>
                  )}
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item py-2 text-danger fw-semibold" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Log Out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
