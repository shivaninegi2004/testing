import React, { useEffect, useRef, useState } from "react";
import DropdownBlueArrowImg from "../../../assets/image/dropdown_blue_arrow_img.svg";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import MyAutoComplete from "@/components/MyAutoComeplete/MyAutoComplete";
import MyDateRangePicker from "@/components/MyDateRangePicker/MyDateRangePicker";
import { convertAmPm, getDayFromDate, getMonthYearFromDate } from "@/utils/util";
import TimePicker from "@/components/TimePicker/TimePicker"


const Rental = () => {
  const [isDiffLocation, setIsDiffLocation] = useState(false);

  const [isFromFocus, setIsFromFocus] = useState(null);
  const [isToFocus, setIsToFocus] = useState(null);
  const [fromField, setFromField] = useState(null);
  const [toField, setToField] = useState(null);
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [mindate] = useState(new Date());
  const [pickUpTime, setPickUpTime] = useState("10:00");
  const [dropTime, setDropTime] = useState("11:00");

  const isToFocusRef = useRef();
  const isFromFocusRef = useRef();
  const datePickerRef = useRef(); // start Date Ref
  const endDatePickerRef = useRef(); // end Date Ref

  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    key: "selection",
  });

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

  const onClickOutSideOffDatePickerHandler = (event) => {
    if (datePickerRef && !datePickerRef?.current?.contains(event.target)) {
      setIsOpenDateRange(false);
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

  useEffect(() => {
    document.addEventListener(
      "click",
      onClickOutSideOffDatePickerHandler,
      true
    );
    return () => {
      document.removeEventListener(
        "click",
        onClickOutSideOffDatePickerHandler,
        true
      );
    };
  }, []);

  return (
    <>
      <div className="flex flex-col justify-center items-start w-full ">
        <div className="grid grid-rows-[126px] grid-cols-[1fr_88px] gap-1 w-full">
          <div className="grid grid-cols-[0.9fr_1.1fr] gap-1 w-full">
            <div
              className={`grid ${
                isDiffLocation ? "grid-cols-2" : "grid-cols-1"
              }  gap-1 relative`}
            >
              <div
                className="w-full relative"
                ref={isFromFocusRef}
                onClick={(event) => {
                  setIsFromFocus(!isFromFocus);
                }}
              >
                <div className="relative h-full flex flex-col gap-2 px-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 bg-white rounded-[8px]">
                  <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                    From
                  </span>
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

              {isDiffLocation && (
                <div
                  className="w-full relative"
                  ref={isToFocusRef}
                  onClick={(event) => {
                    setIsToFocus(!isToFocus);
                  }}
                >
                  <div className="relative h-full flex flex-col gap-2 px-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 bg-white rounded-[8px]">
                    <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                      To
                    </span>
                    <input
                      type="text"
                      className="text-[28px] w-full bg-transparent focus:outline-none text-[#373737] leading-[28px] font-bold"
                      value={toField?.primary_text}
                      readOnly
                    />
                    <span className="text-[14px] text-[#959595] leading-[16px] font-normal">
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
            <div className="grid grid-cols-4 gap-1">
              <div
                className="flex flex-col gap-1 px-3 py-4 cursor-pointer items-start bg-white rounded-[8px] relative"
                ref={datePickerRef}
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
                {/* <span className="text-[24px]   text-[#373737] leading-[28px] font-bold">
                  25
                  <span className="text-[16px] font-normal text-[#282828] inline-block ps-1">
                    Jul’ 24
                  </span>
                </span> */}
                <span className="text-[24px]   text-[#373737] leading-[28px] font-bold">
                  {getDayFromDate(selectionRange?.startDate)}
                  <span className="text-[20px] font-medium text-[#373737] inline-block ps-1">
                    {/* Jul’ 24 */}
                    {getMonthYearFromDate(selectionRange?.startDate)}
                  </span>
                </span>
                <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                  Tuesday
                </span>

                {isOpenDateRange && (
                  <div
                    className={`${
                      isOpenDateRange
                        ? " absolute left-0 top-[50%] -translate-y-[50%] z-[20] w-full"
                        : "size-[0px] invisible w-full"
                    }`}
                    id="dateRangePickerId"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MyDateRangePicker
                      mindate={mindate}
                      selectionRange={selectionRange}
                      setSelectionRange={setSelectionRange}
                      setIsOpenDateRange={setIsOpenDateRange}
                      left={"-84%"}
                    />
                  </div>
                )}
              </div>
              <div
                className="flex flex-col gap-1 px-3 py-4 cursor-pointer items-start bg-white rounded-[8px] relative"
                ref={endDatePickerRef}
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
                {/* <span className="text-[24px]   text-[#373737] leading-[28px] font-bold">
                  25
                  <span className="text-[16px] font-normal text-[#282828] inline-block ps-1">
                    Jul’ 24
                  </span>
                </span> */}
                <span className="text-[24px]   text-[#373737] leading-[28px] font-bold">
                  {getDayFromDate(selectionRange?.endDate)}
                  <span className="text-[20px] font-medium text-[#373737] inline-block ps-1">
                    {/* Jul’ 24 */}
                    {getMonthYearFromDate(selectionRange?.endDate)}
                  </span>
                </span>
                <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                  Tuesday
                </span>
              </div>
              <div className="flex flex-col w-full relative">
                <div className="flex h-full flex-col gap-2 px-3 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                  <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                    Pickup-Time
                  </span>
                  <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                  {/* 10:00 */}
                  {convertAmPm(pickUpTime).split(" ")[0]}
                  <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                    {/* Hrs */}
                    {convertAmPm(pickUpTime).split(" ")[1]}
                  </span>
                </span>
                </div>
                <TimePicker setTime={setPickUpTime} />
              </div>
              <div className="flex flex-col w-full relative">
                <div className="flex h-full flex-col gap-2 px-3 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                  <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                    Drop-Time
                  </span>
                  <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                  {/* 10:00 */}
                  {convertAmPm(dropTime).split(" ")[0]}
                  <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                    {/* Hrs */}
                    {convertAmPm(dropTime).split(" ")[1]}
                  </span>
                </span>
                </div>
                <TimePicker setTime={setDropTime} />
              </div>
            </div>
          </div>
          <div className="cursor-pointer flex justify-center items-center rounded-[8px] primary_gradient_color transition-all active:scale-[1.02] ">
            <span className="text-[#fff] font-bold text-[28px] tracking-wide">
              Go
            </span>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex">
            <input
              type="checkbox"
              checked={isDiffLocation}
              onChange={(e) => setIsDiffLocation(e.target.checked)}
              className="w-[20px]"
            />
            <label
              htmlFor=""
              className="ms-2 text-[14px] text-[#686868] leading-[18px] font-medium"
            >
              Return car to different location
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default Rental;
