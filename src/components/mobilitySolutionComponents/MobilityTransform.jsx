"use client";
import React, { useState } from "react";
import sustainable from "@/assets/image/mobilitySolution/sustainable.svg";
import leaderShip from "@/assets/image/mobilitySolution/leaderShip.svg";
import deliverDelight from "@/assets/image/mobilitySolution/deliverDelight.svg";
import customerExperience from "@/assets/image/mobilitySolution/customerExperience.svg";

const MobilityTransform = () => {
  const [readMore, setReadMore] = useState(-1);

  const ourServices = [
    {
      title: "Deliver Delightful Customer Experience",
      desc: "A skilled and experienced team committed to deliver on the best at every stage of the process, from planning to service delivery, to unlock maximum value.",
      img: deliverDelight.src,
    },
    {
      title: "Sustainable, Repeatable and proven processes",
      desc: "Deliver Consistent and cost-effective transportation solutions by planning, managing, and controlling the daily transport activities.",
      img: sustainable.src,
    },
    {
      title: "Industry proven thought leadership",
      desc: "We pair preconfigured processes with expert talent that can apply operational excellence techniques to continually evolve to your transport needs.",
      img: leaderShip.src,
    },
    {
      title: "Adopt Advanced Corporate Transport Management Platform",
      desc: "Efficiently manage ground transportation services for corporate by providing safe and secure transport experience through better governance and enhanced brand value",
      img: customerExperience.src,
    },
   
  ];

  const onReadMoreClick = (index) => {
    setReadMore(readMore == index ? -1 : index);
  };

  return (
    <div className="flex flex-col py-[60px]">
      <h2 className="text-[32px] text-[#000088] font-bold text-center">
        Mobility Transforming Transport Operations
      </h2>
      <div className="w-full flex flex-wrap gap-8 mt-10">
        {ourServices.map((item, i) => (
          <div
            key={i}
            className={`w-[276px] ${
              readMore == i ? "h-full" : "h-[332px]"
            }  bg-white rounded-[12px] overflow-hidden shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-start gap-3`}
          >
            <div>
              <img
                src={
                 item.img     }
                alt="our_services1"
                className=""
              />
            </div>
            <div className="px-4 pb-4">
              <h3 className="text-[16px] text-[#000088] font-bold">
                {item.title}
              </h3>
              <p className="w-full font-normal text-[14px] text-[#333333] leading-[18px] mt-3">
                {readMore == i ? item.desc : item.desc?.substring(0, 60)}
              </p>
              <button
                className="text-[#7878FF] text-[14px] font-normal underline mt-1"
                onClick={() => onReadMoreClick(i)}
              >
                {readMore == i ? "Read Less" : "Read more"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobilityTransform;
