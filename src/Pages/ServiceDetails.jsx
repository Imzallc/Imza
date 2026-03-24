import React from "react";

import HeroImage from "../assets/images/about.webp";
import AboutSection from "../assets/images/aboutsection.webp";

import Hand from "../assets/images/hand.svg";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import FullTeamImage from "../assets/images/fullteamimage.webp";
import HappyFamily from "../assets/images/happyfamily.webp";
import Member1 from "../assets/images/member1.png";
import Member2 from "../assets/images/member2.png";
import Member3 from "../assets/images/member3.png";

import { imagePath } from "../components/imagePath";
import { useLocation, useParams } from "react-router-dom";
import { serviceData } from "../data/serviceData";

import Flag from "../assets/images/Flag.svg";

export const ServiceDetails = () => {
  const { id } = useParams();
  const { state } = useLocation();

  const service =
    state?.property || serviceData.find((s) => s.id === Number(id));

  if (!service) {
    return <p>Data missing. Reload or fetch again.</p>;
  }

  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="absolute inset-0 bg-[#0B1A22]/50"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          {service.title}
        </h1>
      </section>
      <section className="outcommitment pb-0! ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className=" h-[450px] md:h-[600px] overflow-hidden"
            data-aos="fade-right"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <img
              src={AboutSection}
              alt=""
              className="w-full object-cover h-full"
            />
          </div>
          <div className="space-y-8">
            <h2 className="subheading mb-1" data-aos="fade-up">
              Smart financing made simple
            </h2>

            <p
              className="mb-0  text-base md:text-xl"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              As a leading real estate agency, we understand the importance of
              effective marketing strategies when it comes to selling or renting
              your property. Our dedicated team of marketing experts combines
              innovative techniques with extensive market knowledge to ensure
              maximum exposure and attract qualified buyers or tenants for your
              property.
            </p>

            <ol
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="250"
              data-aos-easing="ease-out-cubic"
              className="list-decimal  text-base md:text-xl pl-5 mt-5 text-dark font-normal leading-[36px]"
            >
              <li>Lease agreement preparation & Ejari registration</li>
              <li>Rent and security deposit collection</li>
              <li>Move in and move out inspections with key handover</li>
              <li>New lease creation and renewal management</li>
            </ol>

            <h4 className="font-semibold! mb-0 text-base md:text-[22px] inter-font">
              Have a question?
            </h4>
            <p className="text-base! md:text-[22px]!">
              Our expert team is here to assist you
            </p>
            <div className="flex items-center gap-5">
              <button
                className="btn2 flex items-center gap-2 bg-primary! border-2 border-primary"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
              >
                Contact Us
                {imagePath.longRightArrow}
              </button>
              <button
                className="btn3 flex items-center gap-2 "
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
              >
                +971 4 554 9176
                {imagePath.longRightArrow}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="outcommitment py-16!">
        <div className="items-center">
          <div className="space-y-0">
            <h4 className="font-semibold! mb-0 text-base md:text-xl inter-font">
              Mortgage Assistance
            </h4>
            <p className="text-base! md:text-xl! mb-6">
              When you choose to lease a property through Unique Properties, our
              team will provide you with a comprehensive lease agreement
              tailored to your specific requirements. We take the time to
              explain the terms and conditions of the agreement, ensuring that
              you have a clear understanding of your rights and obligations as a
              tenant.
            </p>

            <p className="text-base! md:text-xl!">
              Our lease agreements cover key aspects such as the duration of the
              tenancy, rental payment terms, security deposit requirements,
              maintenance responsibilities, and any special clauses or
              conditions specific to the property. We believe in transparency
              and fairness, and we strive to create a balanced agreement that
              protects the interests of both tenants and landlords.
            </p>
            <h4 className="font-semibold! mb-0 text-base md:text-xl inter-font">
              Ejari Registration
            </h4>
            <p className="text-base! md:text-xl! mb-6">
              In Dubai, it is mandatory to register all tenancy contracts with
              Ejari, the official system for registering rental contracts. Ejari
              registration provides legal protection and ensures that the terms
              of the tenancy agreement are recognized by the relevant
              authorities. At Unique Properties, we guide both tenants and
              landlords through the Ejari registration process, ensuring
              compliance with local regulations.
            </p>

            <ol
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="250"
              data-aos-easing="ease-out-cubic"
              className="list-decimal  text-base md:text-xl pl-5 mt-5 text-dark font-normal leading-[36px]"
            >
              <li>Collection of rent & security deposits</li>
              <li>Move-in/move-out inspection & key collection</li>
              <li>New lease/Renewal management</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="outcommitment">
        <div className=" items-center">
          <div
            className=" relative  h-[450px] md:h-[700px] overflow-hidden"
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <img
              src={HappyFamily}
              alt=""
              className="w-full object-cover h-full"
            />
            <div className="absolute min-w-[300px] md:max-w-[450px]  bottom-10  left-10 bg-[#F6F8FE]/90 p-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 flex items-center flex-col md:flex-row gap-4 border border-slate-100">
              <div className="text-3xl font-semibold text-primary text-center md:text-left">
                <strong className="font-semibold">200+</strong>

                <p className="text-lg! text-primarygray leading-snug! font-medium! whitespace-normal">
                  Happy Families moved into Their Dream Homes.
                </p>
              </div>

              <div className="flex -space-x-3">
                <img
                  className="w-12 h-12 shrink-0 rounded-full border-2 border-white object-cover"
                  src={Member1}
                  alt=""
                />
                <img
                  className="w-12 h-12 shrink-0 rounded-full border-2 border-white object-cover"
                  src={Member2}
                  alt=""
                />
                <img
                  className="w-12 h-12 shrink-0 rounded-full border-2 border-white object-cover"
                  src={Member3}
                  alt=""
                />

                <div className="w-12 h-12 rounded-full border-2 border-white bg-indigo-950 text-white flex items-center justify-center text-xs font-medium">
                  {imagePath.plusIcon}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                    <img src={Call} alt="" />
                  </div>
                  <span className="text-lg text-primarygray font-medium">
                    +971 4 554 91 76
                  </span>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                    <img src={Location} alt="" />
                  </div>
                  <span className="text-lg text-primarygray font-medium max-w-md">
                    Dubai, United Arab Emirates - Tecom, Damac Executive
                    Heights, Office 1802
                  </span>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                    <img src={Mail} alt="" />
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

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="input-group">
                    <label>Full Name*</label>
                    <div className="relative">
                      <span className="absolute left-4 top-4 w-5 h-auto [&>svg]:w-5  [&>svg]:h-auto  text-gray-400">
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
                    <label>I am</label>
                    <div className="relative">
                      <span className="absolute left-4 top-4 w-5 h-5  [&>svg]:w-5  [&>svg]:h-auto text-gray-400">
                        {imagePath.userInfo}
                      </span>

                      <select className="custom-select pl-10! appearance-none ">
                        <option>Individual</option>
                        <option>Buyer</option>
                        <option>Seller</option>
                        <option>Renter</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="input-group">
                    <label>Phone Number*</label>
                    <div className="flex items-center w-full min-h-[50px] custom-input px-4!">
                      {/* Country */}
                      <button
                        type="button"
                        className="flex items-center gap-2 pr-4 border-r border-gray-200"
                      >
                        {/* UAE Flag (SVG or Image) */}
                        <img
                          src={Flag}
                          alt="UAE"
                          className="w-5 h-4 object-cover rounded-sm"
                        />

                        {/* <ReactFlagsSelect
                                selected={selected}
                                onSelect={(code) => setSelected(code)}
                                showSelectedLabel={false} // ❌ hides selected country name
                                showOptionLabel={false} // ❌ hides dropdown country names
                                placeholder=""
                                searchable
                                className="flag-only-select"
                              /> */}
                        <span className="text-gray-800">
                          {imagePath.downArrow}
                        </span>
                      </button>

                      {/* Phone Icon */}
                      <div className="pl-4 pr-2 text-gray-400">
                        {imagePath.callIcon}
                      </div>

                      {/* Input */}
                      <input
                        type="tel"
                        placeholder="Enter Number"
                        className="flex-1 h-full outline-none text-gray-900 font-medium! "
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
                        className="custom-input   "
                      />
                    </div>
                  </div>
                </div>
                <div className="input-group">
                  <label>Message</label>
                  <div className="relative">
                    <textarea
                      placeholder="How can we help you?"
                      rows="4"
                      className="custom-input resize-none pl-4!"
                    ></textarea>
                  </div>
                </div>

                <button className="btn2 bg-primary! w-full justify-center md:w-auto flex items-center gap-2">
                  Get in Touch
                  {imagePath.rightArrow}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
