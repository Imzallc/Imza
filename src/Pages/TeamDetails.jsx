import { useLocation, useParams, useNavigate } from "react-router-dom";
import { getImageUrl } from "../utils/imageUtils";
import HeroImage from "../assets/images/fullteamimage.webp";

import Hand from "../assets/images/hand.svg";

import Property1 from "../assets/images/property1.png";
import Property2 from "../assets/images/property2.png";
import Property3 from "../assets/images/property3.png";
import Property4 from "../assets/images/property4.png";
import Property5 from "../assets/images/property5.png";
import Property6 from "../assets/images/property6.png";

import Call from "../assets/images/call.svg";
import Member1 from "../assets/images/team3.png";
import Member2 from "../assets/images/team2.png";
import Member3 from "../assets/images/team1.png";
import Member4 from "../assets/images/team4.png";
import Mail from "../assets/images/mail.svg";
import { imagePath } from "../components/imagePath";
import Flag from "../assets/images/Flag.svg";

import { useProperties, useTeam } from "../admin/context/DataContext";
import ContactForm from "../components/ContactForm";
import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/effect-fade";

import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";

const propertyData = [
  {
    image: Property1,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    image: Property2,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Villa"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    image: Property3,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Villa"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    image: Property4,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
];

export const TeamDetails = () => {
  const { properties } = useProperties();
  const { getTeamMemberById, loading } = useTeam();
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [member, setMember] = useState(state?.member || null);

  useEffect(() => {
    if (loading) return;

    // Try to get member from context if not available or stale
    const contextMember = getTeamMemberById(id);
    if (contextMember) {
      setMember(contextMember);
    }
  }, [id, getTeamMemberById, loading]);

  if (loading && !member) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-xl mb-4">Team member not found</p>
        <button
          onClick={() => navigate("/our-team")}
          className="px-4 py-2 bg-primary text-white rounded-lg"
        >
          Back to Team
        </button>
      </div>
    );
  }

  return (
    <div className="services_page">
      <section className="herosection lg:h-[660px] relative flex items-end pb-0 md:pb-0 lg:items-center justify-center overflow-hidden bg-[#e0dfdf]">
        <img
          src={HeroImage}
          alt="Our Team"
          className="w-full h-[180px] lg:absolute lg:inset-0 lg:h-full object-cover z-0"
        />
        {/* <div className="absolute inset-0 bg-[#0B1A22]/50 z-10"></div> */}
        <h1 className="absolute text-4xl lg:text-5xl text-white font-medium z-20 bottom-4 lg:bottom-auto">
          Our Team
        </h1>
      </section>

      <section className="detailsection py-12 lg:py-32 px-6 xl:px-16">
        <div className="mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column - Profile Image */}
            <div className="lg:col-span-4 mb-6 lg:mb-0" data-aos="fade-right">
              <div className="relative bg-[#f9f9f9] rounded-xl h-[350px] md:h-[600px]">
                <img
                  src={getImageUrl(member.image)}
                  alt="Team Member"
                  className="w-auto h-full rounded-2xl object-cover mx-auto"
                />

                {/* Experience Badge */}
                <div className="absolute -bottom-6 left-6 right-6 bg-[#f6f8fe] rounded-xl p-4 px-6 shadow-lg">
                  {member.industry_experience && (
                    <div className="flex items-center justify-center gap-0">
                      <p className="text-primary text-xl font-bold mb-0">
                        {member.industry_experience} Years Of Market Experience
                      </p>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-gray-700 text-base font-semibold mb-0">
                      100+ Happy Customers
                    </p>
                    <div className="flex -space-x-4">
                      <img
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        src={Member1}
                        alt=""
                      />
                      <img
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        src={Member2}
                        alt=""
                      />
                      <img
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        src={Member3}
                        alt=""
                      />

                      <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-950 text-white flex items-center justify-center text-xs font-medium">
                        {imagePath.plusIcon}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="lg:col-span-8 pl-6" data-aos="fade-left">
              {/* Name and Title */}
              <div className="mb-6">
                <h1 className="text-4xl lg:text-5xl font-bold text-black mb-2">
                  {member.name}
                </h1>
                <p className="text-xl text-primary font-semibold">
                  {member.role}
                </p>
              </div>

              {/* Description */}
              {member.description && (
                <div
                  className="whitespace-pre-wrap [&>p]:whitespace-pre-wrap [&>p]:break-words text_editor"
                  dangerouslySetInnerHTML={{ __html: member.description }}
                />
              )}
              {/* <p className="text-base text-primarygray leading-relaxed mb-8">
                Experienced real estate professional operating in Dubai's highly
                competitive secondary property market the segment focused on
                resale (ready or near hand over) residential and rental
                properties rather than off plan sales. She works as a Sales
                Manager / Secondary Sales Specialist with a strong focus on
                helping clients buy, sell, and rent properties across key Dubai
                communities.
              </p> */}

              {/* Areas of Expertise */}
              {/* <div className="mb-4">
                <h3 className="text-xl  font-semibold! text-black mb-3 uppercase tracking-wide inter-font">
                  Areas of Expertise
                </h3>
                <ul className="space-y-1">
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Residential Sales & Rentals (Apartments, Villas, Condos,
                      Townhouses)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Commercial Property Leasing & Sales (Offices, Retail,
                      Warehouses)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Luxury & Off-Plan Property Advisory
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Market Valuation & Property Staging Guidance
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Negotiation & Contract Management
                    </span>
                  </li>
                </ul>
              </div> */}

              {/* Career Highlights */}
              {/* <div className="mb-4">
                <h3 className="text-xl  font-semibold! text-black mb-3 uppercase tracking-wide inter-font">
                  Career Highlights
                </h3>
                <ul className="space-y-1">
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Over 20+ properties closed across residential and
                      commercial sectors
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Maintains an average client satisfaction rating of 4.9/5
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 mt-1">•</span>
                    <span className="text-base text-primarygray">
                      Assisted in closing $20M+ worth of property deals in the
                      last 3 years
                    </span>
                  </li>
                </ul>
              </div> */}

              {/* Let's Connect */}
              <div className="bg-[#fcfcfc] rounded-xl p-6 border border-[#e8e8eb] mt-10 w-auto">
                <h3 className="text-xl text-black mb-3 uppercase tracking-wide inter-font font-semibold!">
                  Let's Connect
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Phone */}
                  {member.mobile && (
                    <a
                      href={`tel:${member.mobile}`}
                      className="flex items-center bg-white px-3 gap-3 rounded-lg py-2 shadow-[0_5px_8px_0_rgba(0,0,0,.1)] text-primarygray hover:text-primary transition-colors"
                    >
                      <div
                        className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 
                      [&>svg]:w-4 [&>svg]:h-auto"
                      >
                        {imagePath.callIcon}
                      </div>
                      <span className="text-sm font-medium">
                        +971 {member.mobile}
                      </span>
                    </a>
                  )}

                  {/* Email */}
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-3 text-primarygray px-3 rounded-lg py-2 shadow-[0_5px_8px_0_rgba(0,0,0,.1)] hover:text-primary transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                      {imagePath.envalopeIcon}
                    </div>
                    <span className="text-sm font-medium"> {member.email}</span>
                  </a>

                  {/* WhatsApp */}
                  {member.mobile && (
                    <a
                      href={`https://wa.me/${member.mobile.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-primarygray px-3 rounded-lg py-2 shadow-[0_5px_8px_0_rgba(0,0,0,.1)] hover:text-primary transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full text-white bg-[#1EB53A] flex items-center justify-center shrink-0">
                        {imagePath.whatsappIcon}
                      </div>
                      <span className="text-sm font-medium">
                        +971 {member.mobile}
                      </span>
                    </a>
                  )}

                  {/* LinkedIn */}
                  {/* <a
                    href="https://linkedin.com/user/zarina"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-primarygray px-3 rounded-lg py-2 shadow-[0_5px_8px_0_rgba(0,0,0,.1)] hover:text-primary transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                      {imagePath.linkedinIcon}
                    </div>
                    <span className="text-sm font-medium">
                      linkedin.com/user/{member.name.split(" ")[0]}
                    </span>
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services_section bg-gray-50">
        <div className="mx-auto px-6 lg:px-16">
          <h2 className="subheading text-center">Agent Listed Propeties</h2>

          <div
            className="mt-6 md:mt-12"
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <Swiper
              slidesPerView={3}
              breakpoints={{
                0: { slidesPerView: 1 },
                820: { slidesPerView: 2 },
                1025: { slidesPerView: 3 },
                1281: { slidesPerView: 4 },
              }}
              spaceBetween={40}
              navigation={true}
              autoplay={{ delay: 7000 }}
              loop={true}
              modules={[Navigation, Autoplay]}
              className="productslider "
            >
              {properties.map((property, index) => (
                <SwiperSlide
                  className="group bg-white rounded-none overflow-hidden border border-slate-100 hover:shadow-md  
                            transition-all duration-300"
                  key={index}
                >
                  <div className="h-[420px] w-full overflow-hidden relative">
                    {/* {console.log(property)} */}
                    <img
                      onClick={() => {
                        navigate(`/project-details/${property.id}`, {
                          state: { property },
                        });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      src={getImageUrl(property.image)}
                      className="w-full h-full object-cover duration-500 cursor-pointer"
                      alt="Business Bay"
                    />

                    {
                      <div className="absolute bottom-4 right-4 flex flex-row gap-2">
                        {property.types.map((type, idx) => (
                          <span
                            key={idx}
                            className="bg-[#F7F7F7]/90 text-xs font-semibold text-black px-2 py-1 rounded"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    }
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-black mb-1">
                      {property.title}
                    </h3>
                    <p className="text-lg text-[#AAA7A7] mb-6 font-medium">
                      {property.address}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg text-primary font-semibold tracking-wide ">
                          {property.price}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          navigate(`/project-details/${property.id}`, {
                            state: { property },
                          });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="btn1 bg-[#F6F8FE]! hover:bg-primary! hover:text-white! transition-all duration-300 cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="text-center mt-6 lg:mt-16 flex justify-center">
            <button
              onClick={() => {
                navigate("/projects");
                window.scrollTo(0, 0);
              }}
              className="btn2 bg-primary! w-full justify-center md:w-auto flex items-center gap-2"
            >
              View Projects
              {imagePath.longRightArrow}
            </button>
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  );
};
