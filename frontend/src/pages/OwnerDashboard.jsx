import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const OwnerDashboard = () => {
  const { user } = useContext(AuthContext);

  const [properties, setProperties] = useState([]);
  const [ownerBookings, setOwnerBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState({ text: '', type: 'success' });
  const [activeTab, setActiveTab] = useState('properties');

  const fetchData = async () => {
    try {
      const [propsRes, bookingsRes] = await Promise.all([
        API.get('/properties/owner/my-listings'),
        API.get('/bookings/owner-bookings')
      ]);

      if (propsRes.data.success) {
        setProperties(propsRes.data.data);
      }

      if (bookingsRes.data.success) {
        setOwnerBookings(bookingsRes.data.data);
      }
    } catch (err) {
      console.error('Error loading owner dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property listing? All associated bookings will be removed.')) {
      return;
    }

    try {
      const res = await API.delete(`/properties/${id}`);
      if (res.data.success) {
        setActionMsg({ text: 'Property deleted successfully', type: 'success' });
        fetchData();
      }
    } catch (err) {
      setActionMsg({
        text: err.response?.data?.message || 'Failed to delete property',
        type: 'danger'
      });
    }
  };

  if (loading) return <LoadingSpinner message="Loading host dashboard..." />;

  const defaultImg = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80';

  const approvedCount = properties.filter(p => p.status === 'approved').length;
  const pendingCount = properties.filter(p => p.status === 'pending').length;

  return (
    <div className="container py-5">
      {/* Header & Host Banner */}
      <div className="bg-white rounded-4 p-4 shadow-sm border mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <h3 className="fw-bold brand-font text-dark mb-1">
            <i className="bi bi-building-gear text-housing me-2"></i> Indian Host & Owner Portal
          </h3>
          <p className="text-muted small mb-0">
            Manage your flats, villas, and houses in Indian Metro cities.
          </p>
        </div>

        <Link to="/add-property" className="btn btn-primary-gradient rounded-pill px-4">
          <i className="bi bi-plus-circle me-1"></i> Post Free Property
        </Link>
      </div>

      {actionMsg.text && (
        <AlertMessage
          message={actionMsg.text}
          type={actionMsg.type}
          onClose={() => setActionMsg({ text: '', type: 'success' })}
        />
      )}

      {/* Owner Statistics Overview Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
            <div className="text-muted small fw-semibold">Total Listings</div>
            <div className="fs-3 fw-bold text-dark">{properties.length}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
            <div className="text-muted small fw-semibold">Verified Active</div>
            <div className="fs-3 fw-bold text-success">{approvedCount}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
            <div className="text-muted small fw-semibold">Under Moderation</div>
            <div className="fs-3 fw-bold text-warning">{pendingCount}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
            <div className="text-muted small fw-semibold">Reservations Received</div>
            <div className="fs-3 fw-bold text-housing">{ownerBookings.length}</div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <ul className="nav nav-pills mb-4 bg-white p-2 rounded-4 border shadow-sm" id="ownerTabs">
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'properties' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('properties')}
          >
            <i className="bi bi-house-door me-2"></i> My Listed Properties ({properties.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'bookings' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('bookings')}
          >
            <i className="bi bi-journal-check me-2"></i> Reservations Received ({ownerBookings.length})
          </button>
        </li>
      </ul>

      {/* Tab 1: My Properties */}
      {activeTab === 'properties' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h5 className="fw-bold brand-font mb-0">My Property Portfolio</h5>
          </div>

          {properties.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-building-add text-muted display-4"></i>
              <h5 className="mt-3 fw-bold">No properties listed yet</h5>
              <p className="text-muted small mb-3">List your flat or villa for rent in Mumbai, Bengaluru, Delhi & more.</p>
              <Link to="/add-property" className="btn btn-primary-gradient rounded-pill px-4">
                Post First Free Property
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Property Info</th>
                    <th scope="col">Configuration & Specs</th>
                    <th scope="col">Rent (₹/mo)</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={p.images?.[0] || defaultImg}
                            alt={p.title}
                            className="rounded-3"
                            width="65"
                            height="50"
                            style={{ objectFit: 'cover' }}
                            onError={(e) => { e.target.src = defaultImg; }}
                          />
                          <div>
                            <div className="fw-bold text-dark">{p.title}</div>
                            <div className="text-muted small">
                              <i className="bi bi-geo-alt me-1"></i> {p.location?.city}, {p.location?.address}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="small">
                          <span className="fw-semibold text-dark">{p.bedrooms} BHK {p.propertyType}</span> &bull; {p.bathrooms} Baths ({p.area} sqft)
                        </div>
                      </td>

                      <td>
                        <span className="fw-bold text-housing">₹{p.price ? p.price.toLocaleString('en-IN') : '0'}</span>
                      </td>

                      <td>
                        <span className={`badge-status-${p.status}`}>
                          {p.status.toUpperCase()}
                        </span>
                      </td>

                      <td className="text-end">
                        <Link to={`/properties/${p._id}`} className="btn btn-sm btn-light border me-1 rounded-circle" title="View">
                          <i className="bi bi-eye"></i>
                        </Link>
                        <Link to={`/edit-property/${p._id}`} className="btn btn-sm btn-outline-primary me-1 rounded-circle" title="Edit">
                          <i className="bi bi-pencil"></i>
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-circle"
                          title="Delete"
                          onClick={() => handleDeleteProperty(p._id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Received Bookings */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <h5 className="fw-bold brand-font mb-4">Reservations on Your Properties</h5>

          {ownerBookings.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-inbox text-muted display-4"></i>
              <h5 className="mt-3 fw-bold">No bookings received yet</h5>
              <p className="text-muted small">When renters reserve your approved properties, they will show up here.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Property</th>
                    <th scope="col">Renter Details</th>
                    <th scope="col">Move-in / Move-out</th>
                    <th scope="col">Total Amount (₹)</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ownerBookings.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <div className="fw-bold text-dark">{b.property?.title || 'N/A'}</div>
                        <div className="text-muted small">{b.property?.location?.city}</div>
                      </td>

                      <td>
                        {b.user ? (
                          <div>
                            <div className="fw-bold text-dark">{b.user.name}</div>
                            <div className="text-muted small">{b.user.email} &bull; {b.user.phone || 'No phone'}</div>
                          </div>
                        ) : (
                          <span className="text-muted small">User deleted</span>
                        )}
                      </td>

                      <td>
                        <div className="small fw-semibold">
                          {new Date(b.startDate).toLocaleDateString()} &ndash; {new Date(b.endDate).toLocaleDateString()}
                        </div>
                      </td>

                      <td>
                        <span className="fw-bold text-success">₹{b.totalPrice ? b.totalPrice.toLocaleString('en-IN') : '0'}</span>
                      </td>

                      <td>
                        <span className={`badge-status-${b.status}`}>
                          {b.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
