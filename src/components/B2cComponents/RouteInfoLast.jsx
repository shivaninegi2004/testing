import React from "react";
import Container from "@/components/Container/Container";
import { RxCountdownTimer } from "react-icons/rx";

const features = [
  { title: "9.4 Kms", subtitle: "Distance" },
  { title: "25 Mins", subtitle: "Average Duration" },
  { title: "₹ 80", subtitle: "Average Price" },
  { title: "Fleet Type", subtitle: "Sedan or Similar" },
];

const RouteInfoLast = () => {
  return (
    <Container>
      <div className="bg-[#fff] p-[20px] pb-[20px] mb-[60px] px-[70px] rounded-xl">
        <div className="flex gap-40">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <RxCountdownTimer className="text-[#7878FF] w-[70px] h-[70px] p-[12px] bg-[#F2F2FF] rounded-xl m-auto "/>
              <h3 className="text-[#5A5A5A] text-[28px] font-bold mt-[15px]">
                {feature.title}
              </h3>
              <p className="text-[#8A8A8A] text-xl">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default RouteInfoLast;
