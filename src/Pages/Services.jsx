import React from "react";
import HeroImage from "../assets/images/services.webp";

import Hand from "../assets/images/hand.svg";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import { imagePath } from "../components/imagePath";

import Flag from "../assets/images/Flag.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { useServices } from "../admin/context/DataContext";
import ContactForm from "../components/ContactForm";

export const Services = () => {
  const navigate = useNavigate();
  const { services } = useServices();
  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center! relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1
          className="text-4xl lg:text-5xl text-white font-medium z-10"
          data-aos="fade-up"
        >
          Our Services
        </h1>
      </section>

      <section className="services_section">
        <div className="mx-auto px-6 lg:px-16">
          <h2 className="subheading text-center">
            Signature Real Estate Services, <br /> Delivered Professionally
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-6 2xl:gap-6 gap-x-6 mt-5 lg:mt-12">
            {services.map((property, index) => (
              <div
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md  
                            transition-all duration-300"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-easing="ease-out-cubic"
                data-aos-delay={index * 100}
                key={index}
              >
                <div className="h-[200px] lg:h-[300px] xl:h-[420px] w-full overflow-hidden">
                  <img
                    src={property.image}
                    className="w-full h-full object-cover duration-500"
                    alt="Business Bay"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl  font-semibold text-primary mb-1">
                    {property.title}
                  </h3>
                  <p className="text-lg text-primarygray mb-6 font-normal">
                    {property.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <button
                        onClick={() => {
                          navigate(`/contact`);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-lg text-primary font-semibold tracking-wide inline-flex items-center gap-2 cursor-pointer"
                      >
                        Connect Now {imagePath.rightArrow}
                      </button>
                      {/* <button
                        onClick={() => {
                          navigate(`/service-details/${property.id}`, {
                            state: { property },
                          });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-lg text-primary font-semibold tracking-wide inline-flex items-center gap-2 cursor-pointer"
                      >
                        Read More {imagePath.rightArrow}
                      </button> */}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  );
};
