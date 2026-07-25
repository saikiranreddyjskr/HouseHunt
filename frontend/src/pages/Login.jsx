import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AlertMessage from '../components/AlertMessage';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState([]);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setErrors([]);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        // Redirect based on role
        if (res.data.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (res.data.role === 'owner') {
          navigate('/owner/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Login failed. Please check credentials.');
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (roleEmail, rolePassword) => {
    setEmail(roleEmail);
    setPassword(rolePassword);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-5">
          <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: '60px', height: '60px' }}>
                <i className="bi bi-house-heart-fill fs-2"></i>
              </div>
              <h3 className="fw-bold brand-font">Welcome Back</h3>
              <p className="text-muted small">Sign in to your HouseHunt account</p>
            </div>

            <AlertMessage message={errorMsg} errors={errors} type="danger" />

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="bi bi-envelope text-muted"></i>
                  </span>
                  <input
                    type="email"
                    className="form-control border-start-0"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small fw-bold text-muted">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="bi bi-lock text-muted"></i>
                  </span>
                  <input
                    type="password"
                    className="form-control border-start-0"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary-gradient w-100 rounded-pill py-3 fw-bold mb-3"
              >
                {loading ? (
                  <span><i className="spinner-border spinner-border-sm me-2"></i> Signing In...</span>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            {/* Quick Demo Logins for instant evaluation */}
            <div className="mt-4 pt-3 border-top">
              <span className="d-block text-center text-muted small fw-bold mb-2">
                ⚡ Quick Demo Accounts (Click to Autofill)
              </span>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm rounded-pill px-3"
                  onClick={() => handleQuickFill('admin@househunt.com', 'adminpassword123')}
                >
                  <i className="bi bi-shield-lock me-1"></i> Admin
                </button>
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm rounded-pill px-3"
                  onClick={() => handleQuickFill('owner@househunt.com', 'ownerpassword123')}
                >
                  <i className="bi bi-building me-1"></i> Single Owner
                </button>
                <button
                  type="button"
                  className="btn btn-outline-success btn-sm rounded-pill px-2"
                  onClick={() => handleQuickFill('user@househunt.com', 'userpassword123')}
                >
                  <i className="bi bi-person me-1"></i> Renter (Rohan)
                </button>
                <button
                  type="button"
                  className="btn btn-outline-success btn-sm rounded-pill px-2"
                  onClick={() => handleQuickFill('sneha@househunt.com', 'snehapassword123')}
                >
                  <i className="bi bi-person me-1"></i> Renter (Sneha)
                </button>
                <button
                  type="button"
                  className="btn btn-outline-success btn-sm rounded-pill px-2"
                  onClick={() => handleQuickFill('rahul@househunt.com', 'rahulpassword123')}
                >
                  <i className="bi bi-person me-1"></i> Renter (Rahul)
                </button>
              </div>
            </div>

            <div className="text-center mt-4">
              <span className="text-muted small">Don't have an account? </span>
              <Link to="/register" className="fw-bold text-primary text-decoration-none small">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
