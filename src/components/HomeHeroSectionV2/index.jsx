import React, { useEffect, useState } from "react";
import SearchEngineBannerV2 from "@/assets/image/SearchEngineBannerV2.svg";
import SearchEngineBannerTAV2 from "@/assets/image/bg_img_desktop_ta_v2.svg";
import ServiceTabBar from "./components/ServiceTabBar";
import { servicesTabOption } from "@/constant/constants";
import SearchTabOption from "./components/SearchTabOption";
import CabSearchEngineWrapperV2 from "../SearchEngineV2/desktop/cabsSearchEngineV2";
import { usePathname } from "next/navigation";
import HeroSectionHeading from "./components/HeroSectionHeading";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";

const HomeHeroSectionV2 = () => {
  const [bgImageState, setBgImageState] = useState(null);
  const [selectedServiceOption, setSelectedServiceOption] = useState(null);
  const pathname = usePathname();
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT; // compare user is TA or not 

  // set service handler
  const onSelectServiceHandler = (serviceValue) => {
    setSelectedServiceOption(serviceValue);
  };

  useEffect(() => {
    if (isTravelAgent) {
      setBgImageState(SearchEngineBannerTAV2.src);
    } else {
      setBgImageState(SearchEngineBannerV2.src);
      // setBgImageState("https://blu-smart.com/assets/images/homeSlider.png");
    }

    // selectedServiceOption is null set first service cabs
    if (selectedServiceOption == null) {
      onSelectServiceHandler(servicesTabOption[0]);
    }
  }, [isTravelAgent]);

  // selectedServiceOption is null
  if (!selectedServiceOption) {
    return <></>;
  }

  return (
    <>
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
        <div className="flex flex-col gap-6 items-center w-full">
          <HeroSectionHeading isTravelAgent={isTravelAgent} />
          <ServiceTabBar
            selected={selectedServiceOption}
            list={servicesTabOption}
            onClick={(selectedValue) => {
              onSelectServiceHandler(selectedValue);
            }}
            isTravelAgent={isTravelAgent}
          />

          {selectedServiceOption && (
            <React.Fragment>
              {selectedServiceOption?.value === "CABS" ? (
                <CabSearchEngineWrapperV2 />
              ) : (
                <></>
              )}
            </React.Fragment>
          )}
        </div>
      </div>
    </>
  );
};

export default HomeHeroSectionV2;
