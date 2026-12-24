import React, { useState, useRef, useEffect } from 'react';
import { Complaint_Create, Complaint_Dropdown } from '../../helper/urlHelper';
import axios from 'axios';
import Select from 'react-select'; // 
import { toast } from 'sonner';
import { get, post } from '../../helper/apiHelper';
const Complaint_AddPage = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Streetlight',
    priority: 'Medium',
    location: '',
    description: '',
  });
  const [errors,setErrors] = useState({
    title: '',
    category: '',
    priority: '',
    location: '',
    
  })
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const [categories,setCategories] = useState([])
  const [priority,setPriority] = useState([])
  console.log("categories",categories)
  const Category_Options = categories.map((item)=>({
    value:item?.value,
    label:item?.label
  }))
  const Priority_Option = priority.map((item)=>({
     value:item?.value,
    label:item?.label
  }))
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const fetchDropdown = async()=>{
    try{
      const res = await get(Complaint_Dropdown)
 
      const category = res?.categories || []
      setCategories(category)
      const priority = res?.priorities || []
      setPriority(priority)
    }
    catch(error){
      console.log("error",error)
    }
  }
  useEffect(()=>{
    fetchDropdown()
  },[])
  const handleFileSelect = (file) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      alert('Please upload a PNG, JPG, or WEBP image.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be under 10MB.');
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const removePhoto = (e) => {
    e.stopPropagation();
    setPhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
try {
  const payload = { ...formData, photo };
  const response = await post(Complaint_Create, payload);

  if (response?.message === "Complaint Created Successfully!") {
    toast.success(response.message);
    onSubmitSuccess?.(response.data || payload);
  } else {
    toast.error("Error while Storing");
  }
} catch (error) {
  console.log("error", error.response?.data || error);
  toast.error(error.response?.data?.message || "Error while Storing");
}
   
  };

  return (
    <div className="container py-2" style={{ maxWidth: '720px' }}>
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
        {/* Form Header */}
        <div className="pb-3 mb-4 border-bottom border-light">
          <div
            className="text-uppercase fw-bold mb-1"
            style={{ fontSize: '11px', letterSpacing: '0.06em', color: '#1f4232' }}
          >
            New Citizen Report
          </div>
          <h2 className="h4 fw-bold text-dark mb-1">Tell us what needs attention</h2>
          <p className="text-muted small mb-0">
            Provide clear location details so public works crews can respond quickly.
          </p>
        </div>

        {/* Complaint Form */}
        <form onSubmit={handleSubmit}>
          {/* Issue Title */}
          <div className="mb-4">
            <label htmlFor="title" className="form-label fw-semibold text-dark small">
              Issue Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Broken streetlight pole at Maple & 4th"
              className="form-control rounded-3 py-2 px-3 border-secondary-subtle"
            />
            {errors.title && (
              <div className='small text-danger'>
                {errors?.title}
              </div>
            )}
          </div>

          {/* Category & Priority Row */}
<div className="row g-3 mb-4">
  {/* Category Dropdown (using react-select) */}
  <div className="col-12 col-md-6">
    <label htmlFor="category" className="form-label fw-semibold text-dark small">
      Category
    </label>
    <Select
      inputId="category"
      name="category"
      options={Category_Options}
      // Find the matching { value, label } object so react-select displays it
      value={Category_Options.find((opt) => opt.value === formData.category) || null}
      // Extract selectedOption.value to keep formData.category as a string
      onChange={(selectedOption) =>
        setFormData((prev) => ({
          ...prev,
          category: selectedOption ? selectedOption.value : '',
        }))
      }
      placeholder="Select Category"
    />
  </div>

  {/* Segmented Priority Selector */}
  <div className="col-12 col-md-6">
    <label className="form-label fw-semibold text-dark small">Priority</label>
    <div
      className="d-flex p-1 rounded-3"
      style={{ backgroundColor: '#f1f2f0' }}
      role="group"
      aria-label="Priority Level"
    >
      {Priority_Option.map((level) => {
        // Access level.value and level.label instead of the whole object
        const isSelected = formData.priority === level.value;
        return (
          <button
            key={level.value}
            type="button"
            onClick={() => setFormData((prev) => ({ ...prev, priority: level.value }))}
            className={`btn btn-sm flex-fill rounded-2 py-1 fw-medium border-0 transition-all ${
              isSelected ? 'bg-white text-dark shadow-sm' : 'text-secondary bg-transparent'
            }`}
          >
            {level.label}
          </button>
        );
      })}
    </div>
  </div>
</div>


          {/* Location / Street Address */}
          <div className="mb-4">
            <label htmlFor="location" className="form-label fw-semibold text-dark small">
              Location / Street Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-secondary rounded-start-3">
                <i className="bi bi-geo-alt" />
              </span>
              <input
                type="text"
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="412 Maple Avenue, North District"
                className="form-control border-start-0 rounded-end-3 py-2 border-secondary-subtle"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label htmlFor="description" className="form-label fw-semibold text-dark small">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue, nearby landmarks, or any safety concerns..."
              className="form-control rounded-3 p-3 border-secondary-subtle"
            />
          </div>

          {/* Photo Upload (Optional) */}
          <div className="mb-4">
            <label className="form-label fw-semibold text-dark small">
              Photo Upload <span className="text-muted fw-normal">(Optional)</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              className="d-none"
              onChange={(e) => handleFileSelect(e.target.files[0])}
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className="rounded-4 p-4 text-center position-relative"
              style={{
                backgroundColor: isDragging ? '#e7f1eb' : '#f6f7f5',
                border: '1.5px dashed #cbd2cc',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
              }}
            >
              {photoPreview ? (
                <div className="position-relative d-inline-block">
                  <img
                    src={photoPreview}
                    alt="Complaint preview"
                    className="rounded-3 object-fit-cover border"
                    style={{ maxHeight: '160px' }}
                  />
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 m-1 d-flex align-items-center justify-content-center"
                    style={{ width: '26px', height: '26px' }}
                    title="Remove photo"
                  >
                    <i className="bi bi-x" />
                  </button>
                  <div className="small text-muted mt-2">{photo?.name}</div>
                </div>
              ) : (
                <div className="py-2">
                  <div
                    className="mx-auto mb-2 d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: '44px',
                      height: '44px',
                      backgroundColor: '#dcece2',
                      color: '#1f4232',
                    }}
                  >
                    <i className="bi bi-image fs-5" />
                  </div>
                  <div className="fw-semibold text-dark small">
                    Click to upload or drag and drop
                  </div>
                  <div className="text-muted" style={{ fontSize: '12px' }}>
                    PNG, JPG or WEBP up to 10MB
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer & Submit */}
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 pt-2">
            <div className="d-flex align-items-center gap-2 text-muted small">
              <i className="bi bi-shield-check text-success" />
              <span>Your report is shared with local public works</span>
            </div>

            <button
              type="submit"
              className="btn text-white d-inline-flex align-items-center justify-content-center gap-2 rounded-3 px-4 py-2 fw-medium small"
              style={{ backgroundColor: '#1f4232' }}
            >
              <span>Submit Complaint</span>
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Complaint_AddPage;