import React from "react";

const FakePercentageOff = ({ fakePercentageOff , isTravelAgent }) => {
  return (
    <>
      <button
        className={`text-[#fff] ${isTravelAgent ? "bg-[#00CD15]" : "bg-gradient-to-r from-[#6420AA] to-[#FF3EA5] "}  text-[14px] font-normal rounded-[4px] py-[2px] px-2 mb-2`}
      >
        {/* 20% off */}

        {fakePercentageOff == null || fakePercentageOff == undefined
          ? "20% off"
          : `${fakePercentageOff}% off`}
      </button>
    </>
  );
};

export default FakePercentageOff;
