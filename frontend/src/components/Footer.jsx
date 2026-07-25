import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-lg-4">
            <h5 className="brand-font text-white mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-house-heart-fill text-primary"></i> HouseHunt
            </h5>
            <p className="small text-muted mb-3">
              HouseHunt is your premier full-stack house rental management platform. Connecting property owners with verified renters for effortless stay experiences worldwide.
            </p>
            <div className="d-flex gap-3 text-muted">
              <a href="#twitter" className="text-muted fs-5"><i className="bi bi-twitter-x"></i></a>
              <a href="#facebook" className="text-muted fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#instagram" className="text-muted fs-5"><i className="bi bi-instagram"></i></a>
              <a href="#linkedin" className="text-muted fs-5"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="text-white mb-3 brand-font">Quick Links</h6>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2"><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/properties" className="text-muted text-decoration-none">Browse Properties</Link></li>
              <li className="mb-2"><Link to="/register" className="text-muted text-decoration-none">Register Account</Link></li>
              <li className="mb-2"><Link to="/login" className="text-muted text-decoration-none">Sign In</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="text-white mb-3 brand-font">Property Types</h6>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2"><Link to="/properties?propertyType=Apartment" className="text-muted text-decoration-none">Apartments</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=Villa" className="text-muted text-decoration-none">Luxury Villas</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=House" className="text-muted text-decoration-none">Family Houses</Link></li>
              <li className="mb-2"><Link to="/properties?propertyType=Studio" className="text-muted text-decoration-none">City Studios</Link></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="text-white mb-3 brand-font">Contact Us</h6>
            <p className="small text-muted mb-2">
              <i className="bi bi-geo-alt me-2 text-primary"></i> 100 Innovation Way, Tech Park
            </p>
            <p className="small text-muted mb-2">
              <i className="bi bi-envelope me-2 text-primary"></i> support@househunt.com
            </p>
            <p className="small text-muted mb-0">
              <i className="bi bi-telephone me-2 text-primary"></i> +1 (800) 555-HUNT
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small text-muted">
          <div>&copy; {new Date().getFullYear()} HouseHunt Inc. All rights reserved.</div>
          <div className="mt-2 mt-md-0">
            <span className="me-3">Privacy Policy</span>
            <span className="me-3">Terms of Service</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
