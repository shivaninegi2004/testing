import React, { useEffect, useState } from "react";
import CabsServicesTabBar from "./component/CabsServicesTabBar";
import { usePathname, useRouter } from "next/navigation";
import AirportEngineV2 from "./enginesV2/AirportEngineV2";
import OneWayEngineV2 from "./enginesV2/OneWayEngineV2";
import RoundTripEngineV2 from "./enginesV2/RoundTripEngineV2";
import HourlyRentalEngineV2 from "./enginesV2/HourlyRentalEngineV2";

const CabSearchEngineOtpArr = [
  {
    text: "Airport",
    to: "airport-cabs",
  },
  {
    text: "Outstation One-Way",
    to: "outstation-cabs",
  },
  {
    text: "Outstation Round-Trip",
    to: "outstation-roundtrip",
  },
  {
    text: "Hourly Rental",
    to: "car-rental",
  },
];

const CabSearchEngineWrapperV2 = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const pathname = usePathname();
  const route = useRouter();

  const onSelectCabsServiceHandler = (cabsServiceValue) => {
    setSelectedOption(cabsServiceValue);
    route.push(cabsServiceValue?.to);
  };

  useEffect(() => {
    if (pathname == "/airport-cabs") {
      setSelectedOption(CabSearchEngineOtpArr[0]);
    } else if (pathname == "/outstation-cabs") {
      setSelectedOption(CabSearchEngineOtpArr[1]);
    } else if (pathname == "/outstation-roundtrip") {
      setSelectedOption(CabSearchEngineOtpArr[2]);
    } else if (pathname == "/car-rental") {
      setSelectedOption(CabSearchEngineOtpArr[3]);
    } else {
      setSelectedOption(CabSearchEngineOtpArr[0]);
    }
  }, [pathname]);

  return (
    <div className="flex flex-col gap-2 w-full">
      <CabsServicesTabBar
        list={CabSearchEngineOtpArr}
        selected={selectedOption}
        onClick={(value) => onSelectCabsServiceHandler(value)}
      />
      <div className="w-full">
        {selectedOption?.to == "airport-cabs" ? (
          <AirportEngineV2 />
        ) : selectedOption?.to == "outstation-cabs" ? (
          <OneWayEngineV2 />
        ) : selectedOption?.to == "outstation-roundtrip" ? (
          <RoundTripEngineV2 />
        ) : selectedOption?.to == "car-rental" ? (
          <HourlyRentalEngineV2 />
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default CabSearchEngineWrapperV2;
