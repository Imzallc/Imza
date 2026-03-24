import React, { useState } from "react";
import { imagePath } from "./imagePath";
import CountryDropdown from "./CountryDropdown";
import Member2 from "../assets/images/team2.png";
import { useInquiries } from "../admin/context/DataContext";
import { useToast } from "../admin/context/ToastContext";

const RegisterInterestModal = ({
  isOpen,
  onClose,
  onSuccess,
  title = "Register Your Interest!",
}) => {
  const { addInquiry } = useInquiries();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    countryCode: "AE",
    phone: "",
    userType: "Individual",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleCloseModal = () => {
    onClose();
    // Reset form when closing
    setFormData({
      fullName: "",
      email: "",
      countryCode: "AE",
      phone: "",
      userType: "Individual",
    });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{7,15}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const inquiryData = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: `User Type: ${formData.userType} - ${title}`,
      };

      await addInquiry(inquiryData);
      addToast("Your inquiry has been submitted successfully!", "success");

      if (onSuccess) {
        onSuccess();
      }

      handleCloseModal();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      addToast("Failed to submit inquiry. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 justify-center items-center flex">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={handleCloseModal}
      />

      {/* Modal Box */}
      <div className="relative bg-gray-50 rounded-lg w-full max-w-5xl mx-4 px-7 lg:px-12 pb-6 lg:pb-0 pt-10 z-10 max-h-[90vh] overflow-y-auto border-0 focus:outline-none">
        <button
          onClick={handleCloseModal}
          className="absolute top-4 right-4 p-2 text-gray-800 hover:text-gray-600 cursor-pointer transition-colors"
        >
          {imagePath.closeIcon}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6">
          {/* Left Side - Form */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-normal text-black mb-5">
              {title}
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="mb-1 block text-base font-medium text-gray-700">
                  Full Name <span className="text-black">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter Name"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                    errors.fullName ? "border-red-500" : "border-gray-200"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="input-group">
                <label className="mb-1 block text-base font-medium text-gray-700">
                  Email <span className="text-black">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                    errors.email ? "border-red-500" : "border-gray-200"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div className="input-group">
                <label className="mb-1 block text-base font-medium text-gray-700">
                  Phone*
                </label>
                <div className="flex items-center w-full min-h-[50px] custom-input px-4! py-2!">
                  <CountryDropdown
                    selected={formData.countryCode}
                    onSelect={(code) =>
                      setFormData((prev) => ({ ...prev, countryCode: code }))
                    }
                  />
                  <div className="pl-4 pr-2 text-gray-400">
                    {imagePath.callIcon}
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter Number"
                    className={`flex-1 h-full outline-none text-gray-900 font-medium! ${
                      errors.phone ? "border-red-500" : ""
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div className="input-group">
                <label className="mb-1 block text-base font-medium text-gray-700">
                  I am
                </label>
                <div className="relative">
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors cursor-pointer"
                  >
                    <option>Individual</option>
                    <option>Buyer</option>
                    <option>Owner</option>
                    <option>Tenant</option>
                    <option>Agent</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    {imagePath.downArrow}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full btn2 flex items-center justify-center gap-2 bg-primary! font-normal! my-8! ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {title ? title : "REQUEST A CALL BACK"}
                {isSubmitting ? "SUBMITTING..." : ""}

                {!isSubmitting && imagePath.longRightArrow}
              </button>

              <p className="text-center text-gray-600 flex items-center gap-2 justify-center">
                Or connect with us on{" "}
                <a
                  href="https://wa.me/971521636027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-1"
                >
                  {imagePath.whatsappIcon}
                  WhatsApp
                </a>
              </p>
            </form>
          </div>

          {/* Right Side - Image */}
          <div className="hidden lg:flex items-center justify-center">
            <img
              src={Member2}
              alt="Real Estate Agent"
              className="w-full h-auto object-contain max-h-[600px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterInterestModal;
