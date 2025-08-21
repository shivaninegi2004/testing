"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import CheckedRadioButtonImg from "../../assets/image/radio_button_checked_img.svg";
import UncheckedRadioButtonImg from "../../assets/image/radio_button_unchecked_img.svg";
import SwitchLocationImg from "../../assets/image/switch_location_img.svg";
import DropdownBlueArrowImg from "../../assets/image/dropdown_blue_arrow_img.svg";
import MyAutoComplete from "../MyAutoComeplete/MyAutoComplete";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
// import { DateRangeCalendar } from "@mui/x-date-pickers-pro";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers-pro/LocalizationProvider";
import { DateRangeCalendar } from "@mui/x-date-pickers-pro/DateRangeCalendar";
import zIndex from "@mui/material/styles/zIndex";
import MyDateRangePicker from "../MyDateRangePicker/MyDateRangePicker";
import MyTimePicker from "../MyTimePicker/MyTimePicker";
import moment from "moment";
import TimePicker from "../TimePicker/TimePicker";
import { convertAmPm, isDateEqual } from "../../utils/util";
import { isEqual } from "date-fns";

const CabSearchEngineOtpArr = [
  "Airport",
  "Outstation One-way",
  "Outstation Round-trip",
  "Hourly Rental",
];

const CabSearchEngine = () => {
  const [selectedOption, setSelectedOption] = useState(2);

  return (
    <div className="w-full flex flex-col gap-6 bg-[#DEDEEB] rounded-[8px]">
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
        <CabsSearchEngineFieldsBox i={selectedOption} />
      </div>
    </div>
  );
};

export default CabSearchEngine;

const CabSearchEngineOption = (props) => {
  const { item, i, selectedOption, setSelectedOption } = props;
  return (
    <>
      <div
        className={`flex gap-2 py-[6px] px-2 rounded-[4px] cursor-pointer ${
          selectedOption == i ? "primary_gradient_color" : "bg-white"
        }`}
        onClick={() => setSelectedOption(i)}
      >
        <img
          src={
            selectedOption == i
              ? CheckedRadioButtonImg.src
              : UncheckedRadioButtonImg.src
          }
          alt=""
        />
        <span
          className={`${
            selectedOption == i ? "text-[#fff]" : "text-[#373737]"
          } text-[14px] font-normal`}
        >
          {item}
        </span>
      </div>
    </>
  );
};

const CabsSearchEngineFieldsBox = (props) => {
  let currentDate = new Date();

  const { i } = props;
  const [intermediate, setIntermediate] = useState([]);
  const [dateRange, setDateRange] = useState([]);
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [fromField, setFromField] = useState(null);
  const [toField, setToField] = useState(null);
  const isToFocusRef = useRef();
  const [isFromFocus, setIsFromFocus] = useState(false);
  const [isToFocus, setIsToFocus] = useState(false);
  const [pickupTime, setPickupTime] = useState("10:00");
  const [dropoffTime, setDropoffTime] = useState("12:00");
  const [mindate] = useState(new Date());

  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    key: "selection",
  });

  const isFromFocusRef = useRef();

  const addIntermediateStop = () => {
    const newArray = [...intermediate];
    const newStop = {
      i: intermediate.length,
      stop: "",
      date: "",
      time: "",
    };
    newArray.push(newStop);
    setIntermediate(newArray);
  };

  const removeStopHandler = (index) => {
    const remianingStopArr = intermediate.filter((item, i) => item.i != index);
    setIntermediate(remianingStopArr);
  };

  const onChangeStopHandler = (index, event) => {
    const filledStopField = [...intermediate];
    filledStopField[index].stop = event.target.value;
    setIntermediate(filledStopField);
  };

  const onClickOutSideOfFromHandler = (event) => {
    if (isFromFocusRef && !isFromFocusRef?.current?.contains(event.target)) {
      setIsFromFocus(false);
    }
  };

  const onClickOutSideToFromHandler = (event) => {
    if (isToFocusRef && !isToFocusRef?.current?.contains(event.target)) {
      setIsToFocus(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", onClickOutSideToFromHandler, true);

    return () => {
      document.removeEventListener("click", onClickOutSideToFromHandler, true);
    };
  }, []);

  useEffect(() => {
    document.addEventListener("click", onClickOutSideOfFromHandler, true);
    return () => {
      document.removeEventListener("click", onClickOutSideOfFromHandler, true);
    };
  }, []);

  const validateDateRange = useMemo(() => {
    const { startDate, endDate } = selectionRange;

    if (!startDate || !endDate) {
      return;
    }

    

   
  }, [selectionRange.startDate, selectionRange.endDate]);

  // console.log(selectionRange.startDate, selectionRange.endDate, "175");

  return (
    <>
      <div className="flex flex-col gap-6 w-full">
        <div className={`w-full grid gap-1 grid-cols-[1fr_88px]`}>
          {/* <div className={`w-full grid gap-1 grid-cols-[1fr_1fr] h-[112px]`}> */}
          {/* <div
          className={`w-full grid gap-1 grid-cols-[${i == 0 ? "0.75fr_1.25fr" : i==3 ? "0.7fr_1.3fr" :"1fr_1fr"}] transition-[grid-template-columns] ease-out duration-500 delay-150 h-[112px]`}
        > */}
          <div
            className={`w-full grid gap-1 
          
          
              ${
              i == 0
                ? "grid-cols-[0.75fr_1.25fr]" 
                : i == 3
                ? "grid-cols-3"
                : "grid-cols-[1fr_1fr]"
            } 


            
            transition-[grid-template-columns] ease-in-out duration-700 delay-150 h-[112px]`}
          >
            <div
              className={`w-full grid ${
                i == 3 ? "gap-0" : "gap-1"
              }  grid-cols-[${
                i == 3 ? "1fr_0fr" : "1fr_1fr"
              }]  transition-[grid-template-columns] ease-out duration-500 delay-150 relative`}
            >
              <div
                className="flex flex-col w-full relative"
                ref={isFromFocusRef}
                onClick={(event) => {
                  setIsFromFocus(!isFromFocus);
                }}
              >
                <div className="relative h-full flex flex-col gap-2 px-6 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 bg-white rounded-[8px]">
                  <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                    From
                  </span>
                  {/* <span className="text-[28px] text-[#373737] leading-[28px] font-bold">
                  Gurugram
                </span> */}
                  <input
                    type="text"
                    className="text-[28px] w-full bg-transparent focus:outline-none text-[#373737] leading-[28px] font-bold"
                    value={fromField?.primary_text}
                    readOnly
                  />
                  <span className="text-[14px] text-[#959595] leading-[16px] font-normal">
                    Wti Pickup Hub
                  </span>
                </div>

                {isFromFocus && (
                  <MyAutoComplete
                    onChange={setFromField}
                    closeHandler={() => setIsFromFocus(false)}
                    placeholder="From"
                  />
                )}
              </div>
              {i != 3 && (
                <img
                  src={SwitchLocationImg.src}
                  className="absolute top-[50%] left-[50%] z-50 -translate-x-[50%] -translate-y-[50%]"
                  alt=""
                />
              )}
              {i != 3 && (
                <div
                  className="flex flex-col w-full relative"
                  ref={isToFocusRef}
                  onClick={(event) => {
                    setIsToFocus(!isToFocus);
                  }}
                >
                  <div className="flex h-full flex-col gap-2 px-6 py-4 cursor-pointer items-start hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 bg-white rounded-[8px]">
                    <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                      To
                    </span>
                    {/* <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                    New Delhi
                  </span> */}

                    <input
                      type="text"
                      className="text-[28px] w-full bg-transparent focus:outline-none text-[#373737] leading-[28px] font-bold"
                      value={toField?.primary_text}
                      readOnly
                    />
                    <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                      Wti Pickup Hub
                    </span>
                  </div>

                  {isToFocus && (
                    <MyAutoComplete
                      onChange={setToField}
                      closeHandler={() => setIsToFocus(false)}
                      placeholder="To"
                    />
                  )}
                </div>
              )}
            </div>
            <div
              className={`w-full grid  ${
                i == 0 || i == 1 || i == 3 ? "gap-0" : "gap-1"
              } grid-cols-[${
                i == 0 || i == 1 ? "1fr_1fr" : "1fr_1fr"
              }]  transition-[grid-template-columns] ease-out duration-500 delay-150`}
            >
              <div
                className={`w-full grid gap-1 grid-cols-[${
                  i == 0 || i == 1 || i == 3 ? "1fr_0fr" : "1fr_1fr"
                }]  transition-[grid-template-columns] ease-out duration-500 delay-150 relative`}
              >
                <div
                  className="flex flex-col gap-1 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px] relative"
                  onClick={() => {
                    setIsOpenDateRange(!isOpenDateRange);
                    if (!isOpenDateRange) {
                      window.scrollTo({
                        top: 200,
                        behavior: "smooth",
                      });
                    }
                  }}
                >
                  <div className="flex">
                    <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
                      Departure
                    </span>
                    <img
                      src={DropdownBlueArrowImg.src}
                      className="ms-[8px]"
                      alt=""
                    />
                  </div>
                  <span className="text-[24px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                    {moment(selectionRange.startDate).format("MMM Do, YY")}
                  </span>
                  <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                    Tuesday
                  </span>
                </div>
                {i == 2 && (
                  <div
                    className="flex flex-col gap-1 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px] relative"
                    onClick={() => {
                      setIsOpenDateRange(!isOpenDateRange);
                      if (!isOpenDateRange) {
                        window.scrollTo({
                          top: 200,
                          behavior: "smooth",
                        });
                      }
                    }}
                  >
                    <div className="flex">
                      <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
                        Return
                      </span>
                      <img
                        src={DropdownBlueArrowImg.src}
                        className="ms-[8px]"
                        alt=""
                      />
                    </div>
                    <span className="text-[24px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                      {/* 25 Jul’ 24 */}
                      {moment(selectionRange.endDate).format("MMM Do, YY")}
                    </span>
                    <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                      Tuesday
                    </span>
                  </div>
                )}

                {/* {isOpenDateRange && (
                  <MyDateRangePicker
                    value={dateRange}
                    setValue={setDateRange}
                    setIsOpen={setIsOpenDateRange}
                  />
                )} */}

                {isOpenDateRange && (
                  <div
                    className={`${
                      isOpenDateRange
                        ? " absolute left-0 top-[50%] -translate-y-[50%] z-[20]"
                        : "size-[0px] invisible"
                    }`}
                    id="dateRangePickerId"
                  >
                    <MyDateRangePicker
                      mindate={mindate}
                      selectionRange={selectionRange}
                      setSelectionRange={setSelectionRange}
                      setIsOpenDateRange={setIsOpenDateRange}
                    />
                  </div>
                )}

                {/* <MyDateRangePicker
                  selectionRange={selectionRange}
                  setSelectionRange={setSelectionRange}
                  setIsOpenDateRange={setIsOpenDateRange}
                /> */}

                {/* ========================================== */}
              </div>
              <div
                className={`w-full grid ${
                  i == 3 ? "gap-0" : "gap-1"
                } grid-cols-[${
                  i == 0 || i == 1 || i == 3 ? "1fr_0fr" : "1fr_1fr"
                }]`}
              >
                <div className="flex flex-col w-full relative">
                  <div className="flex flex-col h-full gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                    <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                      Pickup-Time
                    </span>
                    <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                      {/* 10:00 */}

                      {/* {pickupTime} */}
                      {convertAmPm(pickupTime).split(" ")[0]}
                      <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                        {/* Hrs */}
                        {convertAmPm(pickupTime).split(" ")[1]}
                      </span>
                    </span>
                  </div>
                  <TimePicker setTime={setPickupTime} />
                </div>

                {/* <div
                  className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]"
                  onClick={() => {
                    setPickupTime(!pickupTime);
                  }}
                >
                  <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
                    Pickup-Time
                  </span>
                  <span className="text-[28px] whitespace-nowrap text-[#373737] leading-[28px] font-bold">
                    10:00
                    <span className="ms-[8px] whitespace-nowrap text-[18px] text-[#959595] leading-[16px] font-normal">
                      Hrs
                    </span>
                    {pickupTime}
                  </span>

                  <MyTimePicker setTime={setPickupTime} isopen={isPickupOpen} />
                </div> */}

                {i == 2 && (
                  <div className="flex flex-col w-full relative">
                    <div className="flex h-full flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                      <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                        Return-Time
                      </span>
                      <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                        {/* 10:00  */}
                        {/* {dropoffTime} */}
                        {convertAmPm(dropoffTime).split(" ")[0]}
                        <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                          {/* Hrs */}
                          {convertAmPm(dropoffTime).split(" ")[1]}
                        </span>
                      </span>
                    </div>
                    <TimePicker setTime={setDropoffTime} />
                  </div>
                )}
              </div>
            </div>

            {i == 3 && (
              <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                  Select Package
                </span>
                <span className="text-[28px] text-[#373737] leading-[28px] font-bold">
                  1{" "}
                  <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                    Hrs
                  </span>{" "}
                  10{" "}
                  <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                    kms
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* <---------------------------> */}

          <div className="h-[112px] cursor-pointer flex justify-center items-center rounded-[8px] primary_gradient_color transition-all active:scale-[1.02] ">
            <span className="text-[#fff] font-medium text-[20px] tracking-wide">
              Go
            </span>
          </div>
        </div>

        {i == 2 && (
          <div className="flex flex-col w-full items-start gap-3">
            <div className="flex flex-col w-full justify-start gap-3">
              <span className="text-[#393939] text-[14px] leading-[16px] font-normal">
                Your multi city round-trip plan : 2 days |
                <> Gurugram → Jaipur → Mumbai</>
              </span>
              <div className="flex flex-col items-start w-full gap-2">
                {intermediate.map((item, index) => {
                  return (
                    <div key = {index} className="flex justify-between gap-6 items-center w-full">
                      <div className="w-full flex gap-4">
                        <div className="flex border w-full border-[#D0CCEB] p-2 bg-white rounded-[4px]">
                          <div className="flex items-center justify-center bg-[#7878FF1A] rounded-[4px] px-2 ">
                            <span className="text-[#7878FF] text-[14px] font-light">
                              Stop - 1
                            </span>
                          </div>
                          <input
                            type="text"
                            value={item.stop}
                            onChange={(event) =>
                              onChangeStopHandler(index, event)
                            }
                            className="grow py-1text-[16px] font-normal text-[#181818] focus:outline-none  placeholder:text-[16px] placeholder:font-normal placeholder:text-[#6b6b6b] p-1"
                          />
                          <button className="bg-transparent">
                            <DriveFileRenameOutlineIcon className="text-[#A2A2A2] text-[20px]" />
                          </button>
                        </div>
                      </div>
                      <button
                        className="bg-[#fff]"
                        onClick={() => removeStopHandler(item.i)}
                      >
                        <ClearIcon />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              className="text-[#7878FF] text-[16px] font-semibold"
              onClick={() => addIntermediateStop()}
            >
              <AddIcon className="text-[16px]" />
              <span>Add Stops</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

// console.log(i);
// console.log(
//   i == 0
//     ? "1.2fr_0.8fr"
//     : i == 1
//     ? "1fr_1fr"
//     : i == 2
//     ? "0.8fr_1.2fr"
//     : "1fr_1fr_1fr"
// );
