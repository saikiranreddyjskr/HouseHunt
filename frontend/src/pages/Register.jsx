import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AlertMessage from '../components/AlertMessage';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState([]);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setErrors([]);
    setLoading(true);

    try {
      const res = await register({ name, email, password, phone, role });
      if (res.success) {
        if (res.data.role === 'owner') {
          navigate('/owner/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Registration failed.');
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: '60px', height: '60px' }}>
                <i className="bi bi-person-plus-fill fs-2"></i>
              </div>
              <h3 className="fw-bold brand-font">Create Account</h3>
              <p className="text-muted small">Join HouseHunt to rent or list properties</p>
            </div>

            <AlertMessage message={errorMsg} errors={errors} type="danger" />

            <form onSubmit={handleSubmit}>
              {/* Account Role Selector */}
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted mb-2">I want to register as:</label>
                <div className="row g-2">
                  <div className="col-6">
                    <input
                      type="radio"
                      className="btn-check"
                      name="roleOptions"
                      id="roleUser"
                      value="user"
                      checked={role === 'user'}
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <label className="btn btn-outline-indigo w-100 py-2 rounded-3 text-center fw-semibold" htmlFor="roleUser">
                      <i className="bi bi-person-check me-1"></i> Renter
                    </label>
                  </div>
                  <div className="col-6">
                    <input
                      type="radio"
                      className="btn-check"
                      name="roleOptions"
                      id="roleOwner"
                      value="owner"
                      checked={role === 'owner'}
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <label className="btn btn-outline-indigo w-100 py-2 rounded-3 text-center fw-semibold" htmlFor="roleOwner">
                      <i className="bi bi-building me-1"></i> Property Owner
                    </label>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-bold text-muted">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength="6"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary-gradient w-100 rounded-pill py-3 fw-bold mb-3"
              >
                {loading ? (
                  <span><i className="spinner-border spinner-border-sm me-2"></i> Registering...</span>
                ) : (
                  <span>Create {role === 'owner' ? 'Owner' : 'Renter'} Account</span>
                )}
              </button>
            </form>

            <div className="text-center mt-3">
              <span className="text-muted small">Already have an account? </span>
              <Link to="/login" className="fw-bold text-primary text-decoration-none small">
                Log In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
