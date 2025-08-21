"use client";
import React, { useEffect, useState } from "react";
import HeroSectionBgImg from "../../assets/image/hero_section_bg_img.svg";
import ActiveCabsTabImg from "../../assets/image/active_cabs_tab_img.svg";
import TravelAgentTabImg from "../../assets/image/travel_agent_cabs_tab_img.svg";
import InActiveCabsTabImg from "../../assets/image/inactive_cabs_tab_img.svg";
import ActiveSelfDriveTabImg from "../../assets/image/active_selfdrive_tab_img.svg";
import InActiveSelfDriveTabImg from "../../assets/image/inactive_selfdrive_tab_img.svg";
// import DoubleArrowDropdownImg from "../../assets/image/double_dropdown_arrow_img.svg";
import CabSearchEngine from "../SearchEngine/CabSearchEngine";
import SelfDriveSearchEngine from "../SearchEngine/SelfDriveSearchEngine";
import AirportEngine from "../SearchEngine/CabSearchEngine/AirportEngine";
import CabSearchEngineWrapper from "../SearchEngine/CabSearchEngine/CabSearchEngineWrapper";
import SelfDriveSearchEngineWrapper from "../SearchEngine/SelfDriveSearchEngine/SelfDriveSearchEngineWrapper";
import FlightIcon from "@mui/icons-material/Flight";
import DirectionsTransitFilledIcon from "@mui/icons-material/DirectionsTransitFilled";
import { getsearchEngineBgImage } from "@/lib/api_calls/searchInventory/api_calls_function";
import { baseUrl } from "@/baseUrl";
import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import { useDispatch, useSelector } from "react-redux";
import TextSlider from "./TextSlider";
import TravelAgentBgImg from "@/assets/image/travel_agent_bg_img.svg";
import { userTypeMap } from "@/utils/searchEngineMap";
import BannerBGImage from "@/assets/image/bannerBanner.svg";

export const tabsOption = [
  {
    activeImg: ActiveCabsTabImg,
    inaActiveImg: InActiveCabsTabImg,
    travel_agent: TravelAgentTabImg,
    tabName: "Cabs",
  },
  {
    activeImg: ActiveSelfDriveTabImg,
    inaActiveImg: InActiveSelfDriveTabImg,
    tabName: "Self Drive",
  },
];
const bgImage = {
  backgroundImage: `url(${HeroSectionBgImg.src})`,
};

const HomeHeroSection = () => {
  const [selectedTabOption, setSelectedTabOption] = useState(0);
  const [bgImageState, setBgImageState] = useState(null);

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const getbgImageHandler = async () => {
    try {
      if (userType === userTypeMap.TRAVEL_AGENT) {
        setBgImageState(TravelAgentBgImg.src);
      } else {
        setBgImageState(BannerBGImage.src);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getbgImageHandler();
  }, [userType]);

  return (
    <div
      className="my_bg_image flex flex-col items-center relative w-full pb-[96px] pt-[140px]"
      style={
        bgImageState != null
          ? {
              backgroundImage: `url(${bgImageState})`,
            }
          : null
      }
    >
      <div
        className={`w-[1200px] mx-auto relative ${
          userType === userTypeMap.TRAVEL_AGENT ? "bg-white" : "bg-[#DEDEEB]"
        }   rounded-[8px] ease-linear duration-150`}
      >
        <div className="w-full flex px-5 pb-[40px] pt-[92px]">
          <div className="bg-white absolute items-end left-[50%] -translate-x-[50%] -top-[40px] flex px-6 gap-4 justify-evenly  z-50 rounded-[8px] shadow-[0px_3px_20px_0px_#0000001F]">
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
          {/* ----- train and flight section ----- */}
          {/* <div className=" absolute items-end right-[0%] -translate-x-[0%] border border-white -top-[60px] flex gap-4 justify-evenly  z-50 rounded-[8px] overflow-hidden shadow-[0px_3px_20px_0px_#0000001F] text-[14px]">
            <button className="p-2.5 text-[#000088] bg-white rounded-[8px] flex items-center gap-1">
              <span className="transform rotate-45">
                <FlightIcon style={{ fontSize: "18px" }} />
              </span>
              <span>Track Your flight</span>
            </button>
            <button className="p-2.5 text-[white] flex items-center gap-1">
              <span>
                <DirectionsTransitFilledIcon style={{ fontSize: "18px" }} />
              </span>
              <span>Track Your train</span>
            </button>
          </div> */}

          <div className="flex justify-center w-full relative">
            {/* ------ side slider up ------ */}
            <h1 className="absolute left-0 -top-[50px] z-50 overflow-hidden text-[15px] text-[#565656]">
              Online Cab Booking
            </h1>

            {/* <TextSlider /> */}
            {/* <div className="absolute right-[0%] -translate-x-[0%] -top-[40px] z-50 overflow-hidden ">
              <div className="scrolling-words-container">
                <div className="scrolling-words-box">
                  <ul className="scrolling-list text-[#565656]">
                    <li className="flex items-center gap-2">
                      <SupportAgentIcon style={{ fontSize: "20px" }} />
                      <span>24/7 Customers Support</span>{" "}
                    </li>
                    <li className="flex items-center gap-2">
                      <ThumbUpOffAltIcon style={{ fontSize: "20px" }} />{" "}
                      <span>Hassle free bookings </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <StarBorderPurple500OutlinedIcon
                        style={{ fontSize: "20px" }}
                      />
                      <span>Best Cabs Offers</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div> */}
            {/* side slider end--- */}

            {selectedTabOption == 0 ? (
              <CabSearchEngineWrapper />
            ) : (
              // <CabSearchEngine />
              <SelfDriveSearchEngineWrapper />
              // <SelfDriveSearchEngine />
            )}
          </div>
        </div>
      </div>
      {/* <div className="w-full">
        <div className="w-full flex flex-col">
          <div className="flex justify-center items-center gap-3">
            <img src={DoubleArrowDropdownImg.src} alt="" />
            <span>Explore more</span>
            <img src={DoubleArrowDropdownImg.src} alt="" />
          </div>
        </div>
        <div className="bg-[#d62424] h-[80px] w-[80%] mx-auto rounded-[12px] shadow-[0px_3px_30px_0px_#4A4A4A1F]"></div>
      </div> */}
    </div>
  );
};

export default HomeHeroSection;

const TabOption = (props) => {
  const { img, tabName, i, selectedTabOption, setSelectedTabOption } = props;
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const dispatch = useDispatch();
  return (
    <>
      <div
        className={`flex flex-col w-[120px] gap-3 cursor-pointer p-4 broder border-b-2 ${
          selectedTabOption == i
            ? userType === userTypeMap.TRAVEL_AGENT
              ? "border-[#0075FF]"
              : "border-[#EB840C]"
            : "border-transparent"
        } items-center`}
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
        <img
          src={
            selectedTabOption == i
              ? userType === userTypeMap.TRAVEL_AGENT
                ? img.travel_agent.src
                : img.activeImg.src
              : img.inaActiveImg.src
          }
          className={`${
            selectedTabOption == 0 ? "w-[57px] h-[36px]" : "size-[42px]"
          }`}
          alt=""
        />
        <span
          className={`text-[20px] ${
            selectedTabOption == i
              ? userType === userTypeMap.TRAVEL_AGENT
                ? "text-[#0075FF]"
                : "text-[#EB840C]"
              : "text-[#505050]"
          } font-medium leading-3`}
        >
          {tabName}
        </span>
      </div>
    </>
  );
};
