import React from "react";
import aboutSection from "@/assets/image/AboutImages/aboutSection.svg";

const AboutSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6 md:gap-10 py-[40px] md:py-16 px-4 md:px-0 items-center">
        <img src={aboutSection.src} alt="About Us" className="w-full max-w-[100%] h-auto" />

      <div>
        <h3 className="text-[24px] text-[#7878FF] font-semibold leading-[24px] pb-[10px]">
          About Us
        </h3>
        <div className="flex flex-col gap-3 md:gap-4">
          <h2 className="text-[22px] md:text-[28px] font-bold md:leading-[40px] leading-[32px]">
            Experience top-notch cab services with WTicabs now.
          </h2>
          <div className="text-[14px] md:text-[20px] leading-[20px] md:leading-[24px] text-[#585858] font-normal">
            <p className="mb-[14px]">
              Whether you need a ride to the airport, railway station pick & drop, outstation travel,
              a comfortable commute to work, or a reliable transportation solution for your clients,
            </p>
            <p>
              WTi cabs has got you covered. Our well-maintained fleet of vehicles and professional 
              drivers guarantee your safety and comfort throughout your journey. With round-the-clock 
              availability, you can rely on us at any time, day or night.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
