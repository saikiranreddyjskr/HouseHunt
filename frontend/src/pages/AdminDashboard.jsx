import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingProperties, setPendingProperties] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allProperties, setAllProperties] = useState([]);
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  const [actionMsg, setActionMsg] = useState({ text: '', type: 'success' });

  const fetchAdminData = async () => {
    try {
      const [statsRes, pendingRes, usersRes, propsRes, bookingsRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/properties/pending'),
        API.get('/admin/users'),
        API.get('/properties/owner/my-listings'),
        API.get('/admin/bookings')
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (pendingRes.data.success) setPendingProperties(pendingRes.data.data);
      if (usersRes.data.success) setAllUsers(usersRes.data.data);
      if (propsRes.data.success) setAllProperties(propsRes.data.data);
      if (bookingsRes.data.success) setAllBookings(bookingsRes.data.data);
    } catch (err) {
      console.error('Error loading admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleStatusChange = async (propertyId, newStatus) => {
    try {
      const res = await API.put(`/admin/properties/${propertyId}/status`, { status: newStatus });
      if (res.data.success) {
        setActionMsg({ text: `Property listing status set to '${newStatus}'`, type: 'success' });
        fetchAdminData();
      }
    } catch (err) {
      setActionMsg({ text: err.response?.data?.message || 'Failed to update property status', type: 'danger' });
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await API.put(`/admin/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setActionMsg({ text: `User role updated to '${newRole}'`, type: 'success' });
        fetchAdminData();
      }
    } catch (err) {
      setActionMsg({ text: err.response?.data?.message || 'Failed to update user role', type: 'danger' });
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? All their properties and bookings will be removed.')) {
      return;
    }

    try {
      const res = await API.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setActionMsg({ text: 'User account and associated records deleted', type: 'success' });
        fetchAdminData();
      }
    } catch (err) {
      setActionMsg({ text: err.response?.data?.message || 'Failed to delete user', type: 'danger' });
    }
  };

  if (loading) return <LoadingSpinner message="Initializing Housing.com Admin Portal..." />;

  const defaultImg = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80';

  return (
    <div className="container py-5">
      {/* Admin Title Banner */}
      <div className="bg-dark text-white rounded-4 p-4 shadow-sm mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <span className="badge bg-danger mb-2">Housing.com Super Admin</span>
          <h3 className="fw-bold brand-font text-white mb-1">
            <i className="bi bi-shield-lock me-2 text-warning"></i> Indian Housing Admin Operations
          </h3>
          <p className="text-light-50 small mb-0 opacity-75">
            Approve listings, regulate users, monitor Indian Metro property availability and total platform revenue.
          </p>
        </div>
      </div>

      {actionMsg.text && (
        <AlertMessage
          message={actionMsg.text}
          type={actionMsg.type}
          onClose={() => setActionMsg({ text: '', type: 'success' })}
        />
      )}

      {/* Analytics Counter Grid */}
      {stats && (
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <div className="text-muted small fw-semibold">Pending Approvals</div>
              <div className="fs-3 fw-bold text-warning">{stats.pendingProperties}</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <div className="text-muted small fw-semibold">Active Verified Properties</div>
              <div className="fs-3 fw-bold text-success">{stats.approvedProperties}</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <div className="text-muted small fw-semibold">Total Registered Users</div>
              <div className="fs-3 fw-bold text-dark">{stats.totalUsers}</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-4 shadow-sm border text-center">
              <div className="text-muted small fw-semibold">Total Revenue (₹ INR)</div>
              <div className="fs-3 fw-bold text-housing">₹{stats.totalRevenue ? stats.totalRevenue.toLocaleString('en-IN') : '0'}</div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Tab Switcher */}
      <ul className="nav nav-pills mb-4 bg-white p-2 rounded-4 border shadow-sm" id="adminTabs">
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'pending' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('pending')}
          >
            <i className="bi bi-clock-history me-2"></i> Pending Approvals ({pendingProperties.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'users' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('users')}
          >
            <i className="bi bi-people me-2"></i> User Control ({allUsers.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'properties' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('properties')}
          >
            <i className="bi bi-building me-2"></i> All Properties ({allProperties.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill fw-semibold ${activeTab === 'bookings' ? 'active bg-housing text-white' : 'text-dark'}`}
            onClick={() => setActiveTab('bookings')}
          >
            <i className="bi bi-calendar-check me-2"></i> All Bookings ({allBookings.length})
          </button>
        </li>
      </ul>

      {/* Tab 1: Pending Approvals */}
      {activeTab === 'pending' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <h5 className="fw-bold brand-font mb-4">Properties Awaiting Verification</h5>

          {pendingProperties.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-check-circle-fill text-success display-4"></i>
              <h5 className="mt-3 fw-bold">No pending listings</h5>
              <p className="text-muted small">All Indian property listings are verified.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Property Details</th>
                    <th scope="col">Host / Owner</th>
                    <th scope="col">Metro City & Specs</th>
                    <th scope="col">Rent (₹/mo)</th>
                    <th scope="col" className="text-end">Verification Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingProperties.map((p) => (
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
                            <span className="badge bg-secondary small">{p.bedrooms} BHK {p.propertyType}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {p.owner ? (
                          <div>
                            <div className="fw-bold text-dark">{p.owner.name}</div>
                            <div className="text-muted small">{p.owner.email}</div>
                          </div>
                        ) : (
                          <span className="text-muted small">Unknown Host</span>
                        )}
                      </td>

                      <td>
                        <div className="small">
                          <div><strong>{p.location?.city}</strong> &bull; {p.location?.address}</div>
                          <div className="text-muted">{p.bedrooms} BHK &bull; {p.bathrooms} Baths &bull; {p.area} sqft</div>
                        </div>
                      </td>

                      <td>
                        <span className="fw-bold text-housing">₹{p.price ? p.price.toLocaleString('en-IN') : '0'}</span>
                      </td>

                      <td className="text-end">
                        <Link to={`/properties/${p._id}`} className="btn btn-sm btn-light border me-2 rounded-pill">
                          <i className="bi bi-eye me-1"></i> Preview
                        </Link>
                        <button
                          className="btn btn-sm btn-success rounded-pill me-2 px-3 fw-semibold"
                          onClick={() => handleStatusChange(p._id, 'approved')}
                        >
                          <i className="bi bi-check-lg me-1"></i> Approve
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger rounded-pill px-3 fw-semibold"
                          onClick={() => handleStatusChange(p._id, 'rejected')}
                        >
                          <i className="bi bi-x-lg me-1"></i> Reject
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

      {/* Tab 2: User Management */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <h5 className="fw-bold brand-font mb-4">All Registered Indian Users</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Role</th>
                  <th scope="col">Joined Date</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                          alt={u.name}
                          className="rounded-circle border"
                          width="40"
                          height="40"
                          style={{ objectFit: 'cover' }}
                        />
                        <div className="fw-bold text-dark">{u.name}</div>
                      </div>
                    </td>

                    <td>
                      <div className="small">
                        <div>{u.email}</div>
                        <div className="text-muted">{u.phone || 'No phone'}</div>
                      </div>
                    </td>

                    <td>
                      <select
                        className="form-select form-select-sm rounded-pill font-weight-bold"
                        style={{ width: '130px' }}
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      >
                        <option value="user">User (Renter)</option>
                        <option value="owner">Owner (Host)</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="small text-muted">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>

                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-danger rounded-circle"
                        title="Delete User"
                        onClick={() => handleDeleteUser(u._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: All Properties */}
      {activeTab === 'properties' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <h5 className="fw-bold brand-font mb-4">All System Properties</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Property Details</th>
                  <th scope="col">Host Name</th>
                  <th scope="col">Rent (₹/mo)</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-end">Status Override</th>
                </tr>
              </thead>
              <tbody>
                {allProperties.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="fw-bold text-dark">{p.title}</div>
                      <div className="text-muted small">{p.location?.city} &bull; {p.bedrooms} BHK {p.propertyType}</div>
                    </td>

                    <td>
                      <span className="small text-dark fw-semibold">{p.owner?.name || 'N/A'}</span>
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
                      <select
                        className="form-select form-select-sm d-inline-block rounded-pill"
                        style={{ width: '130px' }}
                        value={p.status}
                        onChange={(e) => handleStatusChange(p._id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: All Bookings */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-4 shadow-sm border p-4">
          <h5 className="fw-bold brand-font mb-4">All Platform Reservations</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Property</th>
                  <th scope="col">Renter</th>
                  <th scope="col">Host</th>
                  <th scope="col">Reserved Dates</th>
                  <th scope="col">Total Amount (₹)</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {allBookings.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <div className="fw-bold text-dark">{b.property?.title || 'N/A'}</div>
                      <div className="text-muted small">{b.property?.location?.city}</div>
                    </td>

                    <td>
                      <div className="small fw-semibold">{b.user?.name || 'Deleted'}</div>
                    </td>

                    <td>
                      <div className="small fw-semibold">{b.owner?.name || 'Deleted'}</div>
                    </td>

                    <td className="small">
                      {new Date(b.startDate).toLocaleDateString()} &ndash; {new Date(b.endDate).toLocaleDateString()}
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
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
