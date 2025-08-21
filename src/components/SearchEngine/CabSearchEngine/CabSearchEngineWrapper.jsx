import React, { useEffect, useState } from "react";
import AirportEngine from "./AirportEngine";
import CheckedRadioButtonImg from "../../../assets/image/radio_button_checked_img.svg";
import UncheckedRadioButtonImg from "../../../assets/image/radio_button_unchecked_img.svg";
import OutStationOneWay from "./OutStationOneWay";
import OutStationTwoWay from "./OutStationTwoWay";
import HourlyRental from "./HourlyRental";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  getAvailableCabServicesWithCountryCode,
  getRecentMostSearches,
} from "@/lib/api_calls/searchInventory/api_calls_function";
import SearchUserCountryModal from "@/components/SearchUserCountryModal/SearchUserCountryModal";
import { usePathname, useRouter } from "next/navigation";
import { addTripCode } from "@/lib/features/slices/searchInventorySlice";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import { useCookies } from "react-cookie";
import { userTypeMap } from "@/utils/searchEngineMap";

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
// const CabSearchEngineOtpArr = [
//   "Airport",
//   "Outstation One-way",
//   "Outstation Round-trip",
//   "Hourly Rental",
// ];

const CabSearchEngineWrapper = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const pathname = usePathname();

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
    <>
      <div
        className={`w-full flex flex-col gap-6 
          rounded-[8px]`}
      >
        <div className="flex gap-3">
          {CabSearchEngineOtpArr.map((item, index) => {
            return (
              <CabSearchEngineOption
                item={item}
                key={index}
                i={index}
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
              />
            );
          })}
        </div>

        <div className="w-full">
          {selectedOption?.to == "airport-cabs" ? (
            <AirportEngine tripType={CabSearchEngineOtpArr[selectedOption]} />
          ) : selectedOption?.to == "outstation-cabs" ? (
            <OutStationOneWay
              tripType={CabSearchEngineOtpArr[selectedOption]}
            />
          ) : selectedOption?.to == "outstation-roundtrip" ? (
            <OutStationTwoWay
              tripType={CabSearchEngineOtpArr[selectedOption]}
            />
          ) : selectedOption?.to == "car-rental" ? (
            <HourlyRental tripType={CabSearchEngineOtpArr[selectedOption]} />
          ) : (
            <></>
          )}
        </div>

        {/* <div className="w-full">
          {selectedOption == 0 ? (
            <AirportEngine tripType={CabSearchEngineOtpArr[selectedOption]} />
          ) : selectedOption == 1 ? (
            <OutStationOneWay
              tripType={CabSearchEngineOtpArr[selectedOption]}
            />
          ) : selectedOption == 2 ? (
            <OutStationTwoWay
              tripType={CabSearchEngineOtpArr[selectedOption]}
            />
          ) : selectedOption == 3 ? (
            <HourlyRental tripType={CabSearchEngineOtpArr[selectedOption]} />
          ) : (
            <></>
          )}
        </div> */}
      </div>
    </>
  );
};

export default CabSearchEngineWrapper;

const CabSearchEngineOption = (props) => {
  const { item, i, selectedOption, setSelectedOption } = props;

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const route = useRouter();

  return (
    <>
      <div
        className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
          selectedOption?.to === item?.to
            ? userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
            : userType === userTypeMap.TRAVEL_AGENT
            ? "bg-[#F1F1F1]"
            : "bg-white"
        }`}
        onClick={() => {
          setSelectedOption(item);
          route.push(item?.to);
        }}
      >
        <img
          src={
            selectedOption?.to == item?.to 
              ? CheckedRadioButtonImg.src
              : UncheckedRadioButtonImg.src
          }
          alt=""
        />
        <span
          className={`${
            selectedOption?.to == item?.to ? "text-[#fff]" : "text-[#373737]"
          } text-[16px] font-semibold tracking-[1px]`}
        >
          {item.text}
        </span>
      </div>
    </>
  );
};
