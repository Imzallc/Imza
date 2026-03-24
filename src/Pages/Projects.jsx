import { useNavigate } from "react-router-dom";
import { getImageUrl } from "../utils/imageUtils";
import HeroImage from "../assets/images/projects.webp";

import Hand from "../assets/images/hand.svg";

import Property1 from "../assets/images/property1.png";
import Property2 from "../assets/images/property2.png";
import Property3 from "../assets/images/property3.png";
import Property4 from "../assets/images/property4.png";
import Property5 from "../assets/images/property5.png";
import Property6 from "../assets/images/property6.png";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import { imagePath } from "../components/imagePath";
import Flag from "../assets/images/Flag.svg";

import { useProperties } from "../admin/context/DataContext";
import ContactForm from "../components/ContactForm";

const propertyData = [
  {
    id: 1,
    image: Property1,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    id: 2,
    image: Property2,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Villa"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    id: 3,
    image: Property3,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Villa"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    id: 4,
    image: Property4,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    id: 5,
    image: Property5,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
  {
    id: 6,
    image: Property6,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
  },
];

export const Projects = () => {
  const navigate = useNavigate();
  const { properties } = useProperties();

  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Our Projects
        </h1>
      </section>

      <section className="services_section">
        <div className="mx-auto px-6 lg:px-16">
          <h2 className="subheading text-center">New Projects</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-6 2xl:gap-6 gap-x-6 mt-5 lg:mt-12">
            {properties.map((property, index) => (
              <div
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md  
                            transition-all duration-300"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={index * 100}
                data-aos-easing="ease-out-cubic"
                key={index}
              >
                <div className="h-[200px] lg:h-[300px] xl:h-[420px] w-full overflow-hidden relative">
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
                  <p className="text-lg text-[#AAA7A7] mb-6 font-medium!">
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
                      className="btn1 bg-[#F6F8FE]! hover:bg-primary! hover:text-white! transition-all duration-300 "
                    >
                      View Details
                    </button>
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
