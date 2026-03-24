import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/effect-fade";

import { imagePath } from "../components/imagePath";
import { useNavigate } from "react-router-dom";
import { getImageUrl } from "../utils/imageUtils";

// import required modules

import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";

import Star from "../assets/images/star.svg";
import Quote from "../assets/images/quote.svg";
import Google from "../assets/images/Google.svg";
import Hand from "../assets/images/hand.svg";
import Flag from "../assets/images/Flag.svg";

import Check from "../assets/images/check.svg";
import Hero from "../assets/images/hero.mp4";
// import Slide1 from "../assets/images/slide1.jpg";
// import Slide2 from "../assets/images/slide2.jpg";
// import Slide3 from "../assets/images/slide3.jpg";
// import Slide4 from "../assets/images/slide4.jpg";
// import Slide5 from "../assets/images/slide5.jpg";

import Pr1 from "../assets/images/pr1.webp";
import Pr2 from "../assets/images/pr2.webp";

import Member1 from "../assets/images/member1.png";
import Member2 from "../assets/images/member2.png";
import Member3 from "../assets/images/member3.png";
import Member4 from "../assets/images/member4.png";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";

import Dev1 from "../assets/images/dev1.svg";
import Dev2 from "../assets/images/dev2.svg";
import Dev3 from "../assets/images/dev3.svg";
import Dev4 from "../assets/images/dev4.svg";
import Dev5 from "../assets/images/dev5.svg";

// import SlideMobile1 from "../assets/images/mobilebanner1.png";
// import SlideMobile2 from "../assets/images/mobilebanner2.png";
// import SlideMobile3 from "../assets/images/mobilebanner3.png";
// import SlideMobile4 from "../assets/images/mobilebanner4.png";
// import SlideMobile5 from "../assets/images/mobilebanner5.png";

import AOS from "aos";

import John from "../assets/images/john.png";
import Nurislam from "../assets/images/nurislam.png";
import Khaled from "../assets/images/khaled.png";
import Mukesh from "../assets/images/mukesh.png";
import Jasmine from "../assets/images/jasmine.png";
import ContactForm from "../components/ContactForm";

// Import DataContext
import { useProperties } from "../admin/context/DataContext";

// const slides = [
//   {
//     type: "image",
//     src: Slide1,
//     srcMobile: SlideMobile1,
//     title: "The Symphony at Meydan Horizon",
//     desc: "Where craftsmanship and design transform into communicative spaces and captivating appeal.",
//   },
//   {
//     type: "image",
//     src: Slide2,
//     srcMobile: SlideMobile2,
//     title: "Residences at The Dubai Beach EDITION",
//     desc: "Experience the epitome of beachfront sophistication in partnership with Marriott International's EDITION brand.",
//   },
//   {
//     type: "image",
//     src: Slide3,
//     srcMobile: SlideMobile3,
//     title: "Inspired By Palm Jebel Ali",
//     desc: "Palm Jebel Ali is where careful planning and high quality design come together.",
//   },
//   {
//     type: "image",
//     src: Slide4,
//     srcMobile: SlideMobile4,
//     title: "Kanyon by Beyond a Prestigious Destination",
//     desc: "KANYON emerges as a sculpted, open form luxury residence, crafted to catch natural lights.",
//   },
//   {
//     type: "image",
//     src: Slide5,
//     srcMobile: SlideMobile5,
//     title: "Kanyon by Beyond a Prestigious Destination",
//     desc: "KANYON emerges as a sculpted, open form luxury residence, crafted to catch natural lights.",
//   },
// ];

const reviews = [
  {
    name: "Arsen Baklachyan",
    image: John,
    rating: 4.9,
    title: "Beyond Expectations!",
    review:
      "Premium Real Estate Service with Results You Can Trust! Jamela Atilan I had the absolute pleasure of working with Jamela Atilan, and I cannot recommend her enough! She managed to find buyers for my two units in Binghatti Emerald in less than a week, which exceeded all my expectations. Jamela doesn’t just get results quickly—she provides a true VIP experience.",
  },
  {
    name: "Romain H",
    image: Nurislam,
    rating: 4.7,
    title: "Highly Recommended to Imza",
    review:
      "I highly recommend Jamela, an outstanding real estate agent in Dubai. With her professionalism, expertise, and attentive approach, she helps clients seamlessly find their perfect property. Always available and focused on her clients’ needs, she makes every step of the process smooth and stress-free. If you’re looking for a property in Dubai, Jamela is the one to call!",
  },
  {
    name: "Ahlam Agha",
    image: Khaled,
    title: "Reliable and professional",
    rating: 4.9,
    review:
      "I had the pleasure of working with Dani, efficency was remarkable, I couldn’t be more impressed with his expertise and dedication.  Dani was incredibly knowledgeable about the market and helped me in the entire process of renting my property in a record time with ease. He communicated clearly, promptly answered all my questions, and provided valuable advice every step of the way.",
  },
  {
    name: "Anastasia Tikhonova",
    image: Mukesh,
    title: "Real Clients, Real Experiences",
    rating: "5.0",
    review:
      "The worst agents I've ever dealt with! I feel sorry for even one star! After I move out of my rental apartment and hand over the keys, the agent sends new invoices every day (three already, we'll see how many there are in the end) listing completely pointless repairs (for example, replacing ALL the hinges in the kitchen cabinets because they'll stick). He sends photos of work done that I didn't approve, and insists it be paid for with my deposit. I highly recommend not using this agency!",
  },
  {
    name: "Noor",
    image: Jasmine,
    title: "Top Real Estate Services",
    rating: "5.0",
    review:
      "Daniyar is an incredibly phenomenal broker, I would like to express my heartfelt gratitude for his support and professionalism in helping to rent the unit. His generosity, dedication, incredible work and kindness is truly unmatched. He went beyond the call of duty from the moment i contacted him and he made sure everything is perfect and functions properly. I’m grateful to have crossed paths and would always love to work with him again!!!🌟🌟🌟🌟🌟",
  },
];

export default function Home() {
  const [selected, setSelected] = useState("AE");
  const { properties } = useProperties();

  const navigate = useNavigate();

  // Normalize slides: use dynamic properties with images if available, otherwise fallback to static slides
  const dynamicSlides = (properties || [])
    .filter((p) => p.image)
    .map((p) => ({
      id: p.id,
      image: getImageUrl(p.image),
      srcMobile: p.mobile_image
        ? getImageUrl(p.mobile_image)
        : getImageUrl(p.image),
      title: p.title,
      description: p.description,
      isDynamic: true,
    }));

  const heroSlides =
    dynamicSlides.length > 0
      ? dynamicSlides
      : (typeof slides !== "undefined" ? slides : []).map((s) => ({
          id: null,
          image: s.src,
          srcMobile: s.srcMobile,
          title: s.title,
          description: s.desc,
          isDynamic: false,
        }));

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="herosection relative">
        <div className="relative h-screen w-full">
          {heroSlides.length > 0 && (
            <Swiper
              modules={[Pagination, Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: false }} // ⬅️ important
              speed={1000} // short fade, not dramatic
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
              }}
              loop
              className="h-screen hero-swiper relative"
            >
              {heroSlides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="h-full w-full relative overflow-hidden">
                    {slide.image && (
                      <>
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="hidden md:block absolute inset-0 w-full h-full object-cover object-left"
                        />
                        <img
                          src={slide.srcMobile}
                          alt={slide.title}
                          className="block md:hidden absolute inset-0 w-full h-full object-cover object-center"
                        />
                      </>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-linear-to-r from-black/50 to-transparent z-10" />

                    {/* Content */}
                    <div className="relative z-10 h-full flex items-end pb-[28%] md:pb-0 md:items-center slidecontent ">
                      <div className="w-full xl:w-1/2 px-6 xl:px-16">
                        <h1>{slide.title}</h1>
                        <p className="text-white/80 text-lg mb-8 max-w-xl hidden md:block">
                          {slide.description?.length > 150
                            ? `${slide.description.substring(0, 150)}...`
                            : slide.description}
                        </p>

                        {slide.id && (
                          <button
                            onClick={() => {
                              navigate(`/project-details/${slide.id}`);
                            }}
                            className="btn1 w-full md:w-auto"
                          >
                            View Project
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        <span
          onClick={() => {
            document
              .getElementById("outcommitment")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="cursor-pointer w-0.5 rounded-full h-12 inline-block bg-white/40 absolute z-20 bottom-0 left-1/2 transform -translate-x-1/2 "
        >
          <span
            className="
                absolute left-1/2 
                w-0.5 h-5 rounded-full bg-white
                animate-scroll-down
              "
          ></span>
        </span>
      </section>

      <section className="outcommitment" id="outcommitment">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="subheading" data-aos="fade-up">
              Let’s Find the Right <br /> Buying Option for You
            </h2>
            <p
              className=""
              data-aos="fade-up"
              data-aos-duration="300"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              Our commitment to transparency, personalized guidance, and
              thorough market insight ensures a seamless, rewarding property
              journey tailored to your goals.
            </p>

            <div className="relative flex md:hidden flex-col lg:flex-row gap-6 xl:gap-10 items-end  h-[540px] lg:h-[620px] -mx-7 mb-16">
              <div
                className="h-auto lg:h-[calc(100%-85px)] rounded-none w-full lg:w-[calc(50%-20px)] overflow-hidden shadow-none z-10  border-4 border-white hoverimg"
                data-aos="fade-up"
              >
                <img
                  src={Pr1}
                  className="w-auto h-auto lg:h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                  alt="Modern Home"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute whitespace-nowrap  bottom-8 translate-y-1/2 right-1/2 translate-x-1/2  bg-[#F6F8FE] p-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 flex items-center flex-col gap-4 border border-slate-100">
                <div className="text-xl font-semibold text-primary ">
                  20+ Exclusive Professionals
                </div>

                <div
                  className="flex -space-x-3 cursor-pointer"
                  onClick={() => {
                    navigate("/our-team");
                    window.scrollTo(0, 0);
                  }}
                >
                  <img
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    src={Member1}
                    alt=""
                  />
                  <img
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    src={Member2}
                    alt=""
                  />
                  <img
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    src={Member3}
                    alt=""
                  />
                  <img
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    src={Member4}
                    alt=""
                  />
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-indigo-950 text-white flex items-center justify-center text-xs font-medium">
                    {imagePath.plusIcon}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="space-y-4"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center ">
                  <img src={Check} alt="" />
                </div>
                <span className="text-[#282828] font-medium text-lg">
                  Complete A-Z Solutions
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center ">
                  <img src={Check} alt="" />
                </div>
                <span className="text-[#282828] font-medium text-lg">
                  Find Excellent Details
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center ">
                  <img src={Check} alt="" />
                </div>
                <span className="text-[#282828] font-medium text-lg">
                  Find Excellent Details
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center ">
                  <img src={Check} alt="" />
                </div>
                <span className="text-[#282828] font-medium text-lg">
                  Sell / Buy / Rent Property
                </span>
              </div>
            </div>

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

          <div className="relative hidden md:flex flex-col lg:flex-row gap-6 xl:gap-10 items-end  h-[400px] lg:h-[620px]">
            <div
              className="h-auto lg:h-[calc(100%-85px)] rounded-none w-full lg:w-[calc(50%-20px)] overflow-hidden shadow-xl z-10  border-4 border-white hoverimg"
              data-aos="fade-up"
            >
              <img
                src={Pr1}
                className="w-auto h-auto lg:h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                alt="Modern Home"
              />
            </div>
            <div
              className="h-full hidden lg:inline-block rounded-none overflow-hidden shadow-xl w-full lg:w-auto grow border-4 border-white z-20"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            >
              <img
                src={Pr2}
                className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                alt="Agents Meeting"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute whitespace-nowrap  bottom-0 translate-y-1/2 right-1/2 translate-x-1/2  bg-[#F6F8FE] p-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 flex items-center flex-col gap-4 border border-slate-100">
              <div className="text-xl font-semibold text-primary ">
                20+ Exclusive Professionals
              </div>

              <div
                className="flex -space-x-3 cursor-pointer"
                onClick={() => {
                  navigate("/our-team");
                  window.scrollTo(0, 0);
                }}
              >
                <img
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  src={Member1}
                  alt=""
                />
                <img
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  src={Member2}
                  alt=""
                />
                <img
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  src={Member3}
                  alt=""
                />
                <img
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  src={Member4}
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

      {/* property section */}
      <section className="propertysection ">
        <div className="mx-auto px-6">
          <h2 className="subheading">New Projects</h2>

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

      {/* Review */}

      <section className="topdeveloper text-center ">
        <div className="centerbox  py-12 lg:py-27  bg-white rounded-none overflow-hidden">
          <h2
            className="subheading"
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
          >
            Top Developers
          </h2>

          <div
            className="mt-12 md:mt-24"
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            <Swiper
              slidesPerView={3}
              breakpoints={{
                0: { slidesPerView: 2, spaceBetween: 20 },
                820: { slidesPerView: 2, spaceBetween: 20 },
                1281: { slidesPerView: 5 },
              }}
              spaceBetween={0}
              loop={true}
              centeredSlides={false}
              navigation={false}
              freeMode={true}
              freeModeMomentum={false}
              speed={3000} // smooth movement duration
              autoplay={{
                delay: 0, // no gap between slides
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              modules={[Pagination, Autoplay]}
              className="Swiperdeveloper"
            >
              {[Dev1, Dev2, Dev3, Dev4, Dev5, Dev1, Dev2, Dev3, Dev4, Dev5].map(
                (img, i) => (
                  <SwiperSlide key={i}>
                    <div className="text-center mx-auto flex justify-center">
                      <img src={img} alt="" className="w-auto h-full" />
                    </div>
                  </SwiperSlide>
                ),
              )}
            </Swiper>
          </div>
        </div>
      </section>

      <section className="reviewsection">
        <h2
          className="subheading"
          data-aos="fade-up"
          data-aos-duration="300"
          data-aos-delay="100"
          data-aos-easing="ease-out-cubic"
        >
          Review About our Imza
        </h2>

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
              1281: { slidesPerView: 3 },
            }}
            spaceBetween={40}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            autoplay={{ delay: 4000 }}
            loop={true}
            modules={[Pagination, Autoplay]}
            className="mySwiper1 pb-16!"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="relative bg-white border border-[#d9d9d9] p-8 md:p-8 rounded-2xl pr-8  reviewslide min-h-[357px]">
                  <div className="flex gap-1 mb-4 items-center">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`${
                            i < review.rating
                              ? "text-[#FFDB02]"
                              : "text-gray-300"
                          } starIcon w-4 [&>svg]:w-4 [&>svg]:h-auto`}
                        >
                          {imagePath.starIcon}
                        </span>
                      ))}
                    </div>
                    <span className="ml-2 text-slate-900 font-medium text-base">
                      {review.rating}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold! text-black mb-4 inter-font">
                    {review.name}
                  </h3>
                  <p className="text-sm text-[#7D7D7D] font-light leading-relaxed mb-12 relative z-10 min-h-[91px]">
                    {review.review}
                  </p>

                  <div className="flex items-center justify-between  z-10">
                    {/* <div className="flex items-center gap-4">
                      <img
                        src={review.image}
                        className="w-11 h-11 rounded-full object-cover"
                        alt="User"
                      />
                      <div>
                        <p className="text-sm font-bold text-black">
                          {review.name}
                        </p>
                        <p className="text-xs font-medium text-[#7D7D7D]">
                          Happy Client
                        </p>
                      </div>
                    </div> */}

                    <span className="text-lg font-semibold absolute right-8 bottom-16">
                      <img src={Quote} alt="" />
                    </span>
                    <span className="text-lg font-semibold absolute right-8 bottom-8">
                      <img src={Google} alt="" />
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Review */}
      <ContactForm />
    </div>
  );
}
