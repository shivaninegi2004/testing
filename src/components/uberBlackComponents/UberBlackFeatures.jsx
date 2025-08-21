"use client";
import React from "react";
import Container from "../Container/Container";
import driver from "@/assets/UberBlackImages/driver.png";
import WaterBottle from "@/assets/UberBlackImages/WaterBottle.png";
import umbrella from "@/assets/UberBlackImages/umbrella.png";
import support from "@/assets/UberBlackImages/support.png";
import newspaper from "@/assets/UberBlackImages/newspaper.png";
import excellent from "@/assets/UberBlackImages/excellent.png";
import TissueBox from "@/assets/UberBlackImages/tissue-box.png";
import cancelled from "@/assets/UberBlackImages/cancelled.png";

const features = [
  { label: "Professional Drivers", icon: driver.src },
  { label: "Water Bottle", icon: WaterBottle.src },
  { label: "Umbrella", icon: umbrella.src },
  { label: "Newspaper", icon: newspaper.src },
  { label: "24x7 Call Support", icon: support.src },
  { label: "99% Acceptance Rate", icon: excellent.src },
  { label: "Tissue Box", icon: TissueBox.src },
  { label: "Zero Cancellation", icon: cancelled.src },
];

export default function UberBlackFeatures() {
  return (
    <div className="bg-[#EDEDF3] py-12 md:mt-[60px] mt-[32px] md:px-0 px-[16px]">
      <Container>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-[#000088]">
            Why Ride with Uber Black Fleet?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition duration-300 flex flex-col items-center gap-4"
              >
                <img src={item.icon} alt={item.label} className="w-10 h-10" />
                <p className="text-lg font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
