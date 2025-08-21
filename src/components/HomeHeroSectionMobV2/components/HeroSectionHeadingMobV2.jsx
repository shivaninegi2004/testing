import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useSelector } from "react-redux";
import HeroSectionBgImgTAV2 from "@/assets/image/hero_section_bg_img_ta.svg";

const HeroSectionHeadingMobV2 = () => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;

  // className="my_bg_image flex flex-col items-center relative w-full pb-[96px] pt-[140px]"
  //     style={
  //       bgImageState != null
  //         ? {
  //             backgroundImage: `url(${bgImageState})`,
  //           }
  //         : null
  //     }

  return (
    <div
      className={`my_bg_image flex flex-col gap-1 items-center ${
        isTravelAgent ? "text-[#003E6E]" : "text-white"
      }  mb-10`}
     
    >
      <span className="font-normal leading-[20px]">
        On-Demand Rides, Anytime, Anywhere
      </span>
      <h4 className="font-bold leading-[20px]">
        Book your cab with WTi Today!
      </h4>
    </div>
  );
};

export default HeroSectionHeadingMobV2;
