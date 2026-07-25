import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../services/api';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';

const PropertyListings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalProperties: 0 });
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || 'All');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [selectedAmenities, setSelectedAmenities] = useState(
    searchParams.get('amenities') ? searchParams.get('amenities').split(',') : []
  );

  const indianAmenitiesList = [
    '24x7 Security', 'Power Backup', 'Gas Pipeline', 'Lift', 'Gym',
    'Swimming Pool', 'Covered Parking', 'Clubhouse', 'Balcony', 'Furnished', 'Pet Friendly'
  ];

  const indianMetroCities = [
    'Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai',
    'Kolkata', 'Ahmedabad', 'Jaipur', 'Goa', 'Kochi', 'Chandigarh'
  ];

  const fetchProperties = async (page = 1) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      queryParams.append('page', page);
      queryParams.append('limit', 6);

      if (search) queryParams.append('search', search);
      if (city) queryParams.append('city', city);
      if (propertyType && propertyType !== 'All') queryParams.append('propertyType', propertyType);
      if (minPrice) queryParams.append('minPrice', minPrice);
      if (maxPrice) queryParams.append('maxPrice', maxPrice);
      if (bedrooms && bedrooms !== 'All') queryParams.append('bedrooms', bedrooms);
      if (sort) queryParams.append('sort', sort);
      if (selectedAmenities.length > 0) queryParams.append('amenities', selectedAmenities.join(','));

      const res = await API.get(`/properties?${queryParams.toString()}`);
      if (res.data.success) {
        setProperties(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error('Error fetching property listings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(1);
  }, [sort]);

  const handleApplyFilters = (e) => {
    e.preventDefault();
    const newParams = {};
    if (search) newParams.search = search;
    if (city) newParams.city = city;
    if (propertyType !== 'All') newParams.propertyType = propertyType;
    if (minPrice) newParams.minPrice = minPrice;
    if (maxPrice) newParams.maxPrice = maxPrice;
    if (bedrooms !== 'All') newParams.bedrooms = bedrooms;
    if (sort) newParams.sort = sort;
    if (selectedAmenities.length > 0) newParams.amenities = selectedAmenities.join(',');

    setSearchParams(newParams);
    fetchProperties(1);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCity('');
    setPropertyType('All');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('All');
    setSort('newest');
    setSelectedAmenities([]);
    setSearchParams({});
    setTimeout(() => {
      fetchProperties(1);
    }, 50);
  };

  const toggleAmenity = (amenity) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchProperties(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Filter Sidebar */}
        <div className="col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '90px' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="fw-bold brand-font mb-0">
                <i className="bi bi-funnel text-housing me-2"></i> Housing Filters
              </h5>
              <button
                type="button"
                className="btn btn-link text-decoration-none p-0 small text-danger fw-semibold"
                onClick={handleResetFilters}
              >
                Reset All
              </button>
            </div>

            <form onSubmit={handleApplyFilters}>
              {/* Keyword Search */}
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Locality / Keyword</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="e.g. Hiranandani, Whitefield"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Metro City Select */}
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Select Metro City</label>
                <select
                  className="form-select form-select-sm"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">All Indian Metros</option>
                  {indianMetroCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* BHK Configuration */}
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">BHK Configuration</label>
                <select
                  className="form-select form-select-sm"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                >
                  <option value="All">Any BHK</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Property Type</label>
                <select
                  className="form-select form-select-sm"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                >
                  <option value="All">All Types</option>
                  <option value="Apartment">Apartment / Flat</option>
                  <option value="House">Residential House</option>
                  <option value="Villa">Villa</option>
                  <option value="Studio">Studio Flat</option>
                  <option value="Condo">Smart Condo</option>
                </select>
              </div>

              {/* Rent Price Range in INR */}
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Monthly Rent (₹ INR)</label>
                <div className="row g-2">
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      placeholder="Min ₹"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      placeholder="Max ₹"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted">Society Amenities</label>
                <div className="d-flex flex-wrap gap-1" style={{ maxHeight: '150px', overflowY: 'auto' }}>
                  {indianAmenitiesList.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <span
                        key={amenity}
                        onClick={() => toggleAmenity(amenity)}
                        className={`badge rounded-pill cursor-pointer px-2 py-1 user-select-none border ${
                          isSelected ? 'bg-housing text-white border-primary' : 'bg-light text-dark'
                        }`}
                        style={{ cursor: 'pointer', fontSize: '0.75rem' }}
                      >
                        {amenity}
                      </span>
                    );
                  })}
                </div>
              </div>

              <button type="submit" className="btn btn-primary-gradient w-100 rounded-pill py-2 fw-bold">
                <i className="bi bi-search me-1"></i> Apply Filters
              </button>
            </form>
          </div>
        </div>

        {/* Property Grid Container */}
        <div className="col-lg-9">
          {/* Header & Sort */}
          <div className="bg-white rounded-4 p-3 mb-4 border d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 shadow-sm">
            <div>
              <h4 className="fw-bold brand-font mb-0">Indian Metro Rentals</h4>
              <span className="text-muted small">
                Showing {properties.length} of {pagination.totalProperties} verified properties
              </span>
            </div>

            <div className="d-flex align-items-center gap-2">
              <label className="small text-muted text-nowrap mb-0 fw-semibold">Sort By:</label>
              <select
                className="form-select form-select-sm rounded-pill"
                style={{ width: '180px' }}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Listings */}
          {loading ? (
            <LoadingSpinner message="Searching Indian Metropolitan properties..." />
          ) : properties.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 border shadow-sm">
              <i className="bi bi-search-heart text-muted display-3"></i>
              <h5 className="mt-3 fw-bold">No properties found matching your criteria</h5>
              <p className="text-muted small mb-3">Try clearing price filters or switching city.</p>
              <button className="btn btn-outline-housing rounded-pill px-4" onClick={handleResetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="row g-4 mb-4">
                {properties.map((property) => (
                  <div key={property._id} className="col-md-6 col-xl-4">
                    <PropertyCard property={property} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <nav aria-label="Properties pagination">
                    <ul className="pagination pagination-rounded gap-1">
                      <li className={`page-item ${pagination.currentPage === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-item btn btn-light rounded-circle p-2 mx-1"
                          onClick={() => handlePageChange(pagination.currentPage - 1)}
                        >
                          <i className="bi bi-chevron-left"></i>
                        </button>
                      </li>
                      {[...Array(pagination.totalPages)].map((_, idx) => (
                        <li key={idx + 1} className="page-item">
                          <button
                            className={`btn rounded-circle px-3 py-2 mx-1 fw-bold ${
                              pagination.currentPage === idx + 1 ? 'btn-primary-gradient text-white' : 'btn-light'
                            }`}
                            onClick={() => handlePageChange(idx + 1)}
                          >
                            {idx + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${pagination.currentPage === pagination.totalPages ? 'disabled' : ''}`}>
                        <button
                          className="page-item btn btn-light rounded-circle p-2 mx-1"
                          onClick={() => handlePageChange(pagination.currentPage + 1)}
                        >
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyListings;
