"use client";
import React, { useEffect, useState } from "react";
import HeroSectionBgImg from "@/assets/image/hero_section_mobile_bg_img.svg";
import { useDispatch, useSelector } from "react-redux";
import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import CabSearchEngineWrapperMobile from "../searchEngineMobile/CabSearchEngineWrapperMobile/CabSearchEngineWrapperMobile";
import OfferSectionMobile from "@/section/OffferSection/OfferSectionMobile";
import HeroSectionBgImgMobile from "@/assets/image/travel_agent_mobile_bg_img.svg";
import ActiveCabsTabImg from "@/assets/image/active_cabs_mobile_img.svg";
import InActiveCabsTabImg from "@/assets/image/inactive_cabs_mobile_img.svg";
import ActiveSelfDriveTabImg from "@/assets/image/active_selfdrive_tab_img.svg";
import InActiveSelfDriveTabImg from "@/assets/image/inactive_selfdrive_tab_img.svg";
import FAQSection from "@/section/FAQSection/FAQSection";
import { userTypeMap } from "@/utils/searchEngineMap";
import homeBanner from "@/components/BannerComponents/HomeBanner";
import HomeBanner from "@/components/BannerComponents/HomeBanner";
const tabsOption = [
  {
    activeImg: ActiveCabsTabImg,
    inaActiveImg: InActiveCabsTabImg,
    tabName: "Cabs",
  },
  {
    activeImg: ActiveSelfDriveTabImg,
    inaActiveImg: InActiveSelfDriveTabImg,
    tabName: "Self Drive",
  },
];

const HomeHeroSectionMobile = () => {
  const [selectedTabOption, setSelectedTabOption] = useState(0);
  const a= useSelector(
    (store) => store.userFormReducer
  );
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );


  return (
    <>
      <div className="bg-[#EDEDF3] pb-6">
        <div className="relative w-full">
          <img
            src={
              userType !== userTypeMap.NORMAL
                ? HeroSectionBgImgMobile.src
                : HeroSectionBgImg.src
            }
            alt=""
            className="h-[390px] object-cover w-full rounded-b-[20px]"
          />
        </div>
        <div className="absolute px-3 top-[72px] left-[50%] translate-x-[-50%]  w-full">
          <div className="flex flex-col justify-center items-center">
            <div className="flex rounded-[12px] bg-[#fff]">
              {tabsOption.map((item, index) => {
                return (
                  <TabOption
                    img={item}
                    tabName={item.tabName}
                    selectedTabOption={selectedTabOption}
                    setSelectedTabOption={setSelectedTabOption}
                    i={index}
                    key={index}
                  />
                );
              })}
            </div>
          </div>
          <div className="flex justify-center w-full relative ">
            <CabSearchEngineWrapperMobile />
          </div>
          <HomeBanner />
          <OfferSectionMobile />
          <FAQSection />
          <div className="w-full h-10"></div>
        </div>
      </div>
    </>
  );
};

export default HomeHeroSectionMobile;

const TabOption = (props) => {
  const { img, tabName, i, selectedTabOption, setSelectedTabOption } = props;
  const dispatch = useDispatch();

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  return (
    <>
      <div
        className={`flex gap-3 cursor-pointer items-center rounded-[12px] ${
          selectedTabOption == i
            ? userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
            : userType === userTypeMap.TRAVEL_AGENT
            ? "bg-white"
            : "bg-[#F1F1F1]"
        }`}
        onClick={() => {
          if (i == 0) {
            setSelectedTabOption(i);
          } else {
            dispatch(showToast("Coming Soon !"));
            setTimeout(() => {
              dispatch(hideToast());
            }, 2000);
            // alert("Coming soon !");
            // window.open(`https://www.wticarrental.ae/`, "_blank", "noopener,noreferrer");
          }
        }}
      >
        <div
          className={`flex  py-3 px-6 ${
            selectedTabOption == i && " rounded-e-[12px]"
          }`}
        >
          <div className={`flex items-center gap-1`}>
            <img
              src={
                selectedTabOption == i
                  ? img.activeImg.src
                  : img.inaActiveImg.src
              }
              alt=""
            />
            <span
              className={`text-[16px] ${
                selectedTabOption == i ? "text-[#fff] " : "text-[#505050]"
              } font-medium leading-3`}
            >
              {tabName}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
