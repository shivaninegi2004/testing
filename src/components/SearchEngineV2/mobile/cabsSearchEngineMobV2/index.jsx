import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AirportEngineMobV2 from "./enginesV2/AirportEngineMobV2";
import HourlyRentalEngineMobV2 from "./enginesV2/HourlyRentalEngineMobV2";
import CabsServicesTabBarMobV2 from "./component/CabsServicesTabBarMobV2";
import OutStationMobV2 from "./enginesV2/Outstataion/OutStationMobV2";
import HomeBanner from "@/components/BannerComponents/HomeBanner";
import FAQSection from "@/section/FAQSection/FAQSection";

const CabSearchEngineOtpArrMobile = [
  {
    text: "Airport",
    to: "airport-cabs",
    isOutstation: false,
    children: [],
  },
  {
    text: "Outstation",
    to: "outstation-cabs",
    isOutstation: true,
    children: [
      {
        text: "One Way",
        to: "outstation-cabs",
        isOutstation: true,
        children: [],
      },
      {
        text: "Round Trip",
        to: "outstation-roundtrip",
        isOutstation: true,
        children: [],
      },
    ],
  },
  {
    text: "Hourly Rental",
    to: "car-rental",
    isOutstation: false,
    children: [],
  },
];

const CabSearchEngineWrapperMobV2 = ({}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const pathname = usePathname();

  useEffect(() => {
    if (pathname == "/airport-cabs") {
      setSelectedOption(CabSearchEngineOtpArrMobile[0]);
    } else if (
      pathname == "/outstation-cabs" ||
      pathname == "/outstation-roundtrip"
    ) {
      setSelectedOption(CabSearchEngineOtpArrMobile[1]);
    } else if (pathname == "/car-rental") {
      setSelectedOption(CabSearchEngineOtpArrMobile[2]);
    } else {
      setSelectedOption(CabSearchEngineOtpArrMobile[0]);
    }
  }, [pathname]);

  const onSelectCabsServiceHandler = (value) => {
    setSelectedOption(value);
  };

  return (
    <div className="px-4 w-full">
      <CabsServicesTabBarMobV2
        list={CabSearchEngineOtpArrMobile}
        selected={selectedOption}
        onClick={(value) => onSelectCabsServiceHandler(value)}
      />
      <div className="w-full">
        {selectedOption?.to == "airport-cabs" ? (
          <AirportEngineMobV2 />
        ) : selectedOption?.to == "outstation-cabs" ||
          selectedOption?.to == "outstation-roundtrip" ? (
          <OutStationMobV2 outStationOption={selectedOption.children || []} />
        ) : selectedOption?.to == "car-rental" ? (
          <HourlyRentalEngineMobV2 />
        ) : (
          <></>
        )}

      </div>
    </div>
  );
};

export default CabSearchEngineWrapperMobV2;
