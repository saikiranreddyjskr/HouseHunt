import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState({ text: '', type: 'success' });

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings/my-bookings');
      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching user bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this property reservation?')) return;

    try {
      const res = await API.put(`/bookings/${bookingId}/cancel`);
      if (res.data.success) {
        setActionMsg({ text: 'Reservation cancelled successfully', type: 'success' });
        fetchBookings();
      }
    } catch (err) {
      setActionMsg({
        text: err.response?.data?.message || 'Failed to cancel reservation',
        type: 'danger'
      });
    }
  };

  if (loading) return <LoadingSpinner message="Loading your dashboard..." />;

  const defaultImg = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80';

  return (
    <div className="container py-5">
      {/* Profile Welcome Banner */}
      <div className="bg-white rounded-4 p-4 shadow-sm border mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80'}
            alt={user?.name}
            className="rounded-circle border"
            width="70"
            height="70"
            style={{ objectFit: 'cover' }}
          />
          <div>
            <h3 className="fw-bold brand-font text-dark mb-1">Namaste, {user?.name}!</h3>
            <p className="text-muted small mb-0">
              <i className="bi bi-envelope me-1"></i> {user?.email} | <span className="badge bg-housing text-capitalize">{user?.role}</span>
            </p>
          </div>
        </div>

        <Link to="/properties" className="btn btn-primary-gradient rounded-pill px-4">
          <i className="bi bi-plus-lg me-1"></i> Book Another Property
        </Link>
      </div>

      {actionMsg.text && (
        <AlertMessage
          message={actionMsg.text}
          type={actionMsg.type}
          onClose={() => setActionMsg({ text: '', type: 'success' })}
        />
      )}

      {/* Bookings Table / List */}
      <div className="bg-white rounded-4 shadow-sm border p-4">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h4 className="fw-bold brand-font mb-0">
            <i className="bi bi-calendar-check text-housing me-2"></i> My Reservations ({bookings.length})
          </h4>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-calendar-x text-muted display-4"></i>
            <h5 className="mt-3 fw-bold">No active reservations</h5>
            <p className="text-muted small mb-3">You haven't reserved any property yet.</p>
            <Link to="/properties" className="btn btn-outline-housing rounded-pill px-4">
              Explore Metro Properties
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Property Details</th>
                  <th scope="col">Move-in / Move-out</th>
                  <th scope="col">Total Amount (₹)</th>
                  <th scope="col">Host Contact</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={b.property?.images?.[0] || defaultImg}
                          alt={b.property?.title}
                          className="rounded-3"
                          width="60"
                          height="45"
                          style={{ objectFit: 'cover' }}
                          onError={(e) => { e.target.src = defaultImg; }}
                        />
                        <div>
                          {b.property ? (
                            <Link to={`/properties/${b.property._id}`} className="fw-bold text-dark text-decoration-none">
                              {b.property.title}
                            </Link>
                          ) : (
                            <span className="text-muted italic">Listing Unavailable</span>
                          )}
                          <div className="text-muted small">
                            {b.property?.location?.city} &bull; {b.property?.propertyType}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="small fw-semibold text-dark">
                        <i className="bi bi-calendar3 me-1 text-housing"></i>
                        {new Date(b.startDate).toLocaleDateString()} &ndash; {new Date(b.endDate).toLocaleDateString()}
                      </div>
                    </td>

                    <td>
                      <span className="fw-bold text-success">₹{b.totalPrice.toLocaleString('en-IN')}</span>
                    </td>

                    <td>
                      {b.owner ? (
                        <div className="small">
                          <div className="fw-semibold text-dark">{b.owner.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.78rem' }}>{b.owner.phone || b.owner.email}</div>
                        </div>
                      ) : (
                        <span className="text-muted small">N/A</span>
                      )}
                    </td>

                    <td>
                      <span className={`badge-status-${b.status}`}>
                        {b.status.toUpperCase()}
                      </span>
                    </td>

                    <td className="text-end">
                      {b.property && (
                        <Link to={`/properties/${b.property._id}`} className="btn btn-sm btn-light border me-2 rounded-pill">
                          <i className="bi bi-eye"></i> View
                        </Link>
                      )}
                      {b.status === 'confirmed' && (
                        <button
                          className="btn btn-sm btn-outline-danger rounded-pill"
                          onClick={() => handleCancelBooking(b._id)}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
