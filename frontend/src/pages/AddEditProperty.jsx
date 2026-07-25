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
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  // Pictures Manager State
  const [images, setImages] = useState([]);
  const [newUrl, setNewUrl] = useState('');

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
            setImages(p.images && p.images.length > 0 ? p.images : []);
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

  // Picture Manager Helper Handlers
  const handleAddUrl = () => {
    if (!newUrl.trim()) return;
    setImages([...images, newUrl.trim()]);
    setNewUrl('');
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  const handleSetAsCover = (index) => {
    if (index === 0) return;
    const targetImage = images[index];
    const remaining = images.filter((_, idx) => idx !== index);
    setImages([targetImage, ...remaining]);
  };

  const handleMoveLeft = (index) => {
    if (index === 0) return;
    const newImages = [...images];
    const temp = newImages[index - 1];
    newImages[index - 1] = newImages[index];
    newImages[index] = temp;
    setImages(newImages);
  };

  const handleMoveRight = (index) => {
    if (index === images.length - 1) return;
    const newImages = [...images];
    const temp = newImages[index + 1];
    newImages[index + 1] = newImages[index];
    newImages[index] = temp;
    setImages(newImages);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setImages((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddPresetSample = (sampleUrl) => {
    setImages([...images, sampleUrl]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setErrors([]);
    setSubmitting(true);

    const finalImages = images.length > 0 ? images : [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80'
    ];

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
      images: finalImages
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
                  {isEditMode ? 'Update flat details, photos, and amenities' : 'List your flat or villa for verified renters in Indian Metro cities'}
                </p>
              </div>
              <Link to="/owner/dashboard" className="btn btn-outline-secondary rounded-pill px-4 btn-sm">
                Cancel
              </Link>
            </div>

            <AlertMessage message={errorMsg} errors={errors} type="danger" />

            <form onSubmit={handleSubmit}>
              {/* 1. Basic Information */}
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

              {/* 2. Location */}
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

              {/* 3. Specifications */}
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

              {/* 4. Picture & Gallery Manager */}
              <div className="card border-0 bg-light rounded-4 p-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <h5 className="fw-bold text-housing brand-font mb-1">
                      <i className="bi bi-images me-2"></i>4. Property Pictures & Gallery Manager
                    </h5>
                    <p className="text-muted small mb-0">
                      Upload local files or add image URLs. The first image will be set as your <strong>Cover Photo</strong>!
                    </p>
                  </div>
                  <span className="badge bg-housing text-white rounded-pill px-3 py-2">
                    {images.length} {images.length === 1 ? 'Picture' : 'Pictures'} Added
                  </span>
                </div>

                {/* Add Pictures Controls: File Upload + URL Input */}
                <div className="row g-3 mb-4">
                  {/* Local File Uploader */}
                  <div className="col-md-6">
                    <div className="p-3 bg-white rounded-3 border border-dashed text-center h-100 d-flex flex-column justify-content-center align-items-center">
                      <i className="bi bi-cloud-arrow-up display-6 text-housing d-block mb-2"></i>
                      <label htmlFor="fileUploadInput" className="btn btn-outline-housing btn-sm rounded-pill px-3 fw-bold cursor-pointer mb-1">
                        <i className="bi bi-folder-plus me-1"></i> Upload Local Image Files
                      </label>
                      <input
                        id="fileUploadInput"
                        type="file"
                        accept="image/*"
                        multiple
                        className="d-none"
                        onChange={handleFileUpload}
                      />
                      <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                        Supports JPG, PNG, WEBP files
                      </span>
                    </div>
                  </div>

                  {/* URL Input */}
                  <div className="col-md-6">
                    <div className="p-3 bg-white rounded-3 border h-100 d-flex flex-column justify-content-center">
                      <label className="form-label small fw-bold text-muted mb-2">
                        <i className="bi bi-link-45deg me-1"></i> Add Direct Image URL
                      </label>
                      <div className="input-group">
                        <input
                          type="url"
                          className="form-control form-control-sm"
                          placeholder="https://images.unsplash.com/..."
                          value={newUrl}
                          onChange={(e) => setNewUrl(e.target.value)}
                        />
                        <button
                          type="button"
                          className="btn btn-housing btn-sm px-3 fw-bold"
                          onClick={handleAddUrl}
                        >
                          <i className="bi bi-plus-lg me-1"></i> Add
                        </button>
                      </div>
                      <span className="text-muted small mt-2" style={{ fontSize: '0.75rem' }}>
                        Paste any high-resolution web image link
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Preset Sample Photos */}
                <div className="mb-4 pt-2 border-top">
                  <span className="text-muted small fw-bold d-block mb-2">
                    ⚡ Quick Sample Photos (Click to Add):
                  </span>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rounded-pill"
                      onClick={() => handleAddPresetSample('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80')}
                    >
                      <i className="bi bi-house-heart me-1"></i> Living Room
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rounded-pill"
                      onClick={() => handleAddPresetSample('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80')}
                    >
                      <i className="bi bi-cup-hot me-1"></i> Modern Kitchen
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rounded-pill"
                      onClick={() => handleAddPresetSample('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80')}
                    >
                      <i className="bi bi-moon-stars me-1"></i> Luxury Bedroom
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rounded-pill"
                      onClick={() => handleAddPresetSample('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80')}
                    >
                      <i className="bi bi-building me-1"></i> Exterior Building
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rounded-pill"
                      onClick={() => handleAddPresetSample('https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80')}
                    >
                      <i className="bi bi-water me-1"></i> Swimming Pool
                    </button>
                  </div>
                </div>

                {/* Live Image Grid Preview with Edit Actions */}
                {images.length === 0 ? (
                  <div className="text-center py-4 bg-white rounded-3 border">
                    <i className="bi bi-image text-muted display-5"></i>
                    <p className="text-muted small mt-2 mb-0">No pictures added yet. Upload a local file or paste a URL above.</p>
                  </div>
                ) : (
                  <div>
                    <h6 className="fw-bold text-muted small mb-3">Live Pictures Gallery ({images.length})</h6>
                    <div className="row g-3">
                      {images.map((imgUrl, idx) => (
                        <div key={idx} className="col-6 col-md-4 col-lg-3">
                          <div className="card h-100 border shadow-sm position-relative overflow-hidden rounded-3">
                            <img
                              src={imgUrl}
                              alt={`Property Photo ${idx + 1}`}
                              className="card-img-top"
                              style={{ height: '130px', objectFit: 'cover' }}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80';
                              }}
                            />
                            {/* Badges */}
                            {idx === 0 ? (
                              <span className="position-absolute top-0 start-0 m-2 badge bg-success shadow-sm">
                                <i className="bi bi-star-fill me-1"></i> Cover Photo
                              </span>
                            ) : (
                              <span className="position-absolute top-0 start-0 m-2 badge bg-dark opacity-75 shadow-sm">
                                Photo #{idx + 1}
                              </span>
                            )}

                            {/* Card Body Actions */}
                            <div className="card-body p-2 bg-light d-flex flex-column gap-1">
                              {idx !== 0 && (
                                <button
                                  type="button"
                                  className="btn btn-outline-primary btn-sm rounded-pill py-0 mb-1"
                                  style={{ fontSize: '0.72rem' }}
                                  onClick={() => handleSetAsCover(idx)}
                                >
                                  <i className="bi bi-star me-1"></i> Set as Cover
                                </button>
                              )}
                              <div className="d-flex justify-content-between align-items-center mt-auto">
                                <div className="btn-group btn-group-sm">
                                  <button
                                    type="button"
                                    className="btn btn-light border py-0 px-2"
                                    disabled={idx === 0}
                                    title="Move Left"
                                    onClick={() => handleMoveLeft(idx)}
                                  >
                                    <i className="bi bi-arrow-left"></i>
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-light border py-0 px-2"
                                    disabled={idx === images.length - 1}
                                    title="Move Right"
                                    onClick={() => handleMoveRight(idx)}
                                  >
                                    <i className="bi bi-arrow-right"></i>
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  className="btn btn-outline-danger btn-sm py-0 px-2 rounded-circle"
                                  title="Delete Picture"
                                  onClick={() => handleRemoveImage(idx)}
                                >
                                  <i className="bi bi-trash"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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
                    <span>{isEditMode ? 'Update Listing & Pictures' : 'Publish Property Listing'}</span>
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
