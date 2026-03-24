import React from "react";

import HeroImage from "../assets/images/privacy.webp";
import AboutSection from "../assets/images/aboutsection.png";

import Hand from "../assets/images/hand.svg";

import Call from "../assets/images/call.svg";
import Location from "../assets/images/location.svg";
import Mail from "../assets/images/mail.svg";
import FullTeamImage from "../assets/images/fullteamimage.webp";
// import HappyFamily from "../assets/images/happyfamily.png";
import Member1 from "../assets/images/member1.png";
import Member2 from "../assets/images/member2.png";
import Member3 from "../assets/images/member3.png";

import { imagePath } from "../components/imagePath";

export const PrivacyPolicy = () => {
  return (
    <div className="services_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        {/* <div className="absolute inset-0 bg-[#0B1A22]/50"></div> */}
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Privacy Policy
        </h1>
      </section>
      <section className="contentarea">
        <div className="space-y-8">
          <h2 className="subheading mb-2" data-aos="fade-up">
            Privacy Policy
          </h2>
          <p
            className="mb-4"
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            Imza Premium Properties is a leading boutique real estate agency in
            Dubai, specializing in luxury residential, commercial, and
            investment properties. Guided by the meaning of Imza “signature” we
            deliver high value real estate solutions built on trust, precision,
            and measurable results.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium ">Consent</h4>
          <p>
            By using our website, you hereby consent to our Privacy Policy and
            agree to its terms.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium">
            Information We Collect
          </h4>
          <p>
            We collect information from you when you register on our website,
            place an order, subscribe to our newsletter, fill out a contact form
            or a survey. When ordering or registering on our website, we may ask
            for your contact information (such as name, email address, and phone
            number) and billing information (such as credit card number,
            expiration date).
          </p>
          <h4 className="inter-font mb-0 text-2xl font-medium">
            Information collected directly from you:
          </h4>
          <p className="mb-2">
            If you contact us directly, we may receive additional information
            such as
          </p>
          <ul>
            <li>Your name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name (if provided)</li>
            <li>Any content of the message or attachments you send</li>
            <li>Any other information you choose to provide</li>
          </ul>
          <h4 className="inter-font mb-0 text-2xl font-medium">
            Information during account registration or form submissions:
          </h4>
          <p className="mb-2">
            When you register for an account, submit an inquiry, or fill out a
            form, we may request:
          </p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Location or address</li>
            <li>Company information</li>
          </ul>
          <h4 className="inter-font mb-0 text-2xl font-medium">
            Third Party Privacy Policies
          </h4>
          <p>
            Imza Premium Properties’ Privacy Policy does not apply to
            third-party advertisers or other websites linked from our platform.
          </p>
          <p>
            We recommend reviewing the privacy policies of third-party providers
            to learn about:
          </p>
          <ul>
            <li>Their data practices</li>
            <li>How to opt out of certain tracking options</li>
          </ul>
          <h4 className="inter-font mb-0 text-2xl font-medium">Contact Us</h4>
          <p>
            If you have any questions or suggestions regarding our Privacy
            Policy, please contact us:
          </p>
          <h4 className="inter-font mb-0 text-2xl font-medium">
            Imza Premium Properties
          </h4>
          <ul>
            <li>
              <a href="mailto:info@imza.ae">info@imza.ae</a>
            </li>
            <li>Damac Executive Heights, Office 1802</li>
            <li>
              <a href="tel:+971585048905">+971 58 504 8905</a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
