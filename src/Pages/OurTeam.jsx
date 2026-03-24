import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Autoplay,
  EffectCoverflow,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-cards";

import HeroImage from "../assets/images/fullteamimage.webp";
import CEOImage from "../assets/images/ceo.webp";
import Signature from "../assets/images/sign.svg";
import Team1 from "../assets/images/team1.png";
import Team2 from "../assets/images/team2.png";
import Team3 from "../assets/images/team3.png";
import Team4 from "../assets/images/team4.png";
import Team5 from "../assets/images/team5.png";

import Hand from "../assets/images/hand.svg";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";

import FullTeamImage from "../assets/images/fullteamimage.webp";
// import HappyFamily from "../assets/images/happyfamily.png";
import Member1 from "../assets/images/member1.png";
import Member2 from "../assets/images/member2.png";
import Member3 from "../assets/images/member3.png";
import NoProfile from "../assets/images/noprofile.png";

import G1 from "../assets/images/g1.png";
import G2 from "../assets/images/g2.png";
import G3 from "../assets/images/g3.png";
import G4 from "../assets/images/g4.png";
import G5 from "../assets/images/g5.png";
import G6 from "../assets/images/g6.png";
import G7 from "../assets/images/g7.png";
import G8 from "../assets/images/g8.png";
import G9 from "../assets/images/g9.png";
import G10 from "../assets/images/g10.png";

import { imagePath } from "../components/imagePath";
import { getImageUrl } from "../utils/imageUtils";
import { useTeam, useGallery } from "../admin/context/DataContext";

const imagePool = [G1, G2, G3, G4, G5, G6, G7, G8, G9, G10];
const TOTAL_TILES = 10;

const getRandomFromArray = (arr) => arr[Math.floor(Math.random() * arr.length)];

import { EffectCards } from "swiper/modules";

const AsyncImage = ({ src, alt, className }) => {
  const [imgSrc, setImgSrc] = useState(NoProfile);

  useEffect(() => {
    if (!src) return;
    let isMounted = true;
    const loadImage = async () => {
      try {
        const img = new window.Image();
        img.src = src;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        if (isMounted) setImgSrc(src);
      } catch {
        if (isMounted) setImgSrc(NoProfile);
      }
    };
    loadImage();
    return () => {
      isMounted = false;
    };
  }, [src]);

  return <img src={imgSrc} alt={alt} className={className} />;
};

export const OurTeam = () => {
  const navigate = useNavigate();
  // const scrollContainerRef = useRef(null);
  const { teamMembers } = useTeam();
  const { gallery } = useGallery();

  // Use gallery images if available, otherwise fallback to static pool for now (or empty)
  // But to maintain the layout, we need at least some items.
  // Actually, let's mix or just use gallery.
  // If we want to fully replace, we use gallery.
  // Let's assume we display up to 10 gallery images.
  const displayImages = gallery.length > 0 ? gallery.slice(0, 10) : imagePool;

  const [tiles, setTiles] = useState(10);
  const [sliderReady, setSliderReady] = useState(false);
  useEffect(() => {
    if (teamMembers.length > 0) {
      setSliderReady(true);
    }
  }, [teamMembers]);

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

      <section className="outcommitment pl-0!">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-r-4xl h-[300px] md:h-[400px] lg:h-[670px] lg:mr-10 overflow-hidden relative">
            <img
              src={CEOImage}
              alt=""
              className="w-full lg:w-auto object-cover h-full"
            />
          </div>
          <div className="space-y-8 px-8 lg:px-0">
            <h2 className="subheading mb-4">Message From The CEO</h2>

            <p className="mb-0 font-medium! text-primarygray!">
              <strong className="font-semibold!">
                Imza Premium Properties
              </strong>{" "}
              is a distinguished real estate brokerage in Dubai, renowned for
              delivering personalized and innovative property solutions.
            </p>
            <p className="mb-0 font-medium! text-primarygray!">
              Our expert team curates an exclusive portfolio of luxury
              residences, high-value commercial spaces and prime investment
              opportunities - ensuring every transaction is seamless and
              rewarding.
            </p>
            <p className="mb-8 font-medium! text-primarygray!">
              At Imza, we don't just facilitate deals — we craft experiences
              that reflect sophistication, trust, and long-term value.
            </p>

            <div className="space-y-4">
              <img src={Signature} alt="Signature" className="-mb-4" />
              <h3 className="inter-font font-semibold! mb-0  uppercase text-2xl">
                Sherzod Davlatov
              </h3>
              <p className="italic text-primarygray text-base! -mt-2">
                CEO of Imza Premium Properties
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="fullteamslider py-16 bg-white">
        <div className="text-center max-w-4xl mx-auto mb-5 md:mb-12 px-6">
          <h2 className="subheading mb-4">
            Through every step of your
            <br />
            Real Estate journey with confidence
          </h2>
        </div>

        <div className="relative ">
          {sliderReady && (
            <Swiper
              key={`team-${teamMembers.length}`}
              grabCursor={false}
              loop
              /* 🔥 Marquee behavior */
              // freeMode
              // speed={12000} // higher = slower movement
              // autoplay={{
              //   delay: 0,
              //   disableOnInteraction: false,
              //   pauseOnMouseEnter: true, // optional (nice UX)
              // }}
              autoplay={true}
              slidesPerView={3.5}
              spaceBetween={30}
              // watchSlidesProgress

              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              // observer
              // observeParents
              modules={[Autoplay, Pagination]}
              breakpoints={{
                0: { slidesPerView: 1.5, spaceBetween: 12 },
                768: { slidesPerView: 2.2, spaceBetween: 15 },
                1080: { slidesPerView: 3, spaceBetween: 24 },
                1367: { slidesPerView: 3.5, spaceBetween: 30 },
              }}
              className="teamSlider"
            >
              {teamMembers.map((member) => (
                <SwiperSlide key={member.id}>
                  {({ isActive }) => (
                    <div
                      className={`relative bg-gray-50 rounded-xl group flex items-center justify-center overflow-hidden 
                        transition-all duration-300 h-[380px] md:h-[500px] lg:h-[650px] cursor-pointer ${isActive ? "team-slide-active" : ""}`}
                      onClick={() => {
                        navigate(`/team-details/${member.id}`, {
                          state: { member },
                        });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <div className="overflow-hidden rounded-xl ">
                        <AsyncImage
                          src={getImageUrl(member.image)}
                          alt={member.name}
                          className="w-auto h-[380px] md:h-[575px] object-cover  duration-500"
                        />
                      </div>
                      <div className="absolute bottom-7 left-7 right-7 rounded-lg bg-black/60 backdrop-blur-lg p-4 text-white">
                        <h3 className="text-xl md:text-2xl font-semibold! mb-1 inter-font">
                          {member.name}
                        </h3>
                        <p className="text-sm md:text-lg text-gray-200">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>

      <section className="lifeatimza">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="subheading mb-2 text-center">Life @ Imza</h2>

          <p className="mb-24 mt-2 leading-relaxed!">
            A place where you can realise your full potential, nurture your
            dreams, and follow your passion! All of that with a daily dose of
            fun and laughter.
          </p>
        </div>
        <div className="">
          <div className="hidden md:grid grid-cols-4 grid-rows-3 gap-4 h-[1024px]">
            {displayImages.map((item, index) => (
              <div
                key={index}
                className={`
        relative overflow-hidden hover:[&>img]:scale-105 transition-all duration-500
        
        ${index === 6 ? "row-span-2" : ""}
        ${index === 8 ? "col-span-2" : ""}
        `}
                // ${index === 2 ? "col-span-2" : ""}
              >
                <img
                  src={item.image ? getImageUrl(item.image) : item}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                />

                {index === 9 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                    <button
                      className="flex flex-col items-center gap-2 text-white"
                      onClick={() => {
                        navigate("/gallery");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <span className="w-10">{imagePath.gallaryIcon}</span>
                      See More
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="grid md:hidden grid-cols-2 gap-4">
            {displayImages.map((item, index) => (
              <div
                key={index}
                className={`
      relative overflow-hidden bg-gray-200

      /* HEIGHTS */
      min-h-[160px]

      /* TALL IMAGE (right column) */
      ${index === 1 ? "row-span-2 min-h-[340px]" : ""}

      /* FULL WIDTH IMAGE */
      ${index === 3 ? "col-span-2 min-h-[200px]" : ""}
    `}
              >
                {/* OLD IMAGE */}
                <img
                  src={item.image ? getImageUrl(item.image) : item}
                  className={`
      absolute inset-0 w-full h-full object-cover
      
    `}
                />

                {/* NEW IMAGE */}
                {/* {tile.next && (
                  <img
                    src={tile.next}
                    className="absolute inset-0 w-full h-full object-cover slide-in-left"
                    onAnimationEnd={() => {
                      setTiles((prev) =>
                        prev.map((t, i) =>
                          i === index
                            ? { current: t.next, next: null, animating: false }
                            : t
                        )
                      );
                    }}
                  />
                )} */}

                {index === TOTAL_TILES - 1 && (
                  <div className="absolute inset-0 z-20 bg-black/50 flex items-center justify-center">
                    <button
                      className="flex cursor-pointer flex-col items-center gap-2 text-white text-base font-medium"
                      onClick={() => {
                        navigate("/gallery");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <span className="w-[38px]">{imagePath.gallaryIcon}</span>
                      See More
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="outcommitment text-center">
        <div className="text-center max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="subheading mb-2">Let Our Team Be Your New Team!</h2>

            <p className="mb-5 mt-2 leading-relaxed!">
              We don’t just sell homes we build futures. From empowering clients
              to developing industry experts, we’re always looking for motivated
              talent to join our high-performing team.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button
                className="btn2 w-full md:w-auto justify-center flex items-center gap-2 bg-primary!"
                // data-aos="fade-up"
                // data-aos-duration="700"
                // data-aos-delay="200"
                // data-aos-easing="ease-out-cubic"
                onClick={() => {
                  navigate("/careers");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                current openings
                {imagePath.longRightArrow}
              </button>
              <button
                className="btn3 w-full md:w-auto justify-center flex items-center gap-2"
                // data-aos="fade-up"
                // data-aos-duration="700"
                // data-aos-delay="200"
                // data-aos-easing="ease-out-cubic"
                onClick={() => {
                  window.location.href = "mailto:[hr@imza.ae]";
                }}
              >
                hr@imza.ae
                {imagePath.longRightArrow}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
