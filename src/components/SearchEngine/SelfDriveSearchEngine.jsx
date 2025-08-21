"use client";
import React, { useState } from "react";
import CheckedRadioButtonImg from "../../assets/image/radio_button_checked_img.svg";
import UncheckedRadioButtonImg from "../../assets/image/radio_button_unchecked_img.svg";
import DropdownBlueArrowImg from "../../assets/image/dropdown_blue_arrow_img.svg";

const SelfDriveSearchEngineOtpArr = ["Rental", "Subscription"];

const SelfDriveSearchEngine = () => {
  const [selectedOption, setSelectedOption] = useState(0);
  const [isDiffLocation, setIsDiffLocation] = useState(false);

  return (
    <div className="w-full flex flex-col gap-6 bg-[#DEDEEB] rounded-[8px] duration-1000">
      <div className="flex gap-3">
        {SelfDriveSearchEngineOtpArr.map((item, index) => {
          return (
            <SelfDriveSearchEngineOption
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
        <SelfDriveSearchEngineFieldsBox
          i={selectedOption}
          isDiffLocation={isDiffLocation}
        />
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
  );
};

export default SelfDriveSearchEngine;

const SelfDriveSearchEngineOption = (props) => {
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

const SelfDriveSearchEngineFieldsBox = (props) => {
  const { i, isDiffLocation } = props;

  return (
    <>
      <div className={`w-full grid gap-1 grid-cols-[1fr_88px]`}>
        <div
          className={`w-full grid gap-1  ${
            i == 0 ? "grid-cols-[2fr_4fr]" : i == 1 ? "grid-cols-[1fr_1fr]" : ""
          } transition-[grid-template-columns] ease-out duration-500 delay-150 h-[112px]`}
        >
          <div
            className={`w-full grid ${isDiffLocation ? "gap-1" : "gap-0"} ${
              isDiffLocation ? "grid-cols-[1fr_1fr]" : "grid-cols-[1fr_0fr]"
            }  transition-[grid-template-columns] ease-out duration-500 delay-150`}
          >
            <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
              <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                Pick-up {!isDiffLocation && "& Drop"} Location
              </span>
              <span className="text-[28px] text-[#373737] leading-[28px] font-bold">
                Gurugram
              </span>
              <span className="text-[14px] text-[#959595] leading-[16px] font-normal">
                Wti Pickup Hub
              </span>
            </div>
            {isDiffLocation && (
              <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                  Drop Location
                </span>
                <span className="text-[28px] text-[#373737] leading-[28px] font-bold">
                  Agra
                </span>
                <span className="text-[14px] text-[#959595] leading-[16px] font-normal">
                  Wti Pickup Hub
                </span>
              </div>
            )}
          </div>
          <div
            className={`w-full grid gap-1 ${
              i == 0
                ? "grid-cols-[1fr_1fr_1fr_1fr]"
                : i == 1
                ? "grid-cols-[1fr_1fr]"
                : ""
            }   transition-[grid-template-columns] ease-out duration-500 delay-150`}
          >
            <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
              <div className="flex">
                <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
                  Pick-up Date
                </span>
                <img
                  src={DropdownBlueArrowImg.src}
                  className="ms-[8px]"
                  alt=""
                />
              </div>
              <span className="text-[24px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                25 Jul’ 24
              </span>
              <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                Tuesday
              </span>
            </div>
            <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
              <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                Pickup-Time
              </span>
              <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                10:00
                <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                  Hrs
                </span>
              </span>
              <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                Tuesday
              </span>
            </div>

            {i == 0 && (
              <>
                <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                  <div className="flex">
                    <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
                      Drop Date
                    </span>
                    <img
                      src={DropdownBlueArrowImg.src}
                      className="ms-[8px]"
                      alt=""
                    />
                  </div>
                  <span className="text-[24px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                    28 Jul’ 24
                  </span>
                  <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                    Tuesday
                  </span>
                </div>
                <div className="flex flex-col gap-2 px-6 py-4 cursor-pointer items-start bg-white rounded-[8px]">
                  <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                    Drop-Time
                  </span>
                  <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                    10:00
                    <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                      Hrs
                    </span>
                  </span>
                  <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
                    Tuesday
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* <---------------------------> */}

        <div className="h-[112px] cursor-pointer flex justify-center items-center rounded-[8px] primary_gradient_color transition-all active:scale-[1.02] ">
          <span className="text-[#fff] font-medium text-[20px] tracking-wide">
            Go
          </span>
        </div>
      </div>
    </>
  );
};
