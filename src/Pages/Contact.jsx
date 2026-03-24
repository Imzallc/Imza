import React, { useState } from "react";
import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import { imagePath } from "../components/imagePath";

import HeroImage from "../assets/images/contact.webp";

import Hand from "../assets/images/hand.svg";
import Flag from "../assets/images/Flag.svg";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="contact-page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-[#0B1A22]/50"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Contact Us
        </h1>
      </section>
      <ContactForm />

      <section className="">
        <div
          className="w-full h-[640px] bg-slate-200 overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1806.6052941916664!2d55.17209811870899!3d25.094731801321537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b03fa704a41%3A0xb2511b61b75eefc9!2sImza%20Premium%20Properties%20L.L.C!5e0!3m2!1sen!2sin!4v1767975888110!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            className="filter "
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="EMZA Location"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
