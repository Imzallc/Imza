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
import { useNavigate } from "react-router-dom";

export const About = () => {
  const navigate = useNavigate();
  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-[#0B1A22]/50"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          About Us
        </h1>
      </section>
      <section className="outcommitment pr-0!">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 pr-6 lg:pr-0">
            <h2 className="subheading mb-1" data-aos="fade-up">
              Imza Premium Properties LLC
            </h2>
            <h4
              className="text-xl text-primarygray font-base! font-medium!"
              data-aos="fade-up"
            >
              Your Trusted Signature in Dubai Real State
            </h4>
            <p
              className="mb-0"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              Welcome to Imza Premium Properties, a boutique real estate
              advisory specializing in luxury properties and strategic real
              estate investments in Dubai. We curate exceptional residential and
              investment opportunities, guided by deep market expertise and a
              long term value driven approach.
            </p>
            <p
              className="mb-4"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              With a strong focus on transparency, personalized advisory, and
              data backed market insight, we deliver a seamless and rewarding
              property journey from acquisition to portfolio growth tailored to
              your objectives.
            </p>

            <div
              className="space-y-4"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            ></div>

            <button
              className="btn2 bg-primary! w-full justify-center md:w-auto flex items-center gap-2"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
              onClick={() => {
                navigate("/contact");
                window.scrollTo(0, 0);
              }}
            >
              get in touch
              {imagePath.longRightArrow}
            </button>
          </div>

          <div
            className="rounded-l-2xl h-[450px] md:h-[600px] overflow-hidden"
            data-aos="fade-left"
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
        </div>
      </section>

      <section
        className="fullteam"
        data-aos="zoom-in"
        data-aos-duration="300"
        data-aos-delay="200"
        data-aos-easing="ease-out-cubic"
      >
        <img src={FullTeamImage} alt="Full Team" className="w-full h-auto" />
      </section>

      <section className="outcommitment">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="subheading" data-aos="fade-up">
              Luxury Real Estate Agency in Dubai
            </h2>

            <p
              className="mb-4"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              Imza Premium Properties is a leading boutique real estate agency
              in Dubai, specializing in luxury residential, commercial, and
              investment properties. Guided by the meaning of Imza “signature”
              we deliver high value real estate solutions built on trust,
              precision, and measurable results.
            </p>
            <p
              className="mb-4"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              We connect buyers, sellers, and investors with Dubai's most
              exclusive properties, including waterfront residences, prime
              commercial spaces, and high ROI real estate opportunities. Every
              transaction is backed by deep market expertise, strategic
              advisory, and a highly personalized approach.
              <strong className="font-medium block">
                Signature Deals. Real Results.
              </strong>
            </p>

            <div
              className="space-y-4"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            ></div>

            <button
              className="btn2 flex items-center gap-2 bg-primary!"
              data-aos="fade-up"
              data-aos-duration="700"
              onClick={() => {
                navigate("/our-team");
              }}
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              Our Team
              {imagePath.longRightArrow}
            </button>
          </div>

          <div
            className="rounded-2xl relative border-4 border-[#E3E8FF] h-[450px] md:h-[600px] overflow-hidden"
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
            <div className="absolute min-w-[300px] md:min-w-[450px]  bottom-4  right-1/2 translate-x-1/2  bg-[#F6F8FE]/90 p-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 flex items-center flex-col md:flex-row gap-4 border border-slate-100">
              <div className="text-3xl font-semibold text-primary text-center md:text-left">
                <strong className="font-semibold">200+</strong>

                <p className="text-lg! text-primarygray leading-snug! font-medium! whitespace-normal">
                  Happy Families moved into Their Dream Homes.
                </p>
              </div>

              <div
                className="flex -space-x-3 cursor-pointer"
                onClick={() => {
                  navigate("/our-team");
                  window.scrollTo(0, 0);
                }}
              >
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

      <section className="outcommitment bg-gray-50 text-center">
        <div className="text-center max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="subheading mb-2" data-aos="fade-up">
              Shaping the Future of Real Estate!
            </h2>

            <p
              className="mb-5 mt-2 leading-8!"
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="100"
              data-aos-easing="ease-out-cubic"
            >
              Our curated portfolio spans luxury residences, prime commercial
              spaces, and exclusive investment opportunities. With a focus on
              transparency, efficiency, and tailored service, we transform real
              estate journeys into signature successes.
            </p>

            <div
              className="flex flex-col md:flex-row items-center justify-center gap-6"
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
                  navigate(`/projects`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                view projects
                {imagePath.longRightArrow}
              </button>
              <button
                className="btn3 flex items-center gap-2"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
              >
                Request a call back
                {imagePath.longRightArrow}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
