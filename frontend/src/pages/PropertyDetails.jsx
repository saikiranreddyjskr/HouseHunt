import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useContext(AuthContext);

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Booking Form State
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await API.get(`/properties/${id}`);
        if (res.data.success) {
          setProperty(res.data.data);
          if (res.data.data.images && res.data.data.images.length > 0) {
            setActiveImage(res.data.data.images[0]);
          }
        }
      } catch (err) {
        console.error('Error fetching property details:', err);
        setErrorMsg(err.response?.data?.message || 'Failed to load property details');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  // Calculate live total price in ₹
  const calculateTotalPrice = () => {
    if (!startDate || !endDate || !property) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end <= start) return 0;
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const dailyRate = property.price / 30;
    return Math.round(diffDays * dailyRate);
  };

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end <= start) return 0;
    return Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError('');
    setSuccessMsg('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      setBookingError('Please select move-in and move-out dates');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end <= start) {
      setBookingError('Move-out date must be after move-in date');
      return;
    }

    setBookingLoading(true);
    try {
      const res = await API.post('/bookings', {
        propertyId: property._id,
        startDate,
        endDate,
        notes
      });

      if (res.data.success) {
        setSuccessMsg('Property successfully reserved! Redirecting to your bookings...');
        setTimeout(() => {
          navigate('/my-bookings');
        }, 2000);
      }
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to create booking. Please check date availability.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen message="Loading Indian property details..." />;

  if (errorMsg || !property) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger shadow-sm rounded-4 p-5">
          <i className="bi bi-exclamation-octagon display-4 text-danger"></i>
          <h4 className="mt-3 fw-bold">{errorMsg || 'Property Not Found'}</h4>
          <p className="text-muted">The property listing you requested may have been unlisted or is pending review.</p>
          <Link to="/properties" className="btn btn-primary-gradient rounded-pill px-4 mt-2">
            Back to All Metro Properties
          </Link>
        </div>
      </div>
    );
  }

  const defaultImg = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80';
  const todayStr = new Date().toISOString().split('T')[0];
  const totalPrice = calculateTotalPrice();
  const daysCount = calculateDays();
  const formattedPrice = property.price ? property.price.toLocaleString('en-IN') : '0';

  const canEdit = isAuthenticated && user && (
    user.role === 'admin' ||
    user.role === 'owner' ||
    (property.owner && (user._id === property.owner._id || user._id === property.owner))
  );

  return (
    <div className="container py-5">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/properties" className="text-decoration-none">Indian Metro Properties</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{property.title}</li>
        </ol>
      </nav>

      {/* Header Info */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start mb-4 gap-3">
        <div>
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span className="badge bg-housing text-white px-3 py-2 rounded-pill fw-semibold">
              {property.bedrooms} BHK {property.propertyType}
            </span>
            <span className="badge bg-success text-white px-3 py-2 rounded-pill fw-semibold">
              <i className="bi bi-patch-check-fill me-1"></i> HOUSING VERIFIED
            </span>
            {canEdit && (
              <Link to={`/properties/${property._id}/edit`} className="btn btn-warning btn-sm rounded-pill px-3 fw-bold shadow-sm">
                <i className="bi bi-pencil-square me-1"></i> Edit Listing & Pictures
              </Link>
            )}
          </div>
          <h2 className="fw-extrabold brand-font text-dark mb-2">{property.title}</h2>
          <div className="text-muted d-flex align-items-center gap-2">
            <i className="bi bi-geo-alt-fill text-danger fs-5"></i>
            <span className="fw-semibold text-dark">{property.location?.city}</span> &bull; <span>{property.location?.address}</span>
          </div>
        </div>

        <div className="text-md-end bg-white p-3 rounded-4 shadow-sm border">
          <div className="text-muted small">Rent Rate</div>
          <div className="fs-2 fw-bold text-housing brand-font">
            ₹{formattedPrice} <span className="fs-6 text-muted fw-normal">/ month</span>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="row g-3 mb-5">
        <div className="col-lg-8">
          <img
            src={activeImage || defaultImg}
            alt={property.title}
            className="detail-gallery-main shadow-sm border"
            onError={(e) => { e.target.src = defaultImg; }}
          />
        </div>

        <div className="col-lg-4">
          <div className="row g-3">
            {property.images && property.images.length > 0 ? (
              property.images.map((imgUrl, idx) => (
                <div key={idx} className="col-6">
                  <img
                    src={imgUrl}
                    alt={`Thumb ${idx + 1}`}
                    className={`detail-gallery-sub border cursor-pointer ${
                      activeImage === imgUrl ? 'border-primary border-3' : 'opacity-75'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveImage(imgUrl)}
                    onError={(e) => { e.target.src = defaultImg; }}
                  />
                </div>
              ))
            ) : (
              <div className="col-12">
                <img src={defaultImg} alt="Default" className="detail-gallery-sub" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Main Details */}
        <div className="col-lg-8">
          {/* Key Specs Bar */}
          <div className="bg-white rounded-4 p-4 shadow-sm border mb-4">
            <h5 className="fw-bold brand-font mb-3">Property Highlights</h5>
            <div className="row text-center g-3">
              <div className="col-3 border-end">
                <div className="text-housing fs-3"><i className="bi bi-door-closed"></i></div>
                <div className="fw-bold text-dark fs-5">{property.bedrooms} BHK</div>
                <div className="text-muted small">Configuration</div>
              </div>
              <div className="col-3 border-end">
                <div className="text-info fs-3"><i className="bi bi-droplet"></i></div>
                <div className="fw-bold text-dark fs-5">{property.bathrooms}</div>
                <div className="text-muted small">Bathrooms</div>
              </div>
              <div className="col-3 border-end">
                <div className="text-warning fs-3"><i className="bi bi-aspect-ratio"></i></div>
                <div className="fw-bold text-dark fs-5">{property.area}</div>
                <div className="text-muted small">Square Feet</div>
              </div>
              <div className="col-3">
                <div className="text-success fs-3"><i className="bi bi-building"></i></div>
                <div className="fw-bold text-dark fs-5">{property.propertyType}</div>
                <div className="text-muted small">Property Type</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-4 p-4 shadow-sm border mb-4">
            <h5 className="fw-bold brand-font mb-3">Full Property Description</h5>
            <p className="text-secondary leading-relaxed mb-0" style={{ whiteSpace: 'pre-line' }}>
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div className="bg-white rounded-4 p-4 shadow-sm border mb-4">
            <h5 className="fw-bold brand-font mb-3">Society & Flat Amenities</h5>
            {property.amenities && property.amenities.length > 0 ? (
              <div className="row g-3">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="col-6 col-md-4">
                    <div className="d-flex align-items-center gap-2 p-2 rounded-3 bg-light border">
                      <i className="bi bi-patch-check-fill text-success fs-5"></i>
                      <span className="fw-medium text-dark small">{amenity}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-muted small">No amenities listed.</span>
            )}
          </div>

          {/* Host Card */}
          {property.owner && (
            <div className="bg-white rounded-4 p-4 shadow-sm border mb-4">
              <h5 className="fw-bold brand-font mb-3">Property Host / Owner Info</h5>
              <div className="d-flex align-items-center gap-3">
                <img
                  src={property.owner.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                  alt={property.owner.name}
                  className="rounded-circle border"
                  width="65"
                  height="65"
                  style={{ objectFit: 'cover' }}
                />
                <div>
                  <h6 className="fw-bold mb-1 text-dark">{property.owner.name}</h6>
                  <p className="text-muted small mb-1">
                    <i className="bi bi-envelope me-1"></i> {property.owner.email}
                  </p>
                  {property.owner.phone && (
                    <p className="text-muted small mb-0 fw-semibold text-housing">
                      <i className="bi bi-telephone me-1"></i> {property.owner.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Booking Sidebar Form */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-lg rounded-4 p-4 sticky-top" style={{ top: '90px' }}>
            <h4 className="fw-bold brand-font mb-3">Reserve Move-In Dates</h4>
            <div className="badge bg-light text-secondary border mb-3">
              <i className="bi bi-shield-check text-success me-1"></i> ₹0 Brokerage Guaranteed
            </div>
            <hr className="my-2" />

            <AlertMessage message={successMsg} type="success" />
            <AlertMessage message={bookingError} type="danger" />

            {/* Check if current user is owner */}
            {user && property.owner && user._id === property.owner._id ? (
              <div className="alert alert-info rounded-3 small mt-3">
                <i className="bi bi-info-circle me-1"></i> You are the listed owner of this property.
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="mt-3">
                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Move-in Date</label>
                  <input
                    type="date"
                    className="form-control"
                    min={todayStr}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Move-out Date</label>
                  <input
                    type="date"
                    className="form-control"
                    min={startDate || todayStr}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Special Requests / Requirements</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Parking requirements, move-in time..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  ></textarea>
                </div>

                {/* Price Breakdown in INR */}
                {daysCount > 0 && totalPrice > 0 && (
                  <div className="bg-light p-3 rounded-3 mb-4 border">
                    <div className="d-flex justify-content-between small text-muted mb-2">
                      <span>Rent (₹{formattedPrice}/mo) x {daysCount} days</span>
                      <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="d-flex justify-content-between small text-muted mb-2">
                      <span>Brokerage & Platform Fee</span>
                      <span className="text-success fw-bold">FREE (₹0)</span>
                    </div>
                    <hr className="my-2" />
                    <div className="d-flex justify-content-between fw-bold text-dark">
                      <span>Estimated Amount</span>
                      <span className="fs-5 text-housing">₹{totalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="btn btn-primary-gradient w-100 rounded-pill py-3 fw-bold"
                >
                  {bookingLoading ? (
                    <span><i className="spinner-border spinner-border-sm me-2"></i> Confirming Reservation...</span>
                  ) : !isAuthenticated ? (
                    <span>Login to Reserve</span>
                  ) : (
                    <span>Book Property Now</span>
                  )}
                </button>

                {!isAuthenticated && (
                  <p className="text-center small text-muted mt-2 mb-0">
                    You will be prompted to log in before reserving.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
