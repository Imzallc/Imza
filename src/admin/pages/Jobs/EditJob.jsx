import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useJobs } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { imagePath } from "../../../components/imagePath";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getJobById,
    updateJob,
    refreshJobs,
    loading: jobsLoading,
  } = useJobs();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    workplace_type: "Onsite",
    experience_level: "Entry Level",
    description: "",
    is_active: true,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // If jobs are not loaded yet (or empty), refresh them
    if (!jobsLoading) {
      const job = getJobById(id);
      if (job) {
        setFormData({
          title: job.title,
          location: job.location,
          workplace_type: job.workplace_type,
          experience_level: job.experience_level,
          description: job.description,
          is_active: Boolean(job.is_active),
        });
      }
      // If job is not found AND we are not loading, we might want to redirect.
      // But let's be careful not to redirect prematurely if `jobs` array is just empty due to refresh lag.
      // For now, let's just attempt to load form data.
    } else {
      // If loading, we wait.
    }

    // Trigger a refresh if we mount and don't find the job, just in case.
    if (!jobsLoading && !getJobById(id)) {
      refreshJobs();
    }
  }, [id, getJobById, jobsLoading, refreshJobs]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = "Job title is required";
    if (!formData.location) newErrors.location = "Location is required";
    if (!formData.description)
      newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await updateJob(id, formData);
      addToast("Job updated successfully", "success");
      navigate("/admin/jobs");
    } catch (error) {
      console.error(error);
      addToast("Failed to update job", "error");
    } finally {
      setLoading(false);
    }
  };

  if (jobsLoading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading job details...
      </div>
    );
  }

  return (
    <div className=" space-y-0">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold! text-gray-900 inter-font mb-0!">
            Edit Job
          </h1>
          <p className="text-gray-600">Update job details</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.title ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="e.g. Senior Real Estate Agent"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className={`w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.location ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g. Dubai, UAE"
              />
              {errors.location && (
                <p className="text-red-500 text-sm mt-1">{errors.location}</p>
              )}
            </div>

            {/* Workplace Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Workplace Type
              </label>
              <select
                value={formData.workplace_type}
                onChange={(e) =>
                  setFormData({ ...formData, workplace_type: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 bg-white"
              >
                <option value="Onsite">Onsite</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience Level
              </label>
              <select
                value={formData.experience_level}
                onChange={(e) =>
                  setFormData({ ...formData, experience_level: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 bg-white"
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Director">Director</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <div className="flex items-center space-x-4 mt-2">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="is_active"
                    checked={formData.is_active === true}
                    onChange={() =>
                      setFormData({ ...formData, is_active: true })
                    }
                    className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                  />
                  <span className="ml-2 text-gray-700">Active</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="is_active"
                    checked={formData.is_active === false}
                    onChange={() =>
                      setFormData({ ...formData, is_active: false })
                    }
                    className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                  />
                  <span className="ml-2 text-gray-700">Inactive</span>
                </label>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Description *
            </label>
            <div className="h-48 mb-12">
              <ReactQuill
                theme="snow"
                value={formData.description}
                onChange={(value) =>
                  setFormData({ ...formData, description: value })
                }
                className="h-full"
              />
            </div>
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin/jobs")}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Update Job" : "Update Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
