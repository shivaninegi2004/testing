import React from "react";
import Profile from "@/assets/image/B2bImages/profile.svg";
import WtiBlueLogoImg from "../../assets/image/wti_blue_logo_img.svg";
const CaseStudies = ({ item }) => {
  return (
    <div className=" w-[582px] h-[300px] p-5 flex items-center justify-between gap-5 bg-white rounded-[12px]">
      <div className="">
        <img
          src={item?.img}
          alt=""
          className="object-cover w-72 h-[260px] rounded-[12px]"
        />
      </div>
      <div className="w-fit h-[260px] flex flex-col justify-around gap-4 py-5">
        <p className="text-[#464646]">{item?.description}</p>
        <p className="block h-[1px] bg-[#CCCCCC]"></p>
        <div>
          <p className="text-[#7878FF] text-[18px] font-semibold">
            <img src={WtiBlueLogoImg.src} alt="" className="w-32" />
          </p>
          {/* <p>
            <span className="">Operations Head </span> |{" "}
            <span className="text-[#A2A2A2]">Picasso India Ltd.</span>
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
