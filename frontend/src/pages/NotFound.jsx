import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container py-5 text-center my-auto">
      <div className="py-5">
        <i className="bi bi-house-x display-1 text-primary mb-3 d-block"></i>
        <h1 className="display-4 fw-extrabold brand-font text-dark mb-2">404 - Page Not Found</h1>
        <p className="lead text-muted max-w-md mx-auto mb-4">
          Oops! The property or page you are searching for does not exist or has been relocated.
        </p>
        <Link to="/" className="btn btn-primary-gradient btn-lg rounded-pill px-5">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
