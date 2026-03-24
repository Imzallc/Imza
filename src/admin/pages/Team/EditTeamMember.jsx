import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTeam } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import ImageUpload from "../../components/ImageUpload";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const EditTeamMember = () => {
  const { id } = useParams();
  const { getTeamMemberById, updateTeamMember, loading, refreshTeamMembers } =
    useTeam();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    mobile: "",
    industry_experience: "",
    description: "",
    image: "",
    action: false,
  });
  const [errors, setErrors] = useState({});
  // Remove local loading state

  useEffect(() => {
    if (loading) return; // Wait for data to load

    const member = getTeamMemberById(id);
    if (member) {
      setFormData({
        name: member.name,
        role: member.role,
        email: member.email,
        mobile: member.mobile || "",
        industry_experience: member.industry_experience || "",
        description: member.description || "",
        image: member.image,
        action: member.action || false,
      });
    } else {
      navigate("/admin/team");
    }
  }, [id, getTeamMemberById, navigate, loading]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.role.trim()) newErrors.role = "Role is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.image) newErrors.image = "Image is required";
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

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      await updateTeamMember(id, data);
      await refreshTeamMembers(); // Refresh data after update
      addToast("Team member updated successfully!", "success");
      // navigate("/admin/team");
    } catch (error) {
      console.error("Error updating team member:", error);
      addToast("Failed to update team member. Please try again.", "error");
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
    <div className="space-y-4">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Team Member</h1>
        <p className="text-gray-600 mt-1">Update team member information</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role/Position *
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.role ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., Real Estate Professional"
              />
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., john@imza.ae"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., +971 50 123 4567"
              />
            </div>

            {/* Industry Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry Experience
              </label>
              <input
                type="text"
                name="industry_experience"
                value={formData.industry_experience}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 5 Years"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-12">
            {/* Description */}
            <div className="md:w-[80%]">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <div className="h-52 mb-12">
                <ReactQuill
                  theme="snow"
                  value={formData.description}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, description: value }))
                  }
                  className="h-full"
                  modules={{
                    toolbar: [
                      [{ header: [1, 2, 3, 4, 5, 6, false] }],
                      ["bold", "italic", "underline", "strike", "blockquote"],
                      [
                        { list: "ordered" },
                        { list: "bullet" },
                        { indent: "-1" },
                        { indent: "+1" },
                      ],
                      ["link", "clean"],
                    ],
                  }}
                />
              </div>
            </div>
            <div className="md:w-[20%] h-full">
              {/* Image Upload */}
              <ImageUpload
                value={formData.image}
                onChange={(value) => {
                  setFormData((prev) => ({ ...prev, image: value }));
                  if (errors.image) {
                    setErrors((prev) => ({ ...prev, image: "" }));
                  }
                }}
                error={errors.image}
                label="Profile Image"
              />
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate("/admin/team")}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Update Team Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTeamMember;
