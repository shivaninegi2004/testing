import React from "react";
import Container from "../Container/Container";
import PremiumRearSeating from "@/assets/image/myTripImages/PremiumRearSeating.svg";
import LargeBootSpace from "@/assets/image/myTripImages/LargeBootSpace.svg";
import HighGroundClearance from "@/assets/image/myTripImages/HighGroundClearance.svg";
import SilentHybridDrive from "@/assets/image/myTripImages/SilentHybridDrive.svg";
import SafetySuite from "@/assets/image/myTripImages/SafetySuite.svg";
import EcoFriendlyCredentials from "@/assets/image/myTripImages/EcoFriendlyCredentials.svg";
const uspItems = [
  {
    icon: PremiumRearSeating.src,
    title: "Premium Rear Seating",
    description:
      "Reclining rear seats, enhanced legroom – ideal for CXO commuters",
  },
  {
    icon: LargeBootSpace.src,
    title: "Large Boot Space (373L)",
    description: "Easily accommodates airport luggage, daily office bags",
  },
  {
    icon: HighGroundClearance.src,
    title: "High Ground Clearance",
    description: "Ensures smooth travel over speed bumps and bad roads",
  },
  {
    icon: SilentHybridDrive.src,
    title: "Silent Hybrid Drive",
    description:
      "Quiet rides enhance passenger comfort during phone calls or work",
  },
  {
    icon: SafetySuite.src,
    title: "Safety Suite (6 airbags, ABS, ESP)",
    description:
      "Crucial for employee insurance, risk mitigation, and vendor compliance",
  },
  {
    icon: EcoFriendlyCredentials.src,
    title: "Eco-Friendly Credentials",
    description:
      "Helps meet ESG, BRSR, and carbon reduction mandates for corporates",
  },
];
const UniqueSellingPoints = () => {
  return (
    <div className="bg-[#EDEDF3] min-h-screen px-6 py-12">
      <Container>
        <div className="mx-auto text-center">
          {/* <h3 className="text-[#7878FF] font-semibold text-[24px] mb-[16px]">
            Unique Selling Price
          </h3> */}
          <h2 className="text-[32px] max-md:text-[24px] font-semibold text-[#000] mb-10">
            We are here for you! How can we help?
          </h2>

          <div className="grid md:grid-cols-3 gap-[30px]">
            {uspItems.map((item, index) => (
              <div
                key={index}
                className={`bg-white shadow-md rounded-[12px] py-6 px-4 h-[172px] text-center transition hover:shadow-lg ${
                  index >= 3 && index <= 5 ? "mt-[30px]" : ""
                }`}
              >
                <div className="flex justify-center relative">
                  <img src={item?.icon} alt="" className="mt-[-55px]" />
                </div>
                <h3 className="text-[22px] max-md:text-[18px] leading-[32px] mt-[20px] font-semibold text-[#000] mb-[12px]">
                  {item.title}
                </h3>
                <h4 className="text-[#5E5E5E] text-[16px] max-md:text-[14px] leading-[24px]">
                  {item.description}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};
export default UniqueSellingPoints;
