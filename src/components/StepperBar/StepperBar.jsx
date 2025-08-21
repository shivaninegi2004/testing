import { Tooltip } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";

const StepperBar = () => {
  const { stepOne, stepTwo, stepThree } = useSelector(
    (store) => store.stepperReducer
  );

  const steps = [
    {
      step: 1,
      title: "Enter Your Journey Details",
      description: "Input pickup, drop-off locations, and travel dates.",
    },
    {
      step: 2,
      title: "Choose Your Ride",
      description: "Select the car type and see fare estimates.",
    },
    {
      step: 3,
      title: "Confirm & Book",
      description: "Provide passenger details and finalize the booking.",
    },
  ];

  // console.log(steps);

  return (
    <div name="mainDiv" className="w-[65%] flex items-center justify-between">
      <div name="mainFlexBox1" className="w-fit flex items-center  gap-4">
        <div
          className={`size-[28px] p-1 rounded-full ${
            stepOne ? " bg-[#20C374]" : "bg-white"
          } text-white flex items-center justify-center self-baseline`}
        >
          {steps[0].step}
        </div>
        <Tooltip title={steps[0].description}>
          <div className="flex flex-col">
            <div className="text-[#333333] font-medium text-[16px]">
              {steps[0].title}
            </div>
            {/* <div className="text-[#888888] text-[14px] font-normal">
              {steps[0].description.substring(0, 16)}...
            </div> */}
          </div>
        </Tooltip>
        <div
          className={`h-[2px] w-[60px] ${
            stepOne ? "bg-[#20C374]" : "blockDashed"
          } `}
        ></div>
      </div>
      <div name="mainFlexBox2" className="w-fit flex items-center gap-4">
        <div
          className={`size-[28px] p-1 rounded-full ${
            stepTwo ? " bg-[#20C374]" : "bg-white"
          } text-white flex items-center justify-center self-baseline`}
        >
          {steps[1].step}
        </div>
        <Tooltip title={steps[1].description}>
          <div className="flex flex-col">
            <div className="text-[#333333] font-medium text-[16px]">
              {steps[1].title}
            </div>
            {/* <div className="text-[#888888] text-[14px] font-normal">
              {steps[1].description.substring(0, 16)}...
            </div> */}
          </div>
        </Tooltip>
        {/* <div className=" w-[46px] border border-[#9E9E9E] border-dashed border-spacing-1"></div> */}
        {/* <div className="blockDashed"></div> */}
        <div
          className={`h-[2px] w-[60px] ${
            stepTwo ? "bg-[#20C374]" : "blockDashed"
          } `}
        ></div>
      </div>
      <div name="mainFlexBox3" className="w-fit flex items-center gap-4">
        <div
          className={`size-[28px] p-1 rounded-full ${
            stepThree ? " bg-[#20C374]" : "bg-white"
          } text-white flex items-center justify-center self-baseline`}
        >
          {steps[2].step}
        </div>
        <Tooltip title={steps[2].description}>
          <div className="flex flex-col">
            <div className="text-[#333333] font-medium text-[16px]">
              {steps[2].title}
            </div>
            {/* <div className="text-[#888888] text-[14px] font-normal">
              {steps[2].description.substring(0,16)}...
            </div> */}
          </div>
        </Tooltip>
        {/* <div className="h-[2px] w-[46px] bg-[#20C374]"></div> */}
      </div>
    </div>
  );
};

export default StepperBar;
