import React, { useState, useEffect } from "react";

const CountdownTimer = ({ timeRemaining, setTimeRemaining }) => {
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime === 0) {
          clearInterval(timerInterval);
          // Perform actions when the timer reaches zero
          // console.log("Countdown complete!");
          return 0;
        } else {
          return prevTime - 1;
        }
      });
    }, 1000);

    // Cleanup the interval when the component unmounts
    return () => clearInterval(timerInterval);
  }, []); // The empty dependency array ensures the effect runs only once on mount

  // Convert seconds to hours, minutes, and seconds
  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;


  return (
    <div className="px-2 flex items-center gap-1">
      
      {hours.toString().length <= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        0
      </span>}
      {hours.toString().length >= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {hours.toString()?.[0]}
      </span>}
      {hours.toString().length > 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {hours.toString()?.[1]}
      </span>}

        <span>:</span>

      {minutes.toString().length <= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        0
      </span>}
      {minutes.toString().length >= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {minutes.toString()?.[0]}
      </span>}
      {minutes.toString().length > 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {minutes.toString()?.[1]}
      </span>}

      <span>:</span>


      {seconds.toString().length <= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        0
      </span>}
      {seconds.toString().length >= 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {seconds.toString()?.[0]}
      </span>}
      {seconds.toString().length > 1 && <span className="rounded-[4px] p-1 px-2  bg-white/30 backdrop-blur-lg backdrop-opacity-50">
        {seconds.toString()?.[1]}
      </span>}
    </div>
  );
};

export default CountdownTimer;
