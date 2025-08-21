import React from "react";
import AirportBanner from "@/assets/airport/AirportBanner.svg";

const B2cAirportCabsInner = (props) => {
  const banner = props.banner;

  const bgBannerImage = {
    backgroundImage: `url(${AirportBanner.src})`,
  };

  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div
        className="w-full h-[440px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] "
        style={bgBannerImage}
      >
        <div className="items-center justify-between ">
          <div className="text-white pt-40">
            <h1 className="text-center text-[40px] font-bold">
              {banner?.title}
            </h1>
            <p className="text-center	text-[20px] mb-7">{banner?.desc}</p>
            <p className="text-center">
              <button className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[12px_20px] text-[20px] rounded-[12px] ">
                <a href="/">Book Now</a>
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2cAirportCabsInner;
