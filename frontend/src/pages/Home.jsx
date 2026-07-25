import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedBhk, setSelectedBhk] = useState('All');
  const navigate = useNavigate();

  const metroCities = [
    { name: 'Mumbai', img: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80', tagline: 'Marine Drive & Powai' },
    { name: 'Bengaluru', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=80', tagline: 'Whitefield & Indiranagar' },
    { name: 'Delhi NCR', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80', tagline: 'Gurgaon & Cyber City' },
    { name: 'Hyderabad', img: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=600&q=80', tagline: 'Jubilee Hills & HITEC' },
    { name: 'Pune', img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80', tagline: 'Koregaon Park & Baner' },
    { name: 'Chennai', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80', tagline: 'OMR & Adyar' },
    { name: 'Kolkata', img: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80', tagline: 'Salt Lake & Park St' },
    { name: 'Ahmedabad', img: 'https://images.unsplash.com/photo-1609825488888-3a766db05542?auto=format&fit=crop&w=600&q=80', tagline: 'Prahlad Nagar & Bodakdev' },
    { name: 'Jaipur', img: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=600&q=80', tagline: 'C-Scheme & Vaishali' },
    { name: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80', tagline: 'Anjuna, Baga & Panaji' },
    { name: 'Kochi', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80', tagline: 'Marine Drive & Fort Kochi' },
    { name: 'Chandigarh', img: 'https://images.unsplash.com/photo-1590059397637-2384a6c8e388?auto=format&fit=crop&w=600&q=80', tagline: 'Sector 17 & Mohali' }
  ];

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await API.get('/properties?limit=6');
        if (res.data.success) {
          setFeaturedProperties(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching featured properties:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedType && selectedType !== 'All') params.append('propertyType', selectedType);
    if (selectedBhk && selectedBhk !== 'All') params.append('bedrooms', selectedBhk);
    navigate(`/properties?${params.toString()}`);
  };

  const handleQuickCityClick = (cityName) => {
    setSelectedCity(cityName);
    navigate(`/properties?city=${encodeURIComponent(cityName)}`);
  };

  return (
    <div>
      {/* Housing Hero Section */}
      <section className="hero-housing-section">
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="text-center max-w-3xl mx-auto mb-4">
            <span className="badge bg-danger text-white px-3 py-2 rounded-pill mb-3 fw-bold tracking-wide">
              <i className="bi bi-patch-check-fill me-1"></i> INDIA'S LEADING HOUSE RENTAL PORTAL
            </span>
            <h1 className="display-4 fw-extrabold mb-3 brand-font">
              Properties to Rent in <span className="text-warning">All Indian Metro Cities</span>
            </h1>
            <p className="lead text-light-50 mb-4 opacity-75">
              Discover verified apartments, luxury villas, gated society flats, and executive studios in Mumbai, Bengaluru, Delhi NCR, Hyderabad, Pune & Chennai.
            </p>

            {/* Quick Metro City Selector Pills */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              <span
                className={`city-pill-btn ${selectedCity === '' ? 'active' : ''}`}
                onClick={() => setSelectedCity('')}
              >
                All Metros
              </span>
              {metroCities.map((c) => (
                <span
                  key={c.name}
                  className={`city-pill-btn ${selectedCity === c.name ? 'active' : ''}`}
                  onClick={() => setSelectedCity(c.name)}
                >
                  <i className="bi bi-building me-1"></i> {c.name}
                </span>
              ))}
            </div>
          </div>

          {/* Housing Search Card */}
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="hero-search-box text-dark">
              <div className="row g-3 align-items-center">
                <div className="col-md-3">
                  <label className="form-label small text-muted fw-bold mb-1">
                    <i className="bi bi-geo-alt me-1 text-housing"></i> Metro City / Area
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Mumbai, Whitefield"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label small text-muted fw-bold mb-1">
                    <i className="bi bi-door-closed me-1 text-housing"></i> BHK Configuration
                  </label>
                  <select
                    className="form-select"
                    value={selectedBhk}
                    onChange={(e) => setSelectedBhk(e.target.value)}
                  >
                    <option value="All">All Configurations</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4+ BHK</option>
                  </select>
                </div>

                <div className="col-md-3">
                  <label className="form-label small text-muted fw-bold mb-1">
                    <i className="bi bi-building me-1 text-housing"></i> Property Type
                  </label>
                  <select
                    className="form-select"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    <option value="All">All Types</option>
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="Villa">Independent Villa</option>
                    <option value="House">Residential House</option>
                    <option value="Studio">Studio Apartment</option>
                    <option value="Condo">Smart Condo</option>
                  </select>
                </div>

                <div className="col-md-3 d-grid">
                  <label className="form-label small text-muted fw-bold mb-1 d-none d-md-block">&nbsp;</label>
                  <button type="submit" className="btn btn-primary-gradient py-2 rounded-3 fw-bold">
                    <i className="bi bi-search me-1"></i> Search Properties
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Bar */}
      <section className="bg-white py-4 border-bottom shadow-sm">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3 border-end">
              <h3 className="fw-bold text-housing mb-0">10,000+</h3>
              <span className="text-muted small fw-medium">Verified Indian Houses</span>
            </div>
            <div className="col-6 col-md-3 border-end-md">
              <h3 className="fw-bold text-housing mb-0">₹0 Brokerage</h3>
              <span className="text-muted small fw-medium">Direct Host Contact</span>
            </div>
            <div className="col-6 col-md-3 border-end">
              <h3 className="fw-bold text-housing mb-0">100%</h3>
              <span className="text-muted small fw-medium">Double-Booking Safe</span>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="fw-bold text-housing mb-0">8 Metros</h3>
              <span className="text-muted small fw-medium">Pan-India Network</span>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Indian Metro Cities */}
      <section className="py-5 bg-light">
        <div className="container py-2">
          <div className="text-center max-w-2xl mx-auto mb-4">
            <span className="text-danger fw-bold small text-uppercase tracking-wider">Top Indian Destinations</span>
            <h2 className="fw-extrabold brand-font mt-1">Explore Rentals by Metro City</h2>
          </div>

          <div className="row g-3">
            {metroCities.map((city) => (
              <div key={city.name} className="col-6 col-md-4 col-lg-2">
                <div
                  className="city-card shadow-sm cursor-pointer"
                  onClick={() => handleQuickCityClick(city.name)}
                >
                  <img src={city.img} alt={city.name} className="city-card-img" />
                  <div className="city-card-overlay">
                    <h5 className="fw-bold text-white mb-0">{city.name}</h5>
                    <span className="small text-light opacity-75" style={{ fontSize: '0.72rem' }}>{city.tagline}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-5">
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="text-housing fw-bold small text-uppercase tracking-wider">Housing Verified</span>
              <h2 className="fw-extrabold brand-font mb-0">Featured Metropolitan Rentals</h2>
            </div>
            <Link to="/properties" className="btn btn-outline-housing rounded-pill mt-3 mt-md-0 px-4">
              View All Metro Properties <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Fetching verified Indian properties..." />
          ) : featuredProperties.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 border">
              <i className="bi bi-building-exclamation text-muted display-4"></i>
              <h5 className="mt-3 fw-bold">No property listings available</h5>
              <p className="text-muted">Check back soon or post a new listing!</p>
            </div>
          ) : (
            <div className="row g-4">
              {featuredProperties.map((property) => (
                <div key={property._id} className="col-md-6 col-lg-4">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Housing.com Style Trust Section */}
      <section className="bg-white py-5 border-top border-bottom">
        <div className="container py-4">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="text-housing fw-bold small text-uppercase">Housing Trust</span>
            <h2 className="fw-extrabold brand-font mt-1">Why Indian Renters Trust HouseHunt</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-housing text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-patch-check-fill fs-4"></i>
                </div>
                <h5 className="fw-bold mb-2">100% Verified Indian Properties</h5>
                <p className="text-muted small mb-0">
                  Every flat, villa, and penthouse is inspected and approved by our admin team before listing.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-danger text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-currency-rupee fs-4"></i>
                </div>
                <h5 className="fw-bold mb-2">Transparent INR Pricing</h5>
                <p className="text-muted small mb-0">
                  No hidden charges. Clear monthly rent rates in Indian Rupees with live move-in date calculators.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-success text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-calendar2-check fs-4"></i>
                </div>
                <h5 className="fw-bold mb-2">Instant Date Reservation</h5>
                <p className="text-muted small mb-0">
                  Our collision prevention algorithm guarantees your selected move-in dates are locked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-5 bg-dark text-white">
        <div className="container py-4 text-center">
          <h2 className="display-6 fw-bold brand-font mb-3">Are you a Property Owner in India?</h2>
          <p className="lead text-light-50 mb-4 opacity-75 max-w-xl mx-auto">
            List your flat or villa on HouseHunt for FREE and get verified renters in Mumbai, Bengaluru, Delhi & more!
          </p>
          <Link to="/register" className="btn btn-primary-gradient btn-lg rounded-pill px-5">
            Register as Property Host <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
