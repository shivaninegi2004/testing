import HeroSectionBgImgV2 from "@/assets/image/hero_section_mobile_bg_img_v2.svg";
import HeroSectionBgImgTAV2 from "@/assets/image/hero_section_bg_img_ta.svg";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ServiceTabBarMobV2 from "./components/ServiceTabBarMobV2";
import { servicesTabOption } from "@/constant/constants";
import CabSearchEngineWrapperMobV2 from "../SearchEngineV2/mobile/cabsSearchEngineMobV2";
import HeroSectionHeadingMobV2 from "./components/HeroSectionHeadingMobV2";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";
import HomeBanner from "../BannerComponents/HomeBanner";
import OfferSectionMobile from "@/section/OffferSection/OfferSectionMobile";
import FAQSection from "@/section/FAQSection/FAQSection";

const HomeHeroSectionMobV2 = () => {
  const [selectedServiceOption, setSelectedServiceOption] = useState(null);
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;
  // set service handler
  const onSelectServiceHandler = (serviceValue) => {
    setSelectedServiceOption(serviceValue);
  };

  useEffect(() => {
    // selectedServiceOption is null set first service cabs
    if (selectedServiceOption == null) {
      onSelectServiceHandler(servicesTabOption[0]);
    }
  }, []);

  return (
    <div>
      <div className="relative">
        <div>
          <Image
            src={isTravelAgent ? HeroSectionBgImgTAV2 : HeroSectionBgImgV2}
            className="w-full rounded-b-[24px]"
            alt="img"
          />

          <div className="my_bg_image flex items-center flex-col w-full justify-center py-10 md:-mt-[64rem] sm:-mt-[32rem] -mt-[28rem]">
            <HeroSectionHeadingMobV2 />
            <ServiceTabBarMobV2
              selected={selectedServiceOption}
              list={servicesTabOption}
              onClick={(selectedValue) => {
                onSelectServiceHandler(selectedValue);
              }}
            />

            {selectedServiceOption && (
              <React.Fragment>
                {selectedServiceOption?.value === "CABS" ? (
                  <CabSearchEngineWrapperMobV2 />
                ) : (
                  <></>
                )}
              </React.Fragment>
            )}
          </div>
        </div>
        <div className="px-3">
          <HomeBanner />
          <FAQSection />
        </div>
      </div>
    </div>
  );
};

export default HomeHeroSectionMobV2;
