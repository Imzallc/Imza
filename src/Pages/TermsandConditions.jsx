import React from "react";

import HeroImage from "../assets/images/terms.webp";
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

export const TermsandConditions = () => {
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
          Terms & Conditions
        </h1>
      </section>
      <section className="contentarea">
        <div className="space-y-8">
          <h2 className="subheading mb-2" data-aos="fade-up">
            Terms & Conditions
          </h2>
          <p
            className="mb-4"
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            Welcome to the Imza Premium Properties website. Please read these
            Terms of Use of Imza Premium Properties carefully, as they govern
            your access to and use of this website. By accessing, browsing, or
            using this website, including its content, services, or features,
            you agree to be bound by these Terms of Use. If you do not agree,
            please discontinue use of the website immediately.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium ">Acceptance</h4>
          <p>
            By using this website (including all content, links, emails,
            services, information, and any future updates or modifications,
            collectively referred to as the “Content”), you acknowledge that you
            have read, understood, and agreed to these Terms of Use
          </p>
          <p>
            Your eligibility for any products or services offered through this
            website is subject to review, determination, and approval by the
            Company.
          </p>
          <p>You further agree that your use of this website shall not</p>

          <ul>
            <li>Violate any applicable laws or regulations</li>
            <li>
              Damage or harm the reputation of Imza Premium Properties or its
              affiliates
            </li>
            <li>Involve fraudulent, misleading, or unlawful activity</li>
            <li>
              Be relied upon as the sole basis for business, financial, or
              investment decisions, which you acknowledge are made at your own
              risk
            </li>
          </ul>

          <h4 className="inter-font mb-0 text-2xl font-medium">Copyright</h4>
          <p className="mb-0">
            © <strong>Imza Premium Properties</strong>. All Rights Reserved.
          </p>
          <p>
            All content displayed on this website, including text, images,
            graphics, logos, videos, documents, and their arrangement, is the
            property of the Company unless otherwise stated. Unauthorized
            reproduction, distribution, modification, or reuse of any content is
            strictly prohibited without prior written consent from the Company.
          </p>
          <h4 className="inter-font mb-0 text-2xl font-medium">Trademarks</h4>
          <p>
            All trademarks, service marks, logos, and brand identifiers
            displayed on this website are the property of Imza Premium
            Properties or its licensors, affiliates, contractors, or partners.
            Nothing on this website grants any license or right to use any
            trademark without the Company’s prior written permission.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium">No Warranty</h4>
          <p>
            The website and its content are provided on basis. Imza Premium
            Properties makes no warranties or guarantees, express or implied,
            regarding the accuracy, completeness, reliability, suitability,
            availability, or timeliness of the content.
          </p>
          <p>
            This includes, without limitation, implied warranties of
            non-infringement, merchantability, fitness for a particular purpose,
            security, compatibility, or freedom from errors or viruses.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium">
            Reservation of Rights
          </h4>
          <p>
            The Company reserves all rights not expressly granted in these Terms
            of Use, including the right to modify, suspend, or discontinue any
            part of the website or its services without prior notice.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium">
            Governing Law and Jurisdiction
          </h4>
          <p>
            These Terms of Use shall be governed by and interpreted in
            accordance with the laws of the United Arab Emirates. You agree to
            submit to the exclusive jurisdiction of the courts of the United
            Arab Emirates.
          </p>
          <h4 className="inter-font mb-0 text-2xl font-medium">Disclaimer</h4>
          <p>
            Imza Premium Properties makes no representations or warranties
            regarding the accuracy or reliability of the website’s content. Your
            use of this website is entirely at your own risk, and the Company
            shall not be liable for any damages resulting from such use.
          </p>

          <h4 className="inter-font mb-0 text-2xl font-medium">
            Terms of Use (RERA & DLD Aligned)
          </h4>
          <p>
            Welcome to the Imza Premium Properties website www.imza.ae, These
            Terms of Use govern your access to and use of the Website and its
            content. Imza Premium Properties operates in compliance with the
            regulations of the{" "}
            <strong>
              Dubai Land Department (DLD) and the Real Estate Regulatory Agency
              (RERA)
            </strong>
            .
          </p>
          <p>
            By accessing or using this Website, you confirm that you have read,
            understood, and agreed to be bound by these Terms of Use. If you do
            not agree, please refrain from using the Website.
          </p>
        </div>
      </section>
    </div>
  );
};
