import React from 'react';
import StripBannerImage from "@/assets/UberBlackImages/StripBanner.svg";
import Link from 'next/link';
import Container from '../Container/Container';

const StripBanner = () => {
  const bgBannerImage = {
    backgroundImage: `url(${StripBannerImage.src})`,
  };

  return (
    <Container>
      <div
        className="relative bg-cover bg-center h-[200px] rounded-[12px] my-[40px] mx-[16px] md:mx-0"
        style={bgBannerImage}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-[12px]" />

        {/* Text */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <Link href="/join-uber-black-driver-fleet">
            <h2 className="text-center text-white text-[26px] px-4 font-bold">
              Drive Premium. Drive FleetPro
            </h2>
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default StripBanner;
