import React from "react";
import Container from "../Container/Container";
import Fully_Customizable_Icon from "@/assets/image/AboutImages/Fully_Customizable_Icon.svg";
import User_Friendly_Icon from "@/assets/image/AboutImages/User_Friendly_Icon.svg";
import Fully_Compliant_Icon from "@/assets/image/AboutImages/Fully_Compliant_Icon.svg";
import Third_Party_Integrations_Icon from "@/assets/image/AboutImages/Third_Party_Integrations_Icon.svg";
import Robust_Booking_Icon from "@/assets/image/AboutImages/Robust_Booking_Icon.svg";
import Time_Icon from "@/assets/image/AboutImages/Time_Icon.svg";

const features = [
  {
    icon: Fully_Customizable_Icon.src,
    title: "Fully Customizable",
    description:
      "Our system is flexible enough to meet the specific needs of clients operators.",
  },
  {
    icon: Time_Icon.src,
    title: "Time & Cost Efficient",
    description:
      "The time to market & cost of implementation is significantly lower compared to starting from scratch.",
  },
  {
    icon: Robust_Booking_Icon.src,
    title: "Robust Booking Engine",
    description:
      "The solution offers a highly scalable & reliable experience for customers.",
  },
  {
    icon: Third_Party_Integrations_Icon.src,
    title: "Third Party Integrations",
    description:
      "Booking can be made available on aggregator apps & services, new software integrations & more.",
  },
  {
    icon: Fully_Compliant_Icon.src,
    title: "Fully Compliant",
    description: "100% Compliant operations in all aspects.",
  },
  {
    icon: User_Friendly_Icon.src,
    title: "User Friendly",
    description:
      "Our design team has thoughtfully created intuitive touch points for all the stakeholders involved.",
  },
];

const SmartMobility = () => {
  return (
    <div className="bg-[#FAFAFA] py-[40px] md:py-[60px]">
      <Container>
        <div className="text-center px-4 md:px-0">
          <h3 className="text-[24px] text-[#7878FF] font-semibold pb-[12px] leading-[36px]">
            Why Choose Us
          </h3>
          <h2 className="text-[20px] md:text-[28px] text-[#333333] leading-[28px] md:leading-[36px] font-bold">
            Experience top-notch cab services with <br /> WTicabs now.
          </h2>
        </div>

        <div className=" mt-[22px] md:mt-[44px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-4 md:mx-0">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#fff] p-[24px] rounded-xl shadow-xl h-[173px]" style={{ boxShadow: '0 4px 6px rgba(138, 138, 138, 0.12)' }}>
              <div className="pb-[16px] flex items-start space-x-4">
                {feature.icon && (
                  <img
                    src={feature.icon}
                    alt={feature.title}
                  />
                )}
                <div>
                  <h4 className="text-[18px] text-[#000000] font-semibold">{feature.title}</h4>
                </div>
              </div>
              <p className="text-[#444444] text-[14px]">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default SmartMobility;
