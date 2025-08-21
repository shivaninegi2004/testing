import React, { useEffect, useState } from "react";
import CheckedRadioButtonImg from "@/assets/image/radio_button_checked_img.svg";
import UncheckedRadioButtonImg from "@/assets/image/radio_button_unchecked_img.svg";
import AirportEngineMobile from "./AirportEngineMobile";
import OutStationEngine from "./OutStationEngine/OutStationEngine";
import HourlyRentalMobile from "./HourlyRentalMobile";
import { BiRadioCircleMarked } from "react-icons/bi";
import SearchUserCountryModal from "@/components/SearchUserCountryModal/SearchUserCountryModal";
import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";

// const CabSearchEngineOtpArrMobile = ["Airport", "Outstation", "Hourly Rental"];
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

const CabSearchEngineWrapperMobile = () => {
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

  return (
    <div className="w-full relative">
      <div className="flex flex-col gap-1 ">
        <div className="h-[1px] w-full bg-[#ffffff29] rounded mt-4"></div>
        <div className="flex bg-white w-full px-2 rounded-[12px] my-4 py-1 border-y border-[#6262B5]">
          {CabSearchEngineOtpArrMobile.map((item, index) => {
            return (
              <CabSearchEngineOptionMobile
                item={item}
                key={index}
                i={index}
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
              />
            );
          })}
        </div>
        <div className="h-[1px] w-full bg-[#ffffff29] rounded mb-4"></div>
        <div>
          {selectedOption?.to == "airport-cabs" ? (
            <AirportEngineMobile />
          ) : selectedOption?.to == "outstation-cabs" ||
            selectedOption?.to == "outstation-roundtrip" ? (
            <OutStationEngine
              outStationOption={selectedOption.children || []}
            />
          ) : selectedOption?.to == "car-rental" ? (
            <HourlyRentalMobile />
          ) : (
            <></>
          )}
        </div>
        {/* <div>
          {  selectedOption == 0 ? (
            <AirportEngineMobile />
          ) : selectedOption == 1 ? (
            <OutStationEngine />
          ) : (
            <HourlyRentalMobile />
          )}
        </div> */}
      </div>
      {/* <SearchUserCountryModal /> */}
    </div>
  );
};

export default CabSearchEngineWrapperMobile;

const CabSearchEngineOptionMobile = (props) => {
  const { item, i, selectedOption, setSelectedOption } = props;
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const route = useRouter();

  return (
    <div className="grow">
      <div
        className={`flex gap-2 justify-center items-center py-[10px] px-1 rounded-[4px] cursor-pointer bg-white
       `}
        onClick={() => {
          // NAVIGATE IF ITEM'S isOutstation KEY IS FALSE MEANS isOutstation --> OUT STATION FIELD
          // if (item.isOutstation == false) {
          // }
          route.push(item?.to);
          setSelectedOption(item);
        }}
      >
        {/* <img
          src={
            selectedOption == i
              ? CheckedRadioButtonImg.src
              : UncheckedRadioButtonImg.src
          }
          alt=""
        /> */}
        <span
          className={`${
            selectedOption?.to == item?.to ? "text-[#3939FF]" : "text-[#555555]"
          } flex gap-1 items-center text-[12px] font-semibold tracking-[1px] text-center  ${
            i == 1 && "border-x-[2px] border-[#ECECEC] pe-4"
          }`}
        >
          {/* {i == 1 && (
            <span className="inline-block w-[2px] bg-[#ECECEC] h-[16px]"></span>
          )} */}

          <BiRadioCircleMarked
            className={`${
              selectedOption?.to !== item?.to && "text-transparent"
            }  text-[24px]`}
          />
          {item.text}
          {/* {i == 1 && <BiRadioCircleMarked className="ms-1 text-[24px] text-transparent"/>} */}
        </span>
      </div>
    </div>
  );
};
