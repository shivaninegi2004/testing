import React from "react";
import Risk from "@/assets/image/mobilitySolution/risk.svg";
import Saving from "@/assets/image/mobilitySolution/saving.svg";
import Core from "@/assets/image/mobilitySolution/core.svg";
import Csat from "@/assets/image/mobilitySolution/Csat.svg";
import PaperLess from "@/assets/image/mobilitySolution/paperless.svg";
import Sla from "@/assets/image/mobilitySolution/Sla.svg";
import Saas from "@/assets/image/mobilitySolution/Saas.svg";
import Engagement from "@/assets/image/mobilitySolution/engagement.svg";

const ServiceProvider = () => {
  const data = [
    {
      img: Saving.src,
      title: "Significant Cost Savings",
    },
    {
      img: Engagement.src,
      title: "Single Engagement",
    },
    {
      img: Saas.src,
      title: "SaaS Based Technology",
    },
    {
      img: Sla.src,
      title: "SLA Based Operations",
    },
    {
      img: Risk.src,
      title: "Managing Risk",
    },
    {
      img: Core.src,
      title: "MSP-Core Business",
    },

    {
      img: Csat.src,
      title: "Over 95% CSAT",
    },

    {
      img: PaperLess.src,
      title: "Paperless Operations",
    },
  ];
  return (
    <div className="py-[60px]">
      <div>
        <h2 className="text-[32px] text-[#000088] font-bold text-center">
          What Makes us an Elite Managed Service Provider
        </h2>
        <p className="w-[748px] text-center mx-auto mt-3 text-[20px] text-[#333]">
          Rely on our extensive transport solution tailored corporates to
          improve employee safety and transport productivity
        </p>
      </div>
      <div className="grid grid-cols-4 gap-8 mt-10">
        {data.map((item, i) => {
          return (
            <div className="w-[276px] bg-white flex items-center justify-center flex-col gap-5 p-5 rounded-[12px] " key={i}  style={{
                boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px"  }} >
              <img src={item.img} alt="" className="h-[36px] w-[36px]" />
              <h4 className="font-semibold">{item.title}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceProvider;
