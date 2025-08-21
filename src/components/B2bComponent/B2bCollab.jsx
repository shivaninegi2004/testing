"use client";
import React from "react";
import IBM from "@/assets/image/B2bImages/IBM.svg";
import ISAN from "@/assets/image/B2bImages/ISAN.svg";
import FirstSource from "@/assets/image/B2bImages/FirstSource.svg";
import BP from "@/assets/image/B2bImages/BP.svg";
import MaxLife from "@/assets/image/B2bImages/MaxLife.svg";
import Vodafone from "@/assets/image/B2bImages/Vodafone.svg";
import Marquee from "react-fast-marquee";

export const B2bCollab = () => {
  const companyCollab = [
    { company: IBM.src },
    { company: ISAN.src },
    { company: FirstSource.src },

    { company: BP.src },
    { company: MaxLife.src },

    { company: Vodafone.src },
  ];
  return (
    <div className=" flex items-center shadow-lg py-[50px]">
      <Marquee gradient={false} speed={50}>
        {companyCollab.map((item, i) => {
          return (
            <div className="w-56 flex items-center justify-center" key={i}>
              <img src={item.company} alt="" className="object-cover" />
            </div>
          );
        })}
      </Marquee>
    </div>
  );
};
