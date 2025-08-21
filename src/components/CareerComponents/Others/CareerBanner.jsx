import React from "react";
import Career_header from "@/assets/image/CareerImages/Career_header.svg";

const CareerBanner = () => {
  return (
    <div
      className="w-full h-[300px] sm:h-[400px] md:h-[484px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${Career_header.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}

      {/* Content */}
      <div className="relative text-white text-center px-4 md:px-8 z-10">
        <h1 className="text-[28px] sm:text-[36px] md:text-[48px] font-bold leading-tight mb-4">
          Career
        </h1>
        <h2 className="text-[20px] sm:text-[24px] md:text-[32px] font-black leading-snug">
          Join the WTI Cabs Family – Drive Your Career Forward!
        </h2>
      </div>
    </div>
  );
};

export default CareerBanner;
