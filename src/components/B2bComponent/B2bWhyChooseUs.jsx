"use client";
import React from "react";
import { ChooseUsCard } from "./ChooseUsCard";
import Nationwide from "@/assets/image/B2bImages/Nationwide.svg";
import CarKey from "@/assets/image/B2bImages/carKey.svg";
import EarPiece from "@/assets/image/B2bImages/earPiece.svg";
import Insurance from "@/assets/image/B2bImages/insurance.svg";

const B2bWhyChooseUs = () => {
  const cardData = [
    {
      title: "Nationwide and Global Reach",
      img: Nationwide.src,
      description: "Presence in Tier 2, Tier 3 cities, and major airports.",
    },
    {
      title: `Sustainability at Core`,
      img: EarPiece.src,
      description: ` Eco-friendly solutions powered by technology.`,
    },
    {
      title: "Tailored Solutions",
      img: Insurance.src,
      description: "Customizable services to meet your unique requirements.",
    },
    {
      title: "Unmatched Expertise",
      img: CarKey.src,
      description: "Over a decade of proven excellence in corporate mobility.",
    },
  ];

  return (
    <div className="py-16">
      <div className="flex flex-col gap-10">
        <h2 className="text-[#000088] text-[36px] font-semibold text-center">
          Why Choose WTi For Business
        </h2>
        <div className="w-full  bg-white rounded-[12px] grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 gap-3 ">
          {cardData.map((item, i) => {
            return (
              <div key={i} className="transition duration-200 ">
                <ChooseUsCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default B2bWhyChooseUs;
