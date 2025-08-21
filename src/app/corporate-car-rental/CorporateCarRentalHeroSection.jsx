import React from "react";
import VendorContactForm from "@/app/car-attachment/VenderContactForm"
import Container from "@/components/Container/Container";
import Link from "next/link";

const CorporateCarRentalHeroSection = ({bgBannerImage, bannerTitle, bannerDesc}) => {

  return (
    <div
      className="w-[100%] h-[532px] relative flex items-center  py-[18px] bg-cover"
      style={bgBannerImage}
    >
      <Container>
        <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
          <div className="text-white ">
            <h1 className="bg-gradient-to-r from-[#7C93E9] rounded-[4px] w-fit to-[#3D5FDD] text-[28px] font-black px-4 py-3">
              {bannerTitle}
            </h1>
            <h2 className="text-[24px] font-semibold mt-[24px] mb-[24px]">
              {bannerDesc}
            </h2>
            <button className="rounded-[12px] bg-[#FFFFFF] text-[#000088] px-4 py-2 text-[20px] font-semibold hover:scale-[1.05]">
              <Link href="/contact-us">Get Quote</Link>
            </button>
          </div>
          <div className="w-[380px]   bg-white/60 backdrop-blur-md  rounded-[12px] p-5 place-self-end">
            <div className="text-center text-[24px] text-white font-bold ">
              Contact Us
            </div>
            <div className="mt-7">
              <VendorContactForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CorporateCarRentalHeroSection;
