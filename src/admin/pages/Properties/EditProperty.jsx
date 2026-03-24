import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProperties } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import ImageUpload from "../../components/ImageUpload";
import { getImageUrl } from "../../../utils/imageUtils";

const PROPERTY_TYPES = [
  "Apartments",
  "Duplexes",
  "Villa",
  "Townhouse",
  "Penthouse",
];
const MAX_GALLERY = 4;

const EditProperty = () => {
  const { id } = useParams();
  const { getPropertyById, updateProperty, loading } = useProperties();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const galleryInputRef = useRef();

  const [formData, setFormData] = useState({
    title: "",
    types: [],
    address: "",
    price: "",
    description: "",
    starting_price: "",
    handover_date: "",
    total_area: "",
    property_type: "",
    location_name: "",
    map_lat: "",
    map_lng: "",
    key_highlights: [""],
    brochure_url: "",
    is_verified: false,
  });

  // Hero image: can be a string (existing URL) or a File object (newly selected)
  const [heroImage, setHeroImage] = useState("");
  const [heroMobileImage, setHeroMobileImage] = useState("");

  // Existing gallery (URLs from DB) + new file additions
  const [existingGallery, setExistingGallery] = useState([]); // string URLs
  const [newGalleryFiles, setNewGalleryFiles] = useState([]); // File objects
  const [newGalleryPreviews, setNewGalleryPreviews] = useState([]); // Object URLs
  const newGalleryPreviewsRef = useRef([]); // For cleanup

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (loading) return;
    const property = getPropertyById(id);
    if (property) {
      setFormData({
        title: property.title || "",
        types: property.types || [],
        address: property.address || "",
        price: property.price || "",
        description: property.description || "",
        starting_price: property.starting_price || "",
        handover_date: property.handover_date || "",
        total_area: property.total_area || "",
        property_type: property.property_type || "",
        location_name: property.location_name || "",
        map_lat: property.map_lat || "",
        map_lng: property.map_lng || "",
        key_highlights:
          property.key_highlights && property.key_highlights.length
            ? property.key_highlights
            : [""],
        brochure_url: property.brochure_url || "",
        is_verified:
          property.is_verified === 1 ||
          property.is_verified === true ||
          property.is_verified === "true"
            ? true
            : false,
      });
      setHeroImage(property.image || "");
      setHeroMobileImage(property.mobile_image || "");
      setExistingGallery(property.gallery_images || []);
    } else {
      navigate("/admin/properties");
    }
  }, [id, getPropertyById, navigate, loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleTypeToggle = (type) => {
    setFormData((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
    if (errors.types) setErrors((prev) => ({ ...prev, types: "" }));
  };

  const handleHeroImage = (file) => {
    setHeroImage(file);
    if (errors.image) setErrors((prev) => ({ ...prev, image: "" }));
  };

  const handleHeroMobileImage = (file) => {
    setHeroMobileImage(file);
  };

  const totalGalleryCount = existingGallery.length + newGalleryFiles.length;

  const handleGalleryImages = (e) => {
    const files = Array.from(e.target.files);
    const remaining = MAX_GALLERY - totalGalleryCount;
    const toAdd = files.slice(0, remaining);
    setNewGalleryFiles((prev) => [...prev, ...toAdd]);
    const previews = toAdd.map((file) => URL.createObjectURL(file));
    setNewGalleryPreviews((prev) => {
      const next = [...prev, ...previews];
      newGalleryPreviewsRef.current = next;
      return next;
    });
    e.target.value = "";
  };

  useEffect(() => {
    return () => {
      newGalleryPreviewsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const removeExistingGallery = (index) => {
    setExistingGallery((prev) => prev.filter((_, i) => i !== index));
  };

  const removeNewGallery = (index) => {
    setNewGalleryFiles((prev) => prev.filter((_, i) => i !== index));
    // Revoke object URL to prevent memory leaks
    if (newGalleryPreviews[index]) {
      URL.revokeObjectURL(newGalleryPreviews[index]);
    }
    setNewGalleryPreviews((prev) => {
      const next = prev.filter((_, i) => i !== index);
      newGalleryPreviewsRef.current = next;
      return next;
    });
  };

  const handleHighlightChange = (index, value) => {
    const updated = [...formData.key_highlights];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, key_highlights: updated }));
  };

  const addHighlight = () => {
    if (formData.key_highlights.length < 10) {
      setFormData((prev) => ({
        ...prev,
        key_highlights: [...prev.key_highlights, ""],
      }));
    }
  };

  const removeHighlight = (index) => {
    const updated = formData.key_highlights.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      key_highlights: updated.length ? updated : [""],
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (formData.types.length === 0)
      newErrors.types = "Select at least one type";
    if (!formData.address.trim()) newErrors.address = "Heading is required";
    if (!formData.price.trim()) newErrors.price = "Price is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      addToast("Please fill in all required fields", "error");
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("types", JSON.stringify(formData.types));
      data.append("address", formData.address);
      data.append("price", formData.price);
      data.append("description", formData.description);
      data.append("starting_price", formData.starting_price);
      data.append("handover_date", formData.handover_date);
      data.append("total_area", formData.total_area);
      data.append("property_type", formData.property_type);
      data.append("location_name", formData.location_name);
      data.append("map_lat", formData.map_lat);
      data.append("map_lng", formData.map_lng);
      data.append(
        "key_highlights",
        JSON.stringify(formData.key_highlights.filter((h) => h.trim())),
      );
      data.append("brochure_url", formData.brochure_url);
      data.append("is_verified", formData.is_verified);

      // Hero image
      if (heroImage instanceof File) {
        data.append("image", heroImage);
      }

      // Hero Mobile image
      if (heroMobileImage instanceof File) {
        data.append("mobile_image", heroMobileImage);
      }

      // Gallery: send existing URLs as JSON + new file uploads
      if (newGalleryFiles.length > 0) {
        newGalleryFiles.forEach((file) => data.append("gallery_images", file));
      } else {
        // No new uploads — pass existing URLs so the backend keeps them
        data.append("gallery_images", JSON.stringify(existingGallery));
      }

      await updateProperty(id, data);
      addToast("Property updated successfully!", "success");
      navigate("/admin/properties");
    } catch (error) {
      console.error("Error updating property:", error);
      addToast("Failed to update property. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Property</h1>
        <p className="text-gray-600 mt-1">Update property information</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ---- BASIC INFO ---- */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-5">
          <div className="flex justify-between items-center border-b pb-2 border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Basic Information
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">
                Verified
              </span>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    is_verified: !prev.is_verified,
                  }))
                }
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  formData.is_verified ? "bg-primary" : "bg-gray-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    formData.is_verified ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Property Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${errors.title ? "border-red-500" : "border-gray-300"}`}
              placeholder="e.g., Valo - Creek Harbour"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Property Types *
            </label>
            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleTypeToggle(type)}
                  className={`px-4 py-1.5 rounded-lg border transition-colors cursor-pointer text-sm ${formData.types.includes(type) ? "bg-primary text-white border-primary" : "bg-white text-gray-700 border-gray-300 hover:border-primary"}`}
                >
                  {type}
                </button>
              ))}
            </div>
            {errors.types && (
              <p className="text-red-500 text-sm mt-1">{errors.types}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Heading *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${errors.address ? "border-red-500" : "border-gray-300"}`}
              placeholder="e.g., Creek Harbour, Dubai"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Display Price *
            </label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${errors.price ? "border-red-500" : "border-gray-300"}`}
              placeholder="e.g., Starting From 3.2M"
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">{errors.price}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Describe the property..."
            />
          </div>
        </div>

        {/* ---- STATS ---- */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200">
            Project Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Starting Price (AED)
              </label>
              <input
                type="text"
                name="starting_price"
                value={formData.starting_price}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., AED 3,500/sq.ft"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Handover Date
              </label>
              <input
                type="text"
                name="handover_date"
                value={formData.handover_date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Q3 2028"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Area
              </label>
              <input
                type="text"
                name="total_area"
                value={formData.total_area}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 11,587 sqft"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Type
              </label>
              <input
                type="text"
                name="property_type"
                value={formData.property_type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Office Space"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location Name
              </label>
              <input
                type="text"
                name="location_name"
                value={formData.location_name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Dubai Maritime City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brochure URL
              </label>
              <input
                type="text"
                name="brochure_url"
                value={formData.brochure_url}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        {/* ---- MAP ---- */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200">
            Map Location
          </h2>
          <p className="text-sm text-gray-500">
            Enter the GPS coordinates of the property location.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                name="map_lat"
                value={formData.map_lat}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 25.2048"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                name="map_lng"
                value={formData.map_lng}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 55.2708"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUpload
              value={heroImage}
              onChange={handleHeroImage}
              label="Hero Image"
              error={errors.image}
            />
            <ImageUpload
              value={heroMobileImage}
              onChange={handleHeroMobileImage}
              label="Hero Mobile Image"
            />
          </div>
        </div>

        {/* ---- GALLERY IMAGES ---- */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200">
            Project Gallery{" "}
            <span className="text-sm text-gray-500">
              (max {MAX_GALLERY} images)
            </span>
          </h2>

          {/* Existing gallery */}
          {existingGallery.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-2">Current Images:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {existingGallery.map((url, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={getImageUrl(url)}
                      alt={`Gallery ${i + 1}`}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingGallery(i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New gallery uploads */}
          {newGalleryPreviews.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-2">
                New Images to Upload:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {newGalleryPreviews.map((src, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={src}
                      alt={`New ${i + 1}`}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewGallery(i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {totalGalleryCount < MAX_GALLERY && (
            <div>
              <input
                type="file"
                ref={galleryInputRef}
                accept="image/*"
                multiple
                onChange={handleGalleryImages}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => galleryInputRef.current.click()}
                className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary hover:text-primary transition-colors text-sm"
              >
                + Add Images ({totalGalleryCount}/{MAX_GALLERY})
              </button>
            </div>
          )}
        </div>

        {/* ---- KEY HIGHLIGHTS ---- */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 border-gray-200">
            Key Highlights
          </h2>
          <div className="space-y-2">
            {formData.key_highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={h}
                  onChange={(e) => handleHighlightChange(i, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={`Highlight ${i + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeHighlight(i)}
                  className="text-red-400 hover:text-red-600 px-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          {formData.key_highlights.length < 10 && (
            <button
              type="button"
              onClick={addHighlight}
              className="text-sm text-primary hover:underline"
            >
              + Add Highlight
            </button>
          )}
        </div>

        {/* ---- ACTIONS ---- */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/properties")}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting ? "Saving..." : "Update Property"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProperty;
