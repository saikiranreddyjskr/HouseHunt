import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const defaultImg = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';
  const mainImage = property.images && property.images.length > 0 ? property.images[0] : defaultImg;

  // Format price in Indian Rupees (₹)
  const formattedPrice = property.price ? property.price.toLocaleString('en-IN') : '0';

  return (
    <div className="card property-card h-100">
      <div className="property-card-img-wrapper">
        <img
          src={mainImage}
          alt={property.title}
          className="property-card-img"
          onError={(e) => { e.target.src = defaultImg; }}
        />
        <span className="property-badge-type">
          <i className="bi bi-building me-1"></i> {property.bedrooms} BHK {property.propertyType}
        </span>
        <span className="property-verified-tag">
          <i className="bi bi-patch-check-fill me-1"></i> VERIFIED
        </span>
        <span className="property-price-tag">
          ₹{formattedPrice} <small className="fw-normal" style={{ fontSize: '0.75rem' }}>/mo</small>
        </span>
      </div>

      <div className="card-body d-flex flex-column p-4">
        <div className="text-muted small mb-2 d-flex align-items-center gap-1">
          <i className="bi bi-geo-alt-fill text-danger"></i>
          <span className="fw-semibold text-dark">{property.location?.city}</span> &bull; <span>{property.location?.address}</span>
        </div>

        <h6 className="card-title fw-bold text-dark text-truncate mb-3" title={property.title}>
          {property.title}
        </h6>

        <div className="d-flex align-items-center justify-content-between text-muted small py-2 mb-3 bg-light rounded-3 px-3">
          <span>
            <i className="bi bi-door-closed text-housing me-1"></i> {property.bedrooms} BHK
          </span>
          <span className="border-end h-100"></span>
          <span>
            <i className="bi bi-droplet text-info me-1"></i> {property.bathrooms} Baths
          </span>
          <span className="border-end h-100"></span>
          <span>
            <i className="bi bi-aspect-ratio text-warning me-1"></i> {property.area} sqft
          </span>
        </div>

        {/* Amenities preview */}
        {property.amenities && property.amenities.length > 0 && (
          <div className="d-flex flex-wrap gap-1 mb-4">
            {property.amenities.slice(0, 3).map((amenity, idx) => (
              <span key={idx} className="badge bg-light text-secondary border fw-normal">
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="badge bg-light text-secondary border fw-normal">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto">
          <Link to={`/properties/${property._id}`} className="btn btn-outline-housing w-100 rounded-pill py-2">
            View Contact Details <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
