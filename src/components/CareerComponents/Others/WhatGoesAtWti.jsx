import React from "react";
import Container from "../../Container/Container";
import Img1 from "@/assets/image/CareerImages/img1.svg";
import Img2 from "@/assets/image/CareerImages/img2.svg";
import Img3 from "@/assets/image/CareerImages/img3.svg";
import Img4 from "@/assets/image/CareerImages/img4.svg";
import Img5 from "@/assets/image/CareerImages/img5.svg";
import Img6 from "@/assets/image/CareerImages/img6.svg";

const WhatGoesAtWti = () => {
  return (
    <div className="pt-4 sm:pt-20 pb-20 bg-[#E5E5ED] px-4 sm:px-10">
      <Container>
        {/* Title */}
        <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[32px] text-[#130B50] mt-4 sm:mt-0 font-medium text-center">
          Take a peep at what goes on at WTicabs!
        </h2>

        {/* Mobile View: Single Column Layout */}
        <div className=" sm:hidden mt-6  flex flex-col gap-4">
          {[Img1, Img2, Img3, Img4, Img5, Img6].map((img, index) => (
            <img
              key={index}
              src={img.src}
              alt={`Image ${index + 1}`}
              className="w-full h-auto object-contain rounded-lg"
            />
          ))}
        </div>

        {/* Desktop View: Your Exact Grid Layout */}
        <div className="hidden sm:grid mt-10 grid-cols-3 gap-4">
          {/* First Column */}
          <div className="flex flex-col gap-4">
            <img
              src={Img1.src}
              alt="Image 1"
              className="w-full h-1/2 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
            />
            <img
              src={Img2.src}
              alt="Image 2"
              className="w-full h-1/2 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
            />
            <img
              src={Img3.src}
              alt="Image 3"
              className="w-full h-1/2 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Second Column */}
          <div className="flex flex-col gap-4">
            <img
              src={Img4.src}
              alt="Image 4"
              className="w-full h-1/4 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
            />
            <img
              src={Img5.src}
              alt="Image 5"
              className="w-full h-3/4 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Third Column */}
          <img
            src={Img6.src}
            alt="Image 6"
            className="w-full h-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
          />
        </div>
      </Container>
    </div>
  );
};

export default WhatGoesAtWti;
