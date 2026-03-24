import React, { useState, useEffect } from "react";

import Logo from "../assets/images/logo.svg";
import { imagePath } from "./imagePath";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Flag from "../assets/images/Flag.svg";

import Member2 from "../assets/images/team2.png";
import RegisterInterestModal from "./RegisterInterestModal";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [showHeader, setShowHeader] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const [lastScrollY, setLastScrollY] = useState(0);

  const location = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20); // 👈 background trigger

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (menuOpen || open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen, open]);

  return (
    <>
      <header
        className={`
    header fixed top-0 w-full z-50
    transition-all duration-300 ease-in-out
    ${showHeader ? "translate-y-0" : "-translate-y-full"}
    ${
      menuOpen
        ? ""
        : scrolled
          ? "bg-black/40 backdrop-blur-lg"
          : "bg-transparent"
    }
  `}
      >
        <div
          className="mx-auto px-3 md:px-6 xl:px-16 h-20 flex items-center justify-between"
          data-aos="fade-down"
          data-aos-duration="300"
          data-aos-delay="200"
          data-aos-easing="ease-out-cubic"
        >
          <div className="flex items-center gap-2">
            <a href="/" className="mainlogo">
              <img src={Logo} alt="Imza Logo" />
            </a>
          </div>

          <nav
            className={`
                    topnav
                    lg:inline
                    hidden

                    relative h-auto 
                    z-40
                    w-auto
                    top-auto left-0
                    bg-transparent 
                    pt-0
                    transition-all duration-300 ease-in-out
                    lg:opacity-100 lg:visible lg:translate-y-0
                `}
          >
            <ul className="flex flex-col lg:flex-row items-center gap-4 xl:gap-6  py-6 lg:py-0">
              <li>
                <NavLink to="/home">Home</NavLink>
              </li>
              <li>
                <NavLink to="/about">About Us</NavLink>
              </li>
              <li>
                <NavLink to="/services">Services</NavLink>
              </li>
              <li>
                <NavLink to="/our-team">Our Team</NavLink>
              </li>
              <li>
                <NavLink to="/projects">Projects</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
          </nav>

          <div className="flex items-center ">
            <a
              href="tel:+971585332709"
              className="hidden md:flex mx-4 2xl:mx-12 items-center gap-2 text-white/90 hover:text-white text-base font-medium"
            >
              {imagePath.callIcon}

              <span>+971 58 533 2709 </span>
            </a>
            <button
              className="text-white  gap-2 flex-col items-end cursor-pointer [&>svg]:w-8 [&>svg]:h-auto mx-3 inline-flex lg:hidden togglemenu"
              onClick={() => {
                setMenuOpen(!menuOpen);
              }}
            >
              {/* {imagePath.menuIcon} */}
              <span
                className={`w-6 h-[0.0781rem]  transition-all duration-300 ease-in-out rounded-full bg-white ${
                  menuOpen ? "w-6 h-[0.0781rem] rotate-45 translate-y-1" : ""
                }`}
              ></span>
              <span
                className={`w-6 h-[0.0781rem]  transition-all duration-300 ease-in-out rounded-full bg-white ${
                  menuOpen
                    ? "w-6 h-[0.0781rem] -rotate-45 -translate-y-1.5"
                    : ""
                }`}
              ></span>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="btn1 hidden md:flex items-center gap-2 ml-3 "
            >
              Inquiry Now
              {imagePath.longRightArrow}
            </button>
          </div>
        </div>
      </header>

      <nav
        className={`
    fixed top-0 left-0 z-40
    w-full h-screen
    
    flex items-start justify-center
    flex-col
    px-16
    bg-black/40 backdrop-blur-lg
    transition-transform duration-1000 ease-in-out
    lg:hidden
    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
  `}
      >
        <ul className="flex flex-col items-start  gap-6 text-white text-lg">
          <li>
            <NavLink to="/home">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" onClick={closeMenu}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/our-team" onClick={closeMenu}>
              Our Team
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" onClick={closeMenu}>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
        </ul>

        <button
          onClick={() => {
            navigate("/contact");

            closeMenu();
          }}
          className="btn1 flex items-center gap-2  mt-10 bg-transparent! border border-white text-white! px-6!"
        >
          Inquiry Now
          {imagePath.longRightArrow}
        </button>
      </nav>

      <div className="fixedcontact flex flex-row w-full md:w-auto md:flex-col gap-4 fixed right-0 bottom-0 border-0 md:bottom-30 z-50 text-[10px] text-center bg-black/70 backdrop-blur-md px-2 py-2.5 md:py-4 text-white justify-evenly">
        <a
          href="mailto:info@imza.ae"
          className="flex flex-col gap-1 justify-center items-center text-center opacity-100 hover:scale-105 transition-all duration-300 ease-in-out "
        >
          <span className="inline-block">{imagePath.emailIcon}</span>
          Enquire
        </a>
        <a
          href="tel:+971585332709"
          className="flex flex-col gap-1 justify-center items-center text-center opacity-100 hover:scale-105 transition-all duration-300 ease-in-out "
        >
          <span className="inline-block">{imagePath.callIcon}</span>
          Call
        </a>

        <a
          href="https://api.whatsapp.com/send?phone=+971508310021&text=Ask Imza AI Now"
          className="flex flex-col gap-1 justify-center items-center text-center opacity-100 hover:scale-105 transition-all duration-300 ease-in-out leading-1.5"
        >
          <span className="inline-block">{imagePath.whatsappIcon}</span>
          <strong>Imza AI</strong>
          <small>Support Desk</small>
        </a>
      </div>

      <RegisterInterestModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};
