import React from "react";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import Container from "@/components/Container/Container";
import FAQSection from "@/section/FAQSection/FAQSection";
import Contact from "@/section/Contact/Contact";
import { B2bCollab } from "@/components/B2bComponent/B2bCollab";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
// ------------
import UserIcon from "@/assets/image/B2bImages/users.svg";
import IndiaIcon from "@/assets/image/B2bImages/india.svg";
import HeadPhone from "@/assets/image/B2bImages/headPhone.svg";
import Employee from "@/assets/image/B2bImages/employee.svg";
import Car from "@/assets/image/B2bImages/car.svg";

import AirportIcon from "@/assets/image/vendorImages/airportTransfer.svg";
import CarCategory from "@/assets/image/vendorImages/carCategory.svg";
import Cities from "@/assets/image/vendorImages/cities.svg";
import CustomerBase from "@/assets/image/vendorImages/customerBase.svg";
import EarnMoney from "@/assets/image/vendorImages/earnMoney.svg";
import HassleFree from "@/assets/image/vendorImages/hassleFree.svg";
import HeadPhone2 from "@/assets/image/vendorImages/headPhone.svg";
import Insurance from "@/assets/image/vendorImages/insurance.svg";
import Partner from "@/assets/image/vendorImages/partner.svg";
import WorkingHour from "@/assets/image/vendorImages/workingHour.svg";
// ------------------------------------
import CorporateEmployee from "@/assets/image/B2bImages/corporateEmployee.svg";
import VendorContactForm from "./VenderContactForm";
import Compliance from "@/assets/image/B2bImages/compliance.svg";
import Professional from "@/assets/image/B2bImages/professional.svg";
import Document from "@/assets/image/B2bImages/document.svg";
import Maintained from "@/assets/image/B2bImages/maintained.svg";
import Partner2 from "@/assets/image/B2bImages/partner2.svg";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import ArrowRightAltRoundedIcon from "@mui/icons-material/ArrowRightAltRounded";

export const metadata = {
  title: "Attach Your Car | Car Attachment with WTicabs",
  description:
    "Attach your car with WTicabs and start earning with our reliable cab network. Partner with us for hassle-free bookings, great earnings, and 24/7 support. Join today!",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/car-attachment",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Attach Your Car | Car Attachment with WTicabs",
    description:
      "Attach your car with WTicabs and start earning with our reliable cab network. Partner with us for hassle-free bookings, great earnings, and 24/7 support. Join today!",
    alternates: {
      canonical: "https://www.wticabs.com/car-attachment",
    },
    siteName: "Wise Travel India Limited",
    image: "", // Add your image URL if available
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Vendor Registration - WTicabs",
  url: "https://www.wticabs.com/vendor-registration",
  about: {
    "@type": "Organization",
    name: "WTicabs",
    url: "https://www.wticabs.com/",
    logo: "https://www.wticabs.com/images/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "09250057902",
      contactType: "customer service",
      email: "info@wticabs.com",
    },
  },
};
// car-attachmentvendor-registration
const VendorRegistration = () => {
  const bgBannerImage = {
    backgroundImage: `url(${CS.src})`,
  };
  const partnerData = [
    {
      text: "Trusted Car Rental Platform",
      icon: Partner.src,
    },
    {
      text: "Flexible Working Hours",
      icon: WorkingHour.src,
    },
    {
      text: "Airport  Transfer Business",
      icon: AirportIcon.src,
    },
    {
      text: "Earn Good Money",
      icon: EarnMoney.src,
    },
    {
      text: "100+ Running Cities",
      icon: Cities.src,
    },
    {
      text: "Option to Choose Ride Category",
      icon: CarCategory.src,
    },
    {
      text: "Hassle-Free Payments",
      icon: HassleFree.src,
    },
    {
      text: "Access to A Large Customer Base",
      icon: CustomerBase.src,
    },
    {
      text: "Accidental Insurance",
      icon: Insurance.src,
    },
    {
      text: "24x7 Customer Support",
      icon: HeadPhone2.src,
    },
  ];
  const partnerRequire = [
    {
      title: "Valid Documents",
      img: Document.src,
      description: `Valid licenses and permits for your vehicle and drivers.`,
    },
    {
      title: "Well-maintained vehicles ",
      img: Maintained.src,
      description: `Well-maintained vehicles that meet our quality standards.`,
    },
    {
      title: "Professional Drivers",
      img: Professional.src,
      description: `Professional and courteous drivers who prioritize customer satisfaction.`,
    },
    {
      title: "Compliance & safety regulations",
      img: Compliance.src,
      description: `Valid licenses and permits for your vehicle and drivers.`,
    },
  ];
  return (
    <div className="mx-auto bg-[#EDEDF3]">
      <ScriptSchema schemaData={schemaData} />
      <div
        className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
        style={bgBannerImage}
      >
        <Container>
          <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
            <div className="text-white flex flex-col gap-4">
              <h1 className=" w-fit  rounded-[8px] bg-white text-blue-950 text-[28px] font-semibold px-3 py-0.5">
                Attach Your Car with WTicabs
              </h1>
              <h2 className="text-[20px] font-medium ">
                Attach your car with WTi and start earning effortlessly with
                reliable bookings and assured payouts. Contact us today!
              </h2>
              <p className="text-[16px] bg-white/30 backdrop-blur-md w-fit px-3 py-1 rounded-[4px]">
                Contact Us Now <ArrowRightAltRoundedIcon />
              </p>
            </div>
            <div className="w-[380px]   bg-white/60 backdrop-blur-md  rounded-[12px] p-5 place-self-end">
              <h2 className="text-center text-[24px] text-white font-bold ">
                Contact us
              </h2>
              <div className="mt-7">
                <VendorContactForm />
              </div>
            </div>
          </div>
        </Container>
      </div>
      <div className="w-full bg-white">
        <B2bCollab />
      </div>

      <Container>
        {/* Driver Image */}
        <div className="grid grid-cols-2 gap-8 items-center justify-between py-[60px]">
          <div className="flex flex-col gap-[22px]  place-self-start">
            <h2 className="text-[28px] font-semibold text-[#000088]">
              Attach Your Car with WTicabs & Earn More!
            </h2>
            <div className="flex flex-col gap-3">
              <p className="text-[#585858]">
                Turn your car into a steady source of income by partnering with
                WTicabs. We offer a seamless onboarding process, assured
                bookings, and timely payouts, ensuring a hassle-free experience
                for our partners. Whether you own a sedan, SUV, or premium
                vehicle, we welcome you to be part of our growing network and
                maximize your earnings.
              </p>
              <p className="text-[#585858]">
                As a WTicabs partner, you get access to a reliable customer
                base, transparent fare settlements, and 24/7 support. Drive on
                your terms with flexible working hours and enjoy the benefits of
                a trusted and professional ride-hailing platform. Join us today
                and start earning with confidence!
              </p>
            </div>
          </div>
          <div className="relative">
            <img src={DriverImage.src} alt="" className="w-[564px] h-[304px]" />
            <p
              className="absolute z-10 -left-4 -bottom-4 text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600] w-fit px-6 py-4 rounded-[12px]"
              style={{
                boxShadow: `
              rgba(235, 132, 12, 0.4) 5px -5px, 
              rgba(235, 132, 12, 0.3) 10px -10px
          
            `,
              }}
            >
              <span className="font-extrabold text-[40px]">20+</span>
              <br />
              <span className="font-medium text-[24px]">years Experience</span>
            </p>
          </div>
        </div>
        {/* Partners */}
        <div className="py-[60px] flex flex-col gap-20">
          <h2 className="text-[32px] font-semibold text-[#000088] text-center">
            Why Choose WTicabs as Your Preferred Partner?
          </h2>
          {/* our support and expansion */}
          <div className="grid grid-cols-5 gap-x-5 gap-y-8">
            {partnerData?.map((item, i) => (
              <div className="w-[230px] h-[180px]" key={i}>
                <div className="w-[230px] h-[140px] border rounded-[12px] border-[#D1D1FF] bg-white flex items-center justify-center relative">
                  <span className="absolute -top-[40px] bg-white shadow-md rounded-full p-4 h-[80px] w-[80px] flex items-center justify-center z-10 ">
                    <img src={item.icon} alt="" className="w-[80px] h-[80px]" />
                  </span>{" "}
                  <h3 className="text-[#494949] font-medium text-[20px] text-center px-2 pt-5">
                    {item.text}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      {/* Partner requirement */}
      <div className="bg-white w-full">
        <Container>
          <div className="py-[60px]">
            <div className="flex justify-center items-center">
              <div className="w-[627px] text-center">
                <h2 className="text-[#000088] text-[32px] font-semibold ">
                  Partner Requirements
                </h2>
                <p className="text-[24px] text-[#484848]">
                  To ensure a successful partnership, we require the following
                </p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-5 mt-10">
              {partnerRequire.map((item, i) => {
                return (
                  <div
                    key={i}
                    className=" rounded-[12px] p-[24px] bg-[#fff] shadow-[0px_5px_15px_rgba(0,0,0,0.35)]"
                  >
                    <div className="flex flex-col gap-5">
                      <div>
                        <img
                          src={item?.img}
                          alt=""
                          className="w-[230px] h-[172px]"
                        />
                      </div>
                      <div className="mt-7">
                        <h3 className="text-[24px] text-center text-[#7878FF] font-bold">
                          {item.title}
                        </h3>
                        <p className="text-[#646464] text-center mt-4">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
        <div></div>
      </div>
      <div>
        <Container>
          <div className="py-[60px]">
            <div>
              <h2 className="text-[32px] text-[#000088] text-center font-semibold">
                How to Become a Partner
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-12 items-center mt-10">
              <div>
                <div className="text-[#616161] font-medium px-[24px] py-[40px] rounded-[12px] bg-white  flex flex-col gap-2 shadow-[0px_5px_15px_rgba(0,0,0,0.35)]">
                  <p className="flex gap-2 ">
                    <span>1.</span>{" "}
                    <span className="text-[16px]">
                      Fill out the Partner/Vendor Application Form on our
                      website.
                    </span>
                  </p>
                  <p className="flex gap-2 ">
                    <span>2.</span>{" "}
                    <span>
                      Provide the necessary documents and details for
                      verification.
                    </span>
                  </p>
                  <p className="flex gap-2 ">
                    <span>3.</span>{" "}
                    <span>
                      Undergo a thorough verification process to ensure
                      compliance and reliability.
                    </span>
                  </p>

                  <p className="flex gap-2 ">
                    <span>4.</span>{" "}
                    <span>
                      Sign the partnership agreement, solidifying our commitment
                      to mutual success.
                    </span>
                  </p>
                  <p className="flex gap-2 ">
                    <span>5.</span>{" "}
                    <span>
                      Attend an orientation and training session to familiarize
                      yourself with our platform and procedures.
                    </span>
                  </p>
                  <p className="flex gap-2 ">
                    <span>6.</span>{" "}
                    <span>
                      Start receiving bookings and serving our valued customers,
                      while earning a respectable income.
                    </span>
                  </p>
                </div>
              </div>
              <div>
                <img src={Partner2.src} alt="" />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Contact />
      <FAQSection />
    </div>
  );
};

export default VendorRegistration;
