"use client";
import React, { useState } from "react";
import sustainable from "@/assets/image/mobilitySolution/sustainable.svg";
import leaderShip from "@/assets/image/mobilitySolution/leaderShip.svg";
import deliverDelight from "@/assets/image/mobilitySolution/deliverDelight.svg";
import customerExperience from "@/assets/image/mobilitySolution/customerExperience.svg";
import CorporateCard from "../cardComponents/CorporateCard";
const CorporateEvent = () => {
  const [readMore, setReadMore] = useState(-1);

  const ourServices = [
    {
      title: "Single Point of Contact",
      desc: "By reducing carbon emissions, EVs contribute to a cleaner enviroment,",
      img: deliverDelight.src,
    },
    {
      title: "End-to-End Compliance Management",
      desc: "By reducing carbon emissions, EVs contribute to a cleaner enviroment,",
      img: sustainable.src,
    },
    {
      title: "Business Continuity Plans:",
      desc: "We have contingency plans in place for vehicle breakdowns and other emergencies.",
      img: leaderShip.src,
    },
    {
      title: "Nationwide Coverage",
      desc: "Providing ground transport services across India, even to the remotest geographical locations.",
      img: customerExperience.src,
    },
  ];

  const onReadMoreClick = (index) => {
    setReadMore(readMore == index ? -1 : index);
  };

  return (
    <div className="flex flex-col pb-[60px]">
      <h2 className="text-[32px] text-[#000088] font-bold text-center">
        Why Choose WTicabs for Corporate Event Transportation?
      </h2>
      <div className="w-full flex flex-wrap gap-8 mt-10">
        {ourServices.map((item, i) => (
          <React.Fragment key={i}>
            <CorporateCard item={item} idx={i} />
          </React.Fragment>
          // <div
          //   key={i}
          //   className={`w-[276px] ${
          //     readMore == i ? "h-full" : "h-[312px]"
          //   }  bg-white rounded-[12px] overflow-hidden shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-start gap-3 p-4`}
          // >
          //   <div>
          //     <img
          //       src={item.img}
          //       alt="our_services1"
          //       className="rounded-[12px]"
          //     />
          //   </div>
          //   <div className="px-4 pb-4">
          //     <h3 className="text-[16px] text-[#000088] font-bold">
          //       {item.title}
          //     </h3>
          //     <p className="w-full font-normal text-[14px] text-[#333333] leading-[18px] mt-3">
          //       {readMore == i ? item.desc : item.desc?.substring(0, 60)}
          //     </p>
          //     <button
          //       className="text-[#7878FF] text-[14px] font-normal underline mt-1"
          //       onClick={() => onReadMoreClick(i)}
          //     >
          //       {readMore == i ? "Read Less" : "Read more"}
          //     </button>
          //   </div>
          // </div>
        ))}
      </div>
    </div>
  );
};

export default CorporateEvent;
