"use client";
import React, { useEffect, useState } from "react";
// import FooterWtiWhiteLogo from "../../assets/image/footer_wti_white_logo.svg";
import FooterWtiWhiteLogo from "../../assets/image/footer_wti_white_logo.svg";

import FooterFacebookImg from "../../assets/image/footer_facebook_img.svg";
import FooterTwitterImg from "../../assets/image/footer_twitter_img.svg";
import FooterLinkedInImg from "../../assets/image/footer_linkedin_img.svg";
import FooterYouTubeImg from "../../assets/image/footer_youtube_img.svg";
import FooterInstagramImg from "../../assets/image/footer_instagram_img.svg";
import FooterBgImg from "../../assets/image/footer_bg_img.svg";
import FooterCallImg from "../../assets/image/footer_call_img.svg";
import FooterMailImg from "../../assets/image/footer_mail_img.svg";
import FooterLocationImg from "../../assets/image/footer_location_img.svg";
import Link from "next/link";

import { useDispatch } from "react-redux";
import { openModal } from "@/lib/features/slices/loginModalSlice";
import useWindowDimession from "@/lib/hooks/useWindowDimession";

const bgImage = {
  backgroundImage: `url(${FooterBgImg.src})`,
};

const socialMediaArr = [
  {
    img: FooterFacebookImg,
    link: "https://www.facebook.com/WTicabs",
    alt: "",
  },
  {
    img: FooterTwitterImg,
    link: "https://x.com/wticabs",
    alt: "",
  },
  {
    img: FooterLinkedInImg,
    link: "https://www.linkedin.com/company/wti-cabs",
    alt: "",
  },
  {
    img: FooterYouTubeImg,
    link: "https://www.youtube.com/@wti_cabs",
    alt: "",
  },
  {
    img: FooterInstagramImg,
    link: "https://www.instagram.com/wti.cabs",
    alt: "",
  },
];

const companyLinksOption = [
  {
    text: "About Us",
    href: "/about",
  },
  {
    text: "Contact Us",
    href: "/contact-us",
  },
  {
    text: "Career",
    href: "/career",
  },
  {
    text: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    text: "Terms & Conditions",
    href: "/terms-of-use",
  },
  {
    text: "Investor Corner",
    href: "/investor-corner",
  },
];

const quickLinksOption = [
  {
    text: "Vendor Registration",
    href: "/car-attachment",
  },
  {
    text: "Newsletter",
    href: "/newsletter",
  },
  {
    text: "Offers",
    href: "/offers",
  },
  {
    text: "Blogs",
    href: "/blogs",
  },
  {
    text: "FAQ’s",
    href: "/faq",
  },
];

const serviceLinksOption = [
  {
    text: "Airport Cabs Services",
    href: "/",
  },
  {
    text: "Outstation Cabs Services",
    href: "/",
  },
  {
    text: "Hourly Rental",
    href: "/",
  },
  {
    text: "Corporate Mobility",
    href: "/workplace-commute",
  },
  {
    text: "Airport Counters",
    href: "/airport-counters",
  },
  {
    text: "FleetPro",
    href: "/fleet-pro",
  },
];

const Footer = () => {
  const { windowDimensions } = useWindowDimession();

  const dispatch = useDispatch();

  return (
    <>
      <div className="w-full my_bg_image" style={bgImage}>
        <div
          className={`${
            windowDimensions.width >= 1200 ? "w-[1200px]" : "w-full px-6"
          } mx-auto py-[80px]`}
        >
          <div className="w-full grid gap-6 lg:grid-cols-[1fr_4fr] grid-cols-[1fr_1fr]">
            <div className="flex flex-col">
              <div className="mb-5">
                <Link href="/">
                  <img src={FooterWtiWhiteLogo.src} width={160} alt="" />
                </Link>
                <br />
                <p className="text-[#E2E2F4] text-[12px] font-normal">
                  WTicabs is a reliable car rental service provider for airport
                  transfers, outstation trips, hourly rental and corporate
                  transportation services across the nation.
                </p>
              </div>
              <h3 className="text-[#ffffff] text-[20px] font-medium ">
                Follow Us
              </h3>
              <div className="flex gap-3 items-center">
                {socialMediaArr.map((item, index) => {
                  return (
                    <Link href={item.link} key={index}>
                      <img src={item.img.src} width={28} alt="" key={index} />
                    </Link>
                  );
                })}
              </div>
            </div>
            <div
              className={`grid ${
                windowDimensions.width >= 1200 ? "grid-cols-4" : "grid-cols-1"
              }`}
            >
              {windowDimensions.width > 1200 && (
                <React.Fragment>
                  <div>
                    <h3 className="text-[#FFFFFF] text-[20px] leading-[36px] font-medium mb-3">
                      Company
                    </h3>
                    <ul className="">
                      {companyLinksOption.map((item, index) => {
                        return (
                          <li
                            className="text-[14px] text-[#E2E2F4] font-normal leading-[16px] mb-3"
                            key={index}
                          >
                            <Link href={item?.href}>{item.text}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[#FFFFFF] text-[20px] leading-[36px] font-medium mb-3">
                      Quick Links
                    </h3>
                    <ul className="">
                      <li className="text-[14px] text-[#E2E2F4] font-normal leading-[16px] mb-3">
                        <button onClick={() => dispatch(openModal())}>
                          {"Login/Register"}
                        </button>
                      </li>
                      {quickLinksOption.map((item, index) => {
                        return (
                          <li
                            className="text-[14px] text-[#E2E2F4] font-normal leading-[16px] mb-3"
                            key={index}
                          >
                            <Link href={item.href}>{item.text}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[#FFFFFF] text-[20px] leading-[36px] font-medium mb-3">
                      Services
                    </h3>
                    <ul className="">
                      {serviceLinksOption.map((item, index) => {
                        return (
                          <li
                            className="text-[14px] text-[#E2E2F4] font-normal leading-[16px] mb-3"
                            key={index}
                          >
                            <Link href={item.href}>{item.text}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </React.Fragment>
              )}
              <div>
                <h3 className="text-[#FFFFFF] text-[20px] leading-[36px] font-medium mb-3">
                  Get in touch
                </h3>
                <div className="flex gap-3 items-center mb-3">
                  <img src={FooterCallImg.src} alt="" />
                  <p className="text-[#ffffff] font-normal text-[14px]">
                    <span>
                      <Link href="">011-45434500</Link>
                    </span>
                    ,<br />
                    <span>
                      <Link href="">+91 9250057902</Link>
                    </span>
                  </p>
                </div>
                <div className="flex gap-3 items-center mb-3">
                  <img src={FooterMailImg.src} alt="" />
                  <p className="text-[#ffffff] font-normal text-[14px]">
                    <span>
                       <Link href="">info@wticabs.com</Link>
                    </span>
                  </p>
                </div>
                <div className="flex gap-3 items-start mb-3">
                  <img src={FooterLocationImg.src} alt="" />
                  <p className="text-[#ffffff] font-normal text-[14px]">
                    <span>
                      3rd Floor, D21, Corporate Park, <br /> Sector-21, Dwarka,
                      <br /> New Delhi - 110077
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="py-5 border-t-[1px] border-[#e7e6e830]">
          <p className="text-[#ffffff] text-center text-nowrap md:text-[16px] text-[12px] whitespace-pre-wrap font-normal leading-[20px] ">
            Copyright by Wise Travel India Limited. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
