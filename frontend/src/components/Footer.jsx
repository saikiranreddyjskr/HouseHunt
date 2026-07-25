import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand Info */}
          <div className="col-lg-4">
            <h5 className="brand-font text-white mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-house-heart-fill text-warning fs-4"></i> HouseHunt <span className="badge bg-danger text-white rounded-pill fs-6 fw-bold ms-1">India</span>
            </h5>
            <p className="small text-light-silver mb-3" style={{ color: '#d1d5db', lineHeight: '1.6' }}>
              HouseHunt is India's premier full-stack house rental management platform. Connecting property hosts with verified renters across 12 Indian Metropolitan cities.
            </p>
            <div className="d-flex gap-3">
              <a href="#twitter" className="footer-social-icon"><i className="bi bi-twitter-x"></i></a>
              <a href="#facebook" className="footer-social-icon"><i className="bi bi-facebook"></i></a>
              <a href="#instagram" className="footer-social-icon"><i className="bi bi-instagram"></i></a>
              <a href="#linkedin" className="footer-social-icon"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <h6 className="text-white mb-3 brand-font fw-bold border-bottom border-secondary pb-2 d-inline-block">
              Quick Links
            </h6>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2"><Link to="/" className="footer-link">Home</Link></li>
              <li className="mb-2"><Link to="/properties" className="footer-link">Browse Properties</Link></li>
              <li className="mb-2"><Link to="/register" className="footer-link">Register Account</Link></li>
              <li className="mb-2"><Link to="/login" className="footer-link">Sign In</Link></li>
            </ul>
          </div>

          {/* Property Types */}
          <div className="col-6 col-lg-3">
            <h6 className="text-white mb-3 brand-font fw-bold border-bottom border-secondary pb-2 d-inline-block">
              Property Categories
            </h6>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2"><Link to="/properties?propertyType=Apartment" className="footer-link">Apartments / Flats</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=Villa" className="footer-link">Independent Villas</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=House" className="footer-link">Residential Houses</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=Studio" className="footer-link">Studio Flats</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=Condo" className="footer-link">Smart Condos</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3">
            <h6 className="text-white mb-3 brand-font fw-bold border-bottom border-secondary pb-2 d-inline-block">
              Contact & Support
            </h6>
            <p className="small text-light-silver mb-2 d-flex align-items-center gap-2" style={{ color: '#e5e7eb' }}>
              <i className="bi bi-geo-alt-fill text-danger fs-5"></i> 100 Innovation Way, Tech Park, India
            </p>
            <p className="small text-light-silver mb-2 d-flex align-items-center gap-2" style={{ color: '#e5e7eb' }}>
              <i className="bi bi-envelope-fill text-warning fs-5"></i> support@househunt.com
            </p>
            <p className="small text-light-silver mb-0 d-flex align-items-center gap-2" style={{ color: '#e5e7eb' }}>
              <i className="bi bi-telephone-fill text-success fs-5"></i> +91 (800) 555-HUNT
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" style={{ borderColor: 'rgba(255,255,255,0.15)' }} />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small" style={{ color: '#9ca3af' }}>
          <div>&copy; {new Date().getFullYear()} HouseHunt India Inc. All rights reserved.</div>
          <div className="mt-2 mt-md-0 d-flex gap-3">
            <span className="footer-sublink">Privacy Policy</span>
            <span className="footer-sublink">Terms of Service</span>
            <span className="footer-sublink">Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
