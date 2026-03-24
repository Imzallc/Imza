import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { propertyService } from "../services/dataService";
import { imagePath } from "../components/imagePath";
import { getImageUrl } from "../utils/imageUtils";
import Flag from "../assets/images/Flag.svg";
import Verified from "../assets/images/verified.svg";
import ContactForm from "../components/ContactForm";
import RegisterInterestModal from "../components/RegisterInterestModal";

// Use global utility for image resolution
const resolveImage = (url) => getImageUrl(url);

// Helper: build Google Maps embed URL from lat/lng
const buildMapSrc = (lat, lng) => {
  // Check if lat/lng exist and are valid numbers
  if (lat && lng && !isNaN(parseFloat(lat)) && !isNaN(parseFloat(lng))) {
    // Dynamic coordinate-based embed without needing an API key
    return `https://maps.google.com/maps?q=${lat},${lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }
  // Default fallback to Imza Premium Properties L.L.C as requested by user
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1043.626482178536!2d55.17210426446621!3d25.095514216767107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b03fa704a41%3A0xb2511b61b75eefc9!2sImza%20Premium%20Properties%20L.L.C!5e0!3m2!1sen!2sin!4v1771694456606!5m2!1sen!2sin`;
};

export const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Register Your Interest!");
  const [onSuccessAction, setOnSuccessAction] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const data = await propertyService.getById(id);
        setProperty(data);
      } catch (err) {
        console.error("Failed to fetch property:", err);
        setError("Property not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? -1 : index);
  };

  const handleDownloadClick = () => {
    setModalTitle("Download Brochure");
    setOnSuccessAction(() => () => {
      // Small delay to ensure success toast is seen before opening PDF
      setTimeout(() => {
        if (property?.brochure_url) {
          const url = resolveImage(property.brochure_url);
          const fileName =
            property.brochure_url.split("/").pop() || "brochure.pdf";

          // Use fetch to get the file and create a blob to force download
          fetch(url)
            .then((response) => response.blob())
            .then((blob) => {
              const blobUrl = window.URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = blobUrl;
              link.setAttribute("download", fileName);
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              window.URL.revokeObjectURL(blobUrl);
            })
            .catch((err) => {
              console.error("Download failed:", err);
              // Fallback to direct link if fetch fails (e.g. CORS)
              const link = document.createElement("a");
              link.href = url;
              link.setAttribute("download", fileName);
              link.click();
            });
        }
      }, 1000);
    });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalTitle("Register Your Interest!");
    setOnSuccessAction(null);
    setModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-2xl text-gray-400 mb-4">Property not found</p>
          <button
            onClick={() => navigate("/projects")}
            className="btn2 bg-primary!"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const heroImage = resolveImage(property.image);
  const galleryImages = Array.isArray(property.gallery_images)
    ? property.gallery_images
    : [];
  const keyHighlights = Array.isArray(property.key_highlights)
    ? property.key_highlights.filter(Boolean)
    : [];

  const stats = [
    property.starting_price && {
      icon: imagePath.walletIcon,
      value: property.starting_price,
      label: "Starting Price",
    },
    property.handover_date && {
      icon: imagePath.handoverIcon,
      value: property.handover_date,
      label: "Handover Date",
    },
    property.total_area && {
      icon: imagePath.areaIcon,
      value: property.total_area,
      label: "Total Area",
    },
    property.property_type && {
      icon: imagePath.buildingIcon,
      value: property.property_type,
      label: "Property Type",
    },
    property.location_name && {
      icon: imagePath.locationIcon,
      value: property.location_name,
      label: "Location",
    },
  ].filter(Boolean);

  return (
    <div className="services_page">
      {/* ---- HERO ---- */}
      <section className="herosection h-[300px] lg:h-[660px] relative flex items-end pb-10 md:pb-0 md:items-center justify-center overflow-hidden">
        <picture className="absolute inset-0 w-full h-full">
          <source
            media="(max-width: 767px)"
            srcSet={
              property.mobile_image
                ? resolveImage(property.mobile_image)
                : heroImage
            }
          />
          <img
            src={heroImage}
            alt={property.title}
            className="w-full h-full object-cover object-center lg:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-black/60"></div>
        <h1
          className="text-4xl lg:text-[60px] text-center! text-white font-medium z-10"
          data-aos="fade-up"
        >
          {property.title}
        </h1>
        {property.is_verified ? (
          <img
            src={Verified}
            alt="Verified"
            className="w-14 md:w-24 h-auto absolute bottom-10 right-10"
          />
        ) : null}
      </section>

      {/* ---- DESCRIPTION + STATS ---- */}
      <section className="detailsection py-12 md:py-20 bg-gray-50">
        <div className="mx-auto px-6 xl:px-16">
          <div className="text-center pb-16">
            <h2
              className="subheading font-normal! text-center mb-5"
              data-aos="fade-up"
            >
              {property.address}
            </h2>
            {/* {console.log(property)} */}
            {property.description && (
              <div
                className="space-y-0 text-primarygray font-normal text-xl leading-relaxed mb-4 lg:mb-8"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {property.description.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <button
                onClick={handleDownloadClick}
                disabled={
                  !property?.brochure_url?.toLowerCase().endsWith(".pdf")
                }
                className={`btn2 bg-primary! flex items-center gap-2 w-full sm:w-auto justify-center ${
                  !property?.brochure_url?.toLowerCase().endsWith(".pdf")
                    ? "opacity-50 cursor-not-allowed pointer-events-none"
                    : ""
                }`}
              >
                DOWNLOAD BROCHURE
                {imagePath.longRightArrow}
              </button>
              <button
                onClick={() => {
                  navigate(`/contact`, {
                    state: { property },
                  });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="btn3 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                ENQUIRY NOW
                {imagePath.longRightArrow}
              </button>
            </div>
          </div>

          {/* Stats bar */}
          {stats.length > 0 && (
            <div
              className="border border-gray-200 rounded-lg p-6 px-9 mb-0 bg-white"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="mx-auto py-6">
                <div
                  className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-${Math.min(stats.length, 5)} gap-6 lg:gap-8 
                  md:divide-x md:divide-gray-200`}
                >
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                      data-aos="fade-up"
                      data-aos-duration="600"
                      data-aos-delay={index * 100}
                    >
                      <div className="w-12 h-12 flex items-center justify-center">
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-xl font-semibold text-primary">
                          {stat.value}
                        </p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---- PROJECT GALLERY ---- */}
      {galleryImages.length > 0 && (
        <section className="projectgallary py-16 lg:py-24">
          <div className="mx-auto">
            <h2 className="subheading mb-8 text-center">Project Gallery</h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {galleryImages.slice(0, 5).map((imgUrl, index) => {
                // Layout: first image is wide, rest fill in
                let colClass = "md:col-span-6";
                if (galleryImages.length === 1) colClass = "md:col-span-12";
                else if (index === 0 && galleryImages.length >= 2)
                  colClass = "md:col-span-7";
                else if (index === 1 && galleryImages.length >= 2)
                  colClass = "md:col-span-5";

                return (
                  <div
                    key={index}
                    className={`${colClass} h-[300px] md:h-[400px] lg:h-[600px] overflow-hidden`}
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={index * 100}
                  >
                    <img
                      src={resolveImage(imgUrl)}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ---- LOCATION + KEY HIGHLIGHTS ---- */}
      <section className="py-0 lg:py-0 bg-gray-50">
        <div className="mx-auto px-0 xl:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div data-aos="fade-right" data-aos-duration="600">
              <div className="w-full h-[500px] overflow-hidden">
                <iframe
                  title="Property Location"
                  src={buildMapSrc(property.map_lat, property.map_lng)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Key Highlights */}
            <div
              data-aos="fade-left"
              data-aos-duration="600"
              className="py-16 px-6 xl:px-12"
            >
              <h2 className="subheading mb-6 font-normal">Key Highlights</h2>
              {keyHighlights.length > 0 ? (
                <ul className="space-y-6">
                  {keyHighlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-base lg:text-lg text-primary"
                    >
                      <span className="my-auto w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-primarygray">No highlights listed.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---- CONTACT FORM ---- */}
      {/* <section className="py-12 md:py-24 bg-gray-50" id="contactus">
        <div className="mx-auto px-6 xl:px-16">
          <div
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <h2 className="subheading flex items-center gap-4">
              Register your interest!
            </h2>
            <p className="text-primarygray mb-8 font-medium">
              Be the first to receive exclusive updates and priority access.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="input-group">
                  <label>Full Name*</label>
                  <div className="relative">
                    <span className="absolute left-4 top-4 w-5 h-auto [&>svg]:w-5 [&>svg]:h-auto text-gray-400">
                      {imagePath.userIcon}
                    </span>
                    <input
                      type="text"
                      placeholder="Enter Name"
                      className="custom-input"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Email*</label>
                  <div className="relative">
                    <span className="absolute text-gray-400 left-4 top-4 w-5 h-5 [&>svg]:w-auto [&>svg]:h-5">
                      {imagePath.emailIcon}
                    </span>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="custom-input"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Phone Number*</label>
                  <div className="flex items-center w-full min-h-[50px] custom-input px-4!">
                    <button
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
                    </button>
                    <div className="pl-4 pr-2 text-gray-400">
                      {imagePath.callIcon}
                    </div>
                    <input
                      type="tel"
                      placeholder="Enter Number"
                      className="flex-1 h-full outline-none text-gray-900 font-medium!"
                    />
                  </div>
                </div>

                <button className="btn2 bg-primary! w-auto justify-center md:w-auto inline-flex mr-auto items-center gap-2">
                  Register now
                  {imagePath.longRightArrow}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section> */}
      <ContactForm className="" />

      <RegisterInterestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        onSuccess={onSuccessAction}
      />
    </div>
  );
};

// Keep backward-compat export
export const PropertyDetails = ProjectDetails;
