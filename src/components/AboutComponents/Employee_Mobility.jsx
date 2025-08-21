import React from "react";
import Employee_Mobility_BG from "@/assets/image/AboutImages/Employee_Mobility_BG.svg";

const Employee_Mobility = () => {
  const bgBannerImage = {
    backgroundImage: `url(${Employee_Mobility_BG.src})`,
  };
  return (
    <div className="w-full h-[300px] md:h-[344px] py-[18px] bg-cover" style={bgBannerImage}>
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-white z-10 px-4 md:px-0">
          <h2 className="text-[30px] md:text-[36px] font-bold text-center pb-[20px] leading-[36px]">
            Let’s Make Employee Mobility Smarter Together
          </h2>
          <p className="text-[14px] md:text-[20px] font-normal pb-[20px] text-center leading-[24px] md:leading-[28px]">
            Partner with us to transform your employee commute management
            process <br></br> by leveraging our custom-built solution.
          </p>
          <p className="text-center">
            <button className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[4px_10px] md:p-[8px_20px] text-[16px] md:text-[20px] rounded-[12px] leading-[36px]">
              <a href="/">Contact Us</a>
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Employee_Mobility;
