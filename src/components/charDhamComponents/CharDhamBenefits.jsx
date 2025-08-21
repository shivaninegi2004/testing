import React from "react";
import Image from "next/image";
import greenCardIcon from "@/assets/charDhamImages/greenCardIcon.svg";
import tourGuideIcon from "@/assets/charDhamImages/tourGuideIcon.svg";
import vehicleIcon from "@/assets/charDhamImages/vehicleIcon.svg";
import customRequestIcon from "@/assets/charDhamImages/customRequestIcon.svg";
import itineraryIcon from "@/assets/charDhamImages/itineraryIcon.svg";

const benefits = [
  {
    icon: greenCardIcon,
    text: "End-to-end trip handling including green card",
  },
  {
    icon: tourGuideIcon,
    text: "Drivers who will also be Tour Guides",
  },
  {
    icon: vehicleIcon,
    text: "Wide Range of Vehicles",
  },
  {
    icon: customRequestIcon,
    text: "Custom requests and requirements",
  },
  {
    icon: itineraryIcon,
    text: "Flexible Itineraries",
  },
];

const CharDhamBenefits = () => {
  return (
    <section className="bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] text-white py-10 px-4 text-center">
      <h2 className="md:text-[30px] text-[24px] font-semibold mb-[50px]">
        When You Book a Char Dham Cab with Us, You Get:
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center gap-3">
            <div className="flex items-center justify-center mb-[20px]">
              <Image src={benefit.icon} alt="Benefit Icon" />
            </div>
            <h3 className="text-[18px] leading-[22px] font-normal">{benefit.text}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CharDhamBenefits;
