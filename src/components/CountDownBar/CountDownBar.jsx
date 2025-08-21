"use client";
import React, { useState } from "react";
import CountdownTimer from "@/components/TimePicker/CountDownTimer";

const CountDownBar = (props) => {
  // Initial time in seconds
  const [timeRemaining, setTimeRemaining] = useState(60 * 60);


  return (
    <div className="z-10 absolute left-0 w-full -top-[48px] bg-gradient-to-tr font-normal md:w-6/12 flex justify-between items-center text-[12px] text-white px-5 pt-2 pb-[34px] from-[#6420AA] to-[#FF3EA5] rounded-[12px]">
      <span className="">
        <span> Hurry up!</span>
        <span className="font-bold px-1"> 20% off</span>{" "}
        <span> ends in</span>
      </span>
      <CountdownTimer
        timeRemaining={timeRemaining}
        setTimeRemaining={setTimeRemaining}
      />
    </div>
  );
};

export default CountDownBar;
