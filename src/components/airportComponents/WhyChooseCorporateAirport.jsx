"use client";
import React from "react";
import { ChooseUsCard } from "@/components/B2bComponent/ChooseUsCard";
import Nationwide from "@/assets/image/B2bImages/Nationwide.svg";
import CarKey from "@/assets/image/B2bImages/carKey.svg";
import EarPiece from "@/assets/image/B2bImages/earPiece.svg";
import Insurance from "@/assets/image/B2bImages/insurance.svg";

const WhyChooseUs = () => {
  const cardData = [
    {
      title: "Nationwide reach",
      img:Nationwide.src,
      description: "Access vehicles across multiple locations.",
    },
    {
      title: `24/7 Support`,
      img:EarPiece.src,
      description: `Available assistance on the go.`,
    },
    {
      title: "Insurance Coverage",
      img:Insurance.src,
      description: "Comprehensive protection included.",
    },
    {
      title: "Flexible Rentals",
      img:CarKey.src,
      description: "Book by the hour, day, week, or month.",
    },
  ];

  return (
    <div className="pt-16">
      <div className="flex flex-col gap-10">
        <h2 className="text-[#000088] text-[36px] font-semibold text-center">
          Why Choose WTicabs for Corporate Airport Transfer Service?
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

export default WhyChooseUs;
