import React from "react";

import Rating from "../assets/images/rating.svg";
import Delivered from "../assets/images/projectdelivered.svg";
import Experience from "../assets/images/exprience.svg";
import Awards from "../assets/images/awards.svg";

import { imagePath } from "../components/imagePath";
import { NavLink } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-[#0B0B0B] text-white pt-0 pb-8 border-t border-zinc-900">
      <div
        className="bg-[#0F0F0F] py-9 mb-12 "
        data-aos="fade-up"
        data-aos-duration="300"
        data-aos-delay="200"
        data-aos-easing="ease-out-cubic"
      >
        <div className="px-4 xl:px-16 grid grid-cols-2 md:grid-cols-2 gap-y-4 lg:gap-y-0 lg:grid-cols-4 2xl:gap-8">
          <div className="flex items-center gap-2 md:gap-4 grow w-full ">
            <span className="w-auto h-8 md:h-10">
              <img src={Rating} alt="rating" className="w-auto h-full" />
            </span>

            <div>
              <p className="text-lg xl:text-2xl font-medium">110+</p>
              <p className="text-sm xl:text-lg text-[#A2A2A2]">
                Satisfied Customer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4 grow w-full lg:px-3 2xl:px-6">
            <span className="w-auto h-8 md:h-10">
              <img src={Delivered} alt="delivered" className="w-auto h-full" />
            </span>
            <div>
              <p className="text-lg xl:text-2xl font-medium">100+</p>
              <p className="text-sm xl:text-lg text-[#A2A2A2]">Units Sold</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4 grow w-full lg:px-3 2xl:px-6">
            <span className="w-auto h-8 md:h-10">
              <img
                src={Experience}
                alt="experience"
                className="w-auto h-full"
              />
            </span>
            <div>
              <p className="text-lg xl:text-2xl font-medium">10+</p>
              <p className="text-sm xl:text-lg text-[#A2A2A2]">
                Years of Experience
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4  grow w-full ">
            <span className="w-auto h-8 md:h-10">
              <img src={Awards} alt="awards" className="w-auto h-full" />
            </span>
            <div>
              <p className="text-lg xl:text-2xl font-medium">5+</p>
              <p className="text-sm xl:text-lg text-[#A2A2A2]">
                Awards Winning
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-6 xl:px-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 xl:gap-12 my-10! lg:mt-20! lg:mb-16">
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-[#9A9A9A]">
            <li>
              <NavLink
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/our-team"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                Our Team
              </NavLink>
            </li>
          </ul>
        </div>
        {/* <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Sell / Rent</h4>
          <ul className="space-y-3 text-sm text-[#9A9A9A]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Buy Property
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Lease Property
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Sell Property
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Rent Property
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Evaluate
              </a>
            </li>
          </ul>
        </div> */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Other</h4>
          <ul className="space-y-3 text-sm text-[#9A9A9A]">
            {/* <li>
              <NavLink
                to="/reelly-demo"
                className="hover:text-white transition-colors"
              >
                Reelly Properties Demo
              </NavLink>
            </li> */}
            {/* <li>
              <a href="#" className="hover:text-white transition-colors">
                Awards
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Podcasts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Blogs
              </a>
            </li> */}
            <li>
              <NavLink
                to="/projects"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors"
              >
                Contact Us
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/careers"
                className="hover:text-white transition-colors"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Careers
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="hidden md:inline-flex col-span-1"></div>
        <div className="col-span-1 lg:col-span-2 ">
          <h4 className="text-lg font-semibold mb-4">Connect</h4>
          <div className="space-y-4 text-sm text-[#9A9A9A]">
            <div className="grid grid-cols-3">
              <span className="hidden lg:inline-block">General Enquiry:</span>
              <a
                href="tel:+971562682329"
                className="col-span-2 text-[#9A9A9A] hover:text-white transition-colors"
              >
                +971 56 268 2329
              </a>
            </div>
            <div className="grid grid-cols-3">
              <span className="hidden lg:inline-block">Sales Enquiry:</span>
              <a
                href="tel:+971585332709"
                className="col-span-2 text-[#9A9A9A] hover:text-white transition-colors"
              >
                +971 58 533 2709
              </a>
            </div>
            <div className="grid grid-cols-3">
              <span className="hidden lg:inline-block">Email:</span>
              <a
                href="mailto:info@imza.ae"
                className="col-span-2 text-[#9A9A9A] hover:text-white transition-colors"
              >
                info@imza.ae
              </a>
            </div>
            <div className="grid grid-cols-3">
              <span className="hidden lg:inline-block">Address:</span>
              <a
                href="https://maps.app.goo.gl/PwuT724thNPhtH93A"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-3 lg:col-span-2 max-w-[250px] text-[#9A9A9A] hover:text-white transition-colors underline-offset-4 whitespace-normal "
              >
                Dubai, United Arab Emirates - Tecom, Damac Executive Heights,
                Office 1802
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-6 xl:px-16 pt-8 pb-16 ld:pb-0 flex flex-col-reverse md:flex-row justify-between items-center text-sm xl:text-base text-zinc-500 gap-4">
        <p>Imza © {new Date().getFullYear()} All Rights Reserved.</p>

        <div className="flex gap-6 lg:mr-auto lg:ml-12">
          <NavLink
            to="/privacy-policy"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </NavLink>
          <NavLink
            to="/terms-and-conditions"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-white transition-colors"
          >
            Terms & Conditions
          </NavLink>
        </div>
        <div className="flex gap-6">
          <a
            target="_blank"
            href="https://www.linkedin.com/company/imza-premium-properties-llc"
            className="hover:text-white transition-colors"
          >
            {imagePath.linkedin}
          </a>
          <a
            target="_blank"
            href="https://www.youtube.com/channel/UCDV7zENy8Rz83geZYetYJ3w"
            className="hover:text-white transition-colors"
          >
            {imagePath.youtube}
          </a>
          <a
            target="_blank"
            href="https://www.instagram.com/imza_premium_properties/?hl=en"
            className="hover:text-white transition-colors"
          >
            {imagePath.instagram}
          </a>
          <a
            target="_blank"
            href="https://www.facebook.com/p/Imza-Premium-Properties-LLC-61567632629321/"
            className="hover:text-white transition-colors"
          >
            {imagePath.facebook}
          </a>
        </div>
      </div>
    </footer>
  );
};
