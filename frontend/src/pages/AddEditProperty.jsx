import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const AddEditProperty = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState([]);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [address, setAddress] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [area, setArea] = useState('');
  const [imageUrls, setImageUrls] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const availableAmenities = [
    '24x7 Security', 'Power Backup', 'Gas Pipeline', 'Lift', 'Gym',
    'Swimming Pool', 'Covered Parking', 'Clubhouse', 'Balcony', 'Furnished', 'Pet Friendly'
  ];

  const indianMetroCities = [
    'Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai',
    'Kolkata', 'Ahmedabad', 'Jaipur', 'Goa', 'Kochi', 'Chandigarh'
  ];

  useEffect(() => {
    if (isEditMode) {
      const fetchPropertyToEdit = async () => {
        try {
          const res = await API.get(`/properties/${id}`);
          if (res.data.success) {
            const p = res.data.data;
            setTitle(p.title);
            setDescription(p.description);
            setPrice(p.price);
            setCity(p.location?.city || 'Mumbai');
            setAddress(p.location?.address || '');
            setPropertyType(p.propertyType || 'Apartment');
            setBedrooms(p.bedrooms || 2);
            setBathrooms(p.bathrooms || 2);
            setArea(p.area || '');
            setImageUrls(p.images ? p.images.join('\n') : '');
            setSelectedAmenities(p.amenities || []);
          }
        } catch (err) {
          setErrorMsg('Failed to load property details for editing');
        } finally {
          setLoading(false);
        }
      };
      fetchPropertyToEdit();
    }
  }, [id, isEditMode]);

  const handleAmenityToggle = (amenity) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setErrors([]);
    setSubmitting(true);

    const imagesArray = imageUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);

    const payload = {
      title,
      description,
      price: Number(price),
      city,
      address,
      propertyType,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      area: Number(area),
      amenities: selectedAmenities,
      images: imagesArray.length > 0 ? imagesArray : [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
      ]
    };

    try {
      let res;
      if (isEditMode) {
        res = await API.put(`/properties/${id}`, payload);
      } else {
        res = await API.post('/properties', payload);
      }

      if (res.data.success) {
        navigate('/owner/dashboard');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to save property listing');
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Fetching listing details..." />;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
            <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom">
              <div>
                <h3 className="fw-bold brand-font text-dark mb-1">
                  {isEditMode ? 'Edit Indian Property Listing' : 'Post Free Property Listing in India'}
                </h3>
                <p className="text-muted small mb-0">
                  {isEditMode ? 'Update flat details and photos' : 'List your flat or villa for verified renters in Indian Metro cities'}
                </p>
              </div>
              <Link to="/owner/dashboard" className="btn btn-outline-secondary rounded-pill px-4 btn-sm">
                Cancel
              </Link>
            </div>

            <AlertMessage message={errorMsg} errors={errors} type="danger" />

            <form onSubmit={handleSubmit}>
              {/* Basic Information */}
              <h5 className="fw-bold text-housing brand-font mb-3">1. Property Overview</h5>
              <div className="row g-3 mb-4">
                <div className="col-12">
                  <label className="form-label small fw-bold text-muted">Listing Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 3 BHK Luxury Apartment in Hiranandani Estate, Thane"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Property Category</label>
                  <select
                    className="form-select"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    required
                  >
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="House">Residential House</option>
                    <option value="Villa">Independent Villa</option>
                    <option value="Studio">Studio Flat</option>
                    <option value="Condo">Smart Condo</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Monthly Rent Price (₹ INR)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g. 45000"
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Location */}
              <h5 className="fw-bold text-housing brand-font mb-3">2. Indian Location Details</h5>
              <div className="row g-3 mb-4">
                <div className="col-md-5">
                  <label className="form-label small fw-bold text-muted">Metro City</label>
                  <select
                    className="form-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  >
                    {indianMetroCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-7">
                  <label className="form-label small fw-bold text-muted">Address / Locality / Landmark</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Whitefield Main Road, Near ITPL"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Specifications */}
              <h5 className="fw-bold text-housing brand-font mb-3">3. Configuration & Area</h5>
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <label className="form-label small fw-bold text-muted">BHK (Bedrooms)</label>
                  <select
                    className="form-select"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    required
                  >
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5">5+ BHK</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label small fw-bold text-muted">Bathrooms</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label small fw-bold text-muted">Carpet Area (sqft)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g. 1400"
                    min="1"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted">Detailed Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Describe your flat, society amenities, security, proximity to tech parks/metros..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>

              {/* Amenities Selection */}
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted d-block mb-2">Society & Flat Amenities</label>
                <div className="d-flex flex-wrap gap-2">
                  {availableAmenities.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => handleAmenityToggle(amenity)}
                        className={`btn btn-sm rounded-pill px-3 transition-all ${
                          isSelected ? 'btn-housing' : 'btn-outline-secondary'
                        }`}
                      >
                        <i className={`bi ${isSelected ? 'bi-check-circle-fill' : 'bi-plus-circle'} me-1`}></i>
                        {amenity}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Images */}
              <div className="mb-5">
                <label className="form-label small fw-bold text-muted">Image Direct URLs (One per line)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="https://images.unsplash.com/photo-...\nhttps://images.unsplash.com/photo-..."
                  value={imageUrls}
                  onChange={(e) => setImageUrls(e.target.value)}
                ></textarea>
                <span className="text-muted small">Enter high quality property photo links for gallery display.</span>
              </div>

              <div className="d-flex justify-content-end gap-3">
                <Link to="/owner/dashboard" className="btn btn-light border rounded-pill px-4 py-2">
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary-gradient rounded-pill px-5 py-2 fw-bold"
                >
                  {submitting ? (
                    <span><i className="spinner-border spinner-border-sm me-2"></i> Saving...</span>
                  ) : (
                    <span>{isEditMode ? 'Update Listing' : 'Publish Property Listing'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEditProperty;
