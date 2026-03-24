import React, { useState } from "react";
import { imagePath } from "../components/imagePath";
import Flag from "../assets/images/Flag.svg";
import Call from "../assets/images/call.svg";
import Mail from "../assets/images/mail.svg";
import Hand from "../assets/images/hand.svg";
import Location from "../assets/images/location.svg";
import { useInquiries } from "../admin/context/DataContext";
import { useToast } from "../admin/context/ToastContext";
import CountryDropdown from "./CountryDropdown";

const ContactForm = () => {
  const { addInquiry } = useInquiries();

  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    userType: "Individual",
    countryCode: "AE",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{7,15}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Map form data to backend format
      const inquiryData = {
        name: formData.fullName,
        email: formData.email,
        phone: `+${formData.countryCode} ${formData.phone}`,
        userType: formData.userType,
        countryCode: formData.countryCode,
        message: formData.message || "No message provided",
      };

      // Save inquiry to backend via DataContext
      await addInquiry(inquiryData);

      // Show success message
      setSubmitStatus("success");
      addToast("Your message has been sent successfully!", "success");

      // Reset form after successful submission
      setFormData({
        fullName: "",
        userType: "Individual",
        countryCode: "AE",
        phone: "",
        email: "",
        message: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
      addToast("Failed to send message. Please try again.", "error");

      // Hide error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-24 bg-gray-50" id="contactus">
      <div className="mx-auto px-6 xl:px-16">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
          <div
            className="space-y-12"
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <div>
              <h2 className="subheading w-full xl:w-[65%]">
                Signature Deals. <br /> Real Results.
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="shrink-0 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                  {imagePath.callIcon}
                </div>
                <a
                  href="tel:+971585332709"
                  className="text-lg text-primarygray font-medium"
                >
                  +971 58 533 2709
                </a>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="shrink-0 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                  <img src={Location} alt="" />
                </div>
                <span className="text-lg text-primarygray font-medium max-w-md">
                  Dubai, United Arab Emirates - Tecom, Damac Executive Heights,
                  Office 1802
                </span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="shrink-0 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                  {imagePath.emailIcon}
                </div>
                <span className="text-lg text-primarygray font-medium">
                  info@imza.ae
                </span>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <h2 className="subheading flex items-center gap-4">
              Contact our Experts
              <img src={Hand} alt="" />
            </h2>
            <p className="text-primarygray mb-8 font-medium">
              Excellence Professionalism Client First
            </p>

            {/* Success/Error Messages */}
            {/* {submitStatus === "success" && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0"
                >
                  <path
                    d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="flex-1">
                  Thank you! Your message has been sent successfully.
                </span>
              </div>
            )} */}

            {submitStatus === "error" && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0"
                >
                  <path
                    d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="flex-1">
                  Oops! Something went wrong. Please try again.
                </span>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="input-group">
                  <label>Full Name*</label>
                  <div className="relative">
                    <span className="absolute left-4 top-4 w-5 h-auto [&>svg]:w-5  [&>svg]:h-auto  text-gray-400">
                      {imagePath.userIcon}
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter Name"
                      className={`custom-input ${
                        errors.fullName ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div className="input-group">
                  <label>I am</label>
                  <div className="relative">
                    <span className="absolute left-4 top-4 w-5 h-5  [&>svg]:w-5  [&>svg]:h-auto text-gray-400">
                      {imagePath.userInfo}
                    </span>

                    <select
                      name="userType"
                      value={formData.userType}
                      onChange={handleChange}
                      className="custom-select pl-10! appearance-none "
                    >
                      <option>Individual</option>
                      <option>Buyer</option>
                      <option>Owner</option>
                      <option>Tenant</option>
                      <option>Agent</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="input-group">
                  <label>Phone Number*</label>

                  <div className="flex items-center w-full min-h-[50px] custom-input px-4! py-2!">
                    {/* Country */}
                    <CountryDropdown
                      selected={formData.countryCode}
                      onSelect={(code) =>
                        setFormData((prev) => ({ ...prev, countryCode: code }))
                      }
                    />

                    {/* <button
                      type="button"
                      className="flex items-center gap-2 pr-4 border-r border-gray-200"
                    >
                      <img
                        src={Flag}
                        alt="UAE"
                        className="w-5 h-4 object-cover rounded-sm"
                      />
                      <span className="text-gray-800">
                        {imagePath.downArrow}
                      </span>
                    </button> */}
                    {/* Phone Icon */}
                    <div className="pl-4 pr-2 text-gray-400">
                      {imagePath.callIcon}
                    </div>
                    {/* Input */}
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
                  <label>Email*</label>
                  <div className="relative">
                    <span className="absolute text-gray-400 left-4 top-4 w-5 h-5 [&>svg]:w-auto [&>svg]:h-5">
                      {imagePath.emailIcon}
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className={`custom-input ${
                        errors.email ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
              <div className="input-group">
                <label>Message</label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows="4"
                    className="custom-input resize-none pl-4!"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn2 bg-primary! w-full justify-center md:w-auto flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Get in Touch
                    {imagePath.rightArrow}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
