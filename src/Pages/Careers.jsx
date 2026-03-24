import React, { useState, useEffect } from "react";

import HeroImage from "../assets/images/teamdetails.png";
import { useNavigate } from "react-router-dom";

import Hand from "../assets/images/hand.svg";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import FullTeamImage from "../assets/images/fullteamimage.webp";
// import HappyFamily from "../assets/images/happyfamily.png";
import Member1 from "../assets/images/member1.png";
import Member2 from "../assets/images/member2.png";
import Member3 from "../assets/images/member3.png";

import { imagePath } from "../components/imagePath";
import { useJobs } from "../admin/context/DataContext";
import { useToast } from "../admin/context/ToastContext";
import CountryDropdown from "../components/CountryDropdown";

export default function Careers() {
  const [open, setOpen] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const { jobs, refreshJobs, applyForJob, loading } = useJobs();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    userType: "Individual",
    countryCode: "AE",
    phone: "",
    email: "",
    message: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    refreshJobs(true); // Fetch public jobs (is_active = true)
  }, [refreshJobs]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const handleOpenModal = (jobId) => {
    setSelectedJobId(jobId);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setCvFile(null);
    setSelectedJobId(null);
    setFormData({
      fullName: "",
      userType: "Individual",
      countryCode: "AE",
      phone: "",
      email: "",
      message: "",
    });
    setAgreed(false);

    // Reset the file input
    const fileInput = document.getElementById("cv-upload");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (
        file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        // Validate file size (5MB)
        if (file.size <= 5 * 1024 * 1024) {
          setCvFile(file);
        } else {
          addToast("File size must be less than 5MB", "error");
        }
      } else {
        addToast("Only PDF and Word documents are allowed", "error");
      }
    }
  };

  const handleDeleteFile = () => {
    setCvFile(null);
    // Reset the file input
    const fileInput = document.getElementById("cv-upload");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone) {
      addToast("Please fill in all required fields", "error");
      return;
    }

    if (!agreed) {
      addToast("Please agree to the privacy policy", "error");
      return;
    }

    const applicationData = new FormData();
    applicationData.append("job_id", selectedJobId);
    applicationData.append("full_name", formData.fullName);
    applicationData.append("email", formData.email);
    applicationData.append("phone", formData.phone);
    applicationData.append("country_code", formData.countryCode);
    applicationData.append("message", formData.message);

    if (cvFile) {
      applicationData.append("cv", cvFile);
    }

    try {
      await applyForJob(applicationData);
      addToast("Application submitted successfully!", "success");
      handleCloseModal();
    } catch {
      addToast("Failed to submit application. Please try again.", "error");
    }
  };

  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center! relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-[#0B1A22]/50"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Careers
        </h1>
      </section>

      <section className="currentopenings py-16 px-4">
        <div className=" mx-auto">
          <div className="text-center mb-12">
            <h2 className="subheading mb-1" data-aos="fade-up">
              Current Openings
            </h2>
            <p className="max-w-2xl leading-5 mx-auto" data-aos="fade-up">
              We always strive to make a positive difference in everything. If
              that's important to you Imza would be a good fit
            </p>
          </div>

          {/* Job Openings Table */}
          <div
            className="overflow-x-auto rounded-xl shadow-sm border border-gray-100"
            data-aos="fade-up"
          >
            <table className="w-full bg-[#F9FAFD] border-separate border-spacing-0">
              <thead className="bg-[#EFF2FB]">
                <tr>
                  <th className="px-6 py-4 md:py-6 text-left text-xl font-semibold text-gray-900 whitespace-nowrap border-b border-gray-200">
                    Job Positions
                  </th>
                  <th className="px-6 py-4 md:py-6 text-left text-xl font-semibold text-gray-900 whitespace-nowrap border-b border-gray-200">
                    Experience Level
                  </th>
                  <th className="px-6 py-4 md:py-6 text-left text-xl font-semibold text-gray-900 whitespace-nowrap border-b border-gray-200">
                    Location
                  </th>
                  <th className="px-6 py-4 md:py-6 text-left text-xl font-semibold text-gray-900 whitespace-nowrap border-b border-gray-200">
                    Workplace Type
                  </th>
                  <th className="sticky right-0 bg-[#EFF2FB] px-6 py-4 md:py-6 z-10 border-l border-b border-gray-200"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      Loading open positions...
                    </td>
                  </tr>
                ) : jobs.length > 0 ? (
                  jobs.map((job) => (
                    <tr
                      key={job.id}
                      className="group hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 md:py-6 text-lg font-medium text-[#0B1A22] whitespace-nowrap border-b border-gray-100">
                        {job.title}
                      </td>
                      <td className="px-6 py-4 md:py-6 text-lg text-gray-600 border-b border-gray-100">
                        {job.experience_level}
                      </td>
                      <td className="px-6 py-4 md:py-6 text-lg text-gray-600 border-b border-gray-100">
                        {job.location}
                      </td>
                      <td className="px-6 py-4 md:py-6 text-lg text-gray-600 border-b border-gray-100">
                        {job.workplace_type}
                      </td>
                      <td className="sticky right-0 bg-[#F9FAFD] group-hover:bg-gray-50 px-3 md:px-6 py-4 md:py-6 text-right z-10 shadow-[-12px_0_15px_-15px_rgba(0,0,0,0.1)] border-b border-l border-gray-100">
                        <button
                          className="btn text-sm! cursor-pointer py-3! whitespace-nowrap"
                          onClick={() => handleOpenModal(job.id)}
                        >
                          Apply Now
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      No current openings available. Please check back later.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="outcommitment pt-0! text-center">
        <div className="text-center max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="subheading mb-2" data-aos="fade-up">
              Let Our Team Be Your New Team!
            </h2>

            <p
              className="mb-5 mt-2 leading-8!"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="100"
              data-aos-easing="ease-out-cubic"
            >
              We don’t just sell homes we build futures. From empowering clients
              to developing industry experts, we’re always looking for motivated
              talent to join our high-performing team.
            </p>

            <div
              className="flex flex-row items-center justify-center gap-6"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              <button
                className="btn2 flex items-center gap-2 bg-primary!"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
                onClick={() => {
                  navigate("/contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Get in touch
                {imagePath.longRightArrow}
              </button>
              <button
                className="btn3 flex items-center gap-2"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
                onClick={() => {
                  window.location.href = "mailto:info@imza.ae";
                }}
              >
                info@imza.ae
                {imagePath.longRightArrow}
              </button>
            </div>
          </div>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 justify-end flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={handleCloseModal}
          />

          {/* Modal Box */}
          <div className="relative bg-gray-50 rounded-none w-full md:w-3/4 lg:w-1/2 flex items-center px-8 md:px-16 z-10 py-8 h-screen overflow-y-auto">
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 border border-gray-200 rounded-full p-2 cursor-pointer bg-white scale-75 hover:scale-90 transition-transform"
            >
              {imagePath.closeIcon}
            </button>
            <div className="mx-auto mt-4 w-full">
              <div className="gap-8 md:gap-16">
                <div>
                  <h2 className="subheading flex items-center gap-2 mb-1">
                    Ready to join Imza Team?
                    <img src={Hand} alt="" className="w-8 h-8" />
                  </h2>
                  <p className="text-primarygray mb-8 font-medium">
                    Excellence Professionalism Client First
                  </p>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="input-group">
                        <label className="mb-1 block">Full Name*</label>
                        <div className="relative">
                          <span className="absolute left-4 top-4 w-5 h-auto [&>svg]:w-5 [&>svg]:h-auto text-gray-400">
                            {imagePath.userIcon}
                          </span>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Enter Name"
                            className="custom-input pl-12!"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="input-group">
                        <label className="mb-1 block">Phone Number*</label>
                        <div className="flex items-center w-full min-h-[50px] custom-input px-4!">
                          {/* Country */}
                          <CountryDropdown
                            selected={formData.countryCode}
                            onSelect={(code) =>
                              setFormData((prev) => ({
                                ...prev,
                                countryCode: code,
                              }))
                            }
                          />

                          {/* Phone Icon */}
                          <div className="pl-4 pr-2 text-gray-400">
                            {imagePath.callIcon}
                          </div>

                          {/* Input */}
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter Number"
                            className="flex-1 h-full outline-none text-gray-900 font-medium! bg-transparent"
                            required
                          />
                        </div>
                      </div>
                      <div className="input-group">
                        <label className="mb-1 block">Email*</label>
                        <div className="relative">
                          <span className="absolute text-gray-400 left-4 top-3.5 w-5 h-5 [&>svg]:w-auto [&>svg]:h-5">
                            {imagePath.emailIcon}
                          </span>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Email Address"
                            className="custom-input pl-12!"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="input-group mb-6!">
                      <label className="mb-1 block">Message</label>
                      <div className="relative">
                        <textarea
                          placeholder="Enter Message"
                          rows="4"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          className="custom-input resize-none pl-4! pt-3!"
                        ></textarea>
                      </div>
                    </div>

                    <div className="uploadcv">
                      <div className="relative text-sm">
                        <input
                          type="file"
                          id="cv-upload"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="cv-upload"
                          className="custom-input pl-4! cursor-pointer flex items-center gap-3 text-primarygray! [&>svg]:text-primary"
                        >
                          {imagePath.attachIcon}
                          {cvFile ? cvFile.name : "Upload your CV"}
                        </label>
                      </div>
                      {cvFile && (
                        <div className="mt-2 text-sm text-primarygray flex items-center gap-2">
                          <span>Selected: {cvFile.name}</span>
                          <button
                            type="button"
                            onClick={handleDeleteFile}
                            className="text-red-600 hover:text-red-700 cursor-pointer flex items-center"
                          >
                            {imagePath.deleteIcon}
                          </button>
                        </div>
                      )}
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="h-4 w-4 mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <span className="text-base text-gray-700">
                        I have read the privacy policy and consent to the
                        processing of my data for the purpose of handling my
                        enquiry.
                      </span>
                    </label>

                    <button className="btn2 bg-primary! w-full justify-center md:w-auto flex items-center gap-2">
                      Submit
                      {imagePath.longRightArrow}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
