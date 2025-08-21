import React, { useState } from "react";
import CheckedRadioButtonImg from "../../../assets/image/radio_button_checked_img.svg";
import UncheckedRadioButtonImg from "../../../assets/image/radio_button_unchecked_img.svg";
import Rental from "./Rental";
import Subscription from "./Subscription";

const CabSearchEngineOtpArr = ["Rental", "Subscription"];

const SelfSearchEngineArr = [<Rental key={"Rental"}/>, <Subscription key={"Subscription"}/>];

const SelfDriveSearchEngineWrapper = () => {
  const [selectedOption, setSelectedOption] = useState(0);
  return (
    <>
      <div className="w-full flex flex-col gap-6 bg-[#DEDEEB] rounded-[8px]">
        <div className="flex gap-3">
          {CabSearchEngineOtpArr.map((item, index) => {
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
        <div className="w-full">{SelfSearchEngineArr[selectedOption]}</div>
      </div>
    </>
  );
};

export default SelfDriveSearchEngineWrapper;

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
          }  text-[16px] font-semibold tracking-[1px]`}
        >
          {item}
        </span>
      </div>
    </>
  );
};
