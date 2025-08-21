"use client";

import Image from "next/image";
import Earnings from "@/assets/UberBlackImages/earnings.png";
import Verified from "@/assets/UberBlackImages/verified.png";
import  Quality from "@/assets/UberBlackImages/quality.png";
import FlexibleHours from "@/assets/UberBlackImages/working-hours.png";
import SupportTraining from "@/assets/UberBlackImages/supportTraining.png";
import Perks from "@/assets/UberBlackImages/perks.png" 
const benefits = [
  {
    title: "Higher Earnings Per Ride",
    image: Earnings.src,
  },
  {
    title: "Verified Uber Black Partner",
    image: Verified.src,
  },
  {
    title: "Top-Quality Vehicles Provided",
    image: Quality.src,
  },
  {
    title: "Flexible Hours",
    image: FlexibleHours.src,
  },
  {
    title: "Driver Support & Training",
    image: SupportTraining.src,
  },
  {
    title: "Exclusive Driver Perks",
    image: Perks.src,
  },
];

export default function WhyDriveWithUs() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-10">

        <div className="w-full">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Why Drive with Us?
       </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
                          <div
                key={index}
                className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition"
              >
             <Image
                  src={benefit.image}
                  alt={benefit.title}
                  width={40}
                  height={40}
                  className="object-contain"
                />
                <p className="text-gray-800 font-medium">{benefit.title}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
