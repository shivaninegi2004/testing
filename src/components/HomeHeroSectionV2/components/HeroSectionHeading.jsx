import React from "react";
import ScrollingCountryText from "./ScrollingCountryText";

const headingText = {
  line1: {
    TAtext: "Exclusive Travel Agent Portal",
    customver: "Experience Hassle-Free Online Cab Booking in",
  },
  line2: {
    TAtext: "Ride More, Earn More with WTicabs!",
    customver: "Fast, Easy & Reliable – Book Your Cab Now",
  },
};

const HeroSectionHeading = ({ title = "", isTravelAgent }) => {
  return (
    <div className="flex flex-col items-center gap-3 mb-6">
      <div className="flex gap-2">
        <h2
          className={`font-medium ${
            isTravelAgent ? "text-[#333333]" : "text-white"
          }  text-4xl`}
        >
          {isTravelAgent
            ? headingText?.line1?.TAtext
            : headingText?.line1?.customver}
        </h2>

        <ScrollingCountryText />
      </div>
      <h1
        className={`font-extrabold ${
          isTravelAgent ? "text-[#333333]" : "text-white"
        }  text-4xl`}
      >
        {isTravelAgent
          ? headingText?.line2?.TAtext
          : headingText?.line2?.customver}
      </h1>
    </div>
  );
};

export default HeroSectionHeading;
