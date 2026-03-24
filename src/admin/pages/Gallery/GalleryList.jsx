import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { useGallery } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { imagePath } from "../../../components/imagePath";
import { getImageUrl } from "../../../utils/imageUtils";

const GalleryList = () => {
  const {
    gallery,
    addGalleryImage,
    deleteGalleryImage,
    refreshGallery,
    loading,
  } = useGallery();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [fileErrors, setFileErrors] = useState({});

  const fileInputRef = useRef(null);

  React.useEffect(() => {
    refreshGallery();
  }, [refreshGallery]);

  const validateFile = (file) => {
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

    if (!validTypes.includes(file.type)) {
      return "Invalid format. Only PDF, PNG or JPG are allowed."; // Keeping PDF in text as per design image, though we only accept images really? Design said "pdf, png or jpg". Let's stick to images for gallery but message can mirror provided design.
    }
    if (file.size > MAX_SIZE) {
      return "File size must be less than 5MB";
    }
    return null;
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    addFiles(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = Array.from(e.dataTransfer.files || []);
    addFiles(files);
  };

  const addFiles = (files) => {
    const currentCount = selectedFiles.length;
    const remainingSlots = 10 - currentCount;

    if (remainingSlots <= 0) {
      addToast("You can only upload up to 10 images at a time.", "error");
      return;
    }

    const filesToAdd = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      addToast(`Only ${remainingSlots} more image(s) can be added.`, "warning");
    }

    const newFiles = [];
    const newErrors = { ...fileErrors };

    filesToAdd.forEach((file) => {
      // Check for duplicates
      if (
        selectedFiles.some((f) => f.name === file.name && f.size === file.size)
      ) {
        return;
      }

      const error = validateFile(file);
      if (error) {
        newErrors[file.name] = error;
      }
      newFiles.push(file);
    });

    setFileErrors(newErrors);
    setSelectedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (fileName) => {
    setSelectedFiles((prev) => prev.filter((f) => f.name !== fileName));
    const newErrors = { ...fileErrors };
    delete newErrors[fileName];
    setFileErrors(newErrors);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    // Filter out invalid files
    const validFiles = selectedFiles.filter((f) => !fileErrors[f.name]);

    if (validFiles.length === 0) {
      addToast("Please select valid images to upload", "error");
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      validFiles.forEach((file) => {
        formData.append("images", file);
      });
      // formData.append("title", "Gallery Image"); // Backend handles defaults

      await addGalleryImage(formData);
      addToast(
        `${validFiles.length} image(s) uploaded successfully`,
        "success",
      );
      setIsModalOpen(false);
      setSelectedFiles([]);
      setFileErrors({});
    } catch (error) {
      console.error("Upload error:", error);
      addToast("Failed to upload images", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteGalleryImage(id);
      addToast("Image deleted successfully", "success");
      setDeleteConfirm(null);
    } catch (error) {
      console.error("Delete error:", error);
      addToast("Failed to delete image", "error");
    }
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold! text-gray-900 inter-font mb-0">
            Gallery
          </h1>
          <p className="text-gray-600 mt-0">Manage your gallery images</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-6 py-3 rounded-none hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
        >
          <span>+</span> Add Image
        </button>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : gallery.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No images found</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-primary hover:underline mt-2 inline-block"
            >
              Add your first image
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="group relative h-48 rounded-lg overflow-hidden border border-gray-200 shadow-sm"
              >
                <img
                  src={getImageUrl(item.image)}
                  alt={item.title || "Gallery Image"}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => setDeleteConfirm(item.id)}
                    className="p-2 bg-white rounded-full text-red-600 hover:text-red-700 hover:bg-gray-100 transition-colors"
                    title="Delete Image"
                  >
                    {imagePath.deleteIcon}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-500/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl relative overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsModalOpen(false);
                setSelectedFiles([]);
                setFileErrors({});
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="p-8">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 16V8M12 8L15 11M12 8L9 11"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 16H16"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 15C3 17.8284 3 19.2426 3.87868 20.1213C4.75736 21 6.17157 21 9 21H15C17.8284 21 19.2426 21 20.1213 20.1213C21 19.2426 21 17.8284 21 15"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 3C7.02944 3 3 7.02944 3 12"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M21 12C21 7.02944 16.9706 3 12 3"
                      stroke="#4F46E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Upload files
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Files must be in pdf, png or jpg format.
                </p>
              </div>

              {/* Drag & Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center mb-6 hover:bg-gray-50 transition-colors"
              >
                <p className="text-sm text-gray-600 mb-1">
                  Drag & drop your file(s) here or
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-blue-600 font-semibold hover:underline text-sm"
                >
                  browse
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,image/jpg,image/webp" // Restricted to images as this is gallery
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              {/* File List */}
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                {selectedFiles.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-3 py-2"
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 text-gray-400">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 4C4 2.89543 4.89543 2 6 2H10L14 6V16C14 17.1046 13.1046 18 12 18H6C4.89543 18 4 17.1046 4 16V4Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 2V6H14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* Name & Progress/Error */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium text-gray-700 truncate">
                          {file.name}
                        </p>
                        {!fileErrors[file.name] && (
                          <span className="text-xs text-gray-500">100%</span>
                        )}
                      </div>

                      {fileErrors[file.name] ? (
                        <p className="text-xs text-red-500 font-medium">
                          {fileErrors[file.name]}
                        </p>
                      ) : (
                        <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: "100%" }}
                          ></div>
                        </div>
                      )}
                    </div>

                    {/* Remove Action */}
                    <button
                      onClick={() => removeFile(file.name)}
                      className="flex-shrink-0 text-gray-400 hover:text-gray-600 p-1"
                    >
                      <span className="sr-only">Remove</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {selectedFiles.length > 0 && (
                <div className="mt-8 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      setSelectedFiles([]);
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    disabled={uploading}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={
                      uploading ||
                      selectedFiles.every((f) => fileErrors[f.name])
                    }
                    className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {uploading ? "Uploading..." : "Upload files"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-gray-500/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Image
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this image?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryList;
