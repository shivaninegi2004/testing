import React from "react";
import Sustainable from "@/assets/image/B2bImages/sustainable.svg";
import Rebost from "@/assets/image/B2bImages/rebost.svg";
import Frugal from "@/assets/image/B2bImages/frugal.svg";
const FoundationPillars = () => {
  const data = [
    {
      img: Sustainable.src,
      title: "Sustainable",
      description: `Prioritizing eco-conscious solutions through initiatives like WTi Charge, which
utilizes solar-powered EV charging stations to promote greener commuting ecosystems.`,
    },
    {
      img: Rebost.src,
      title: "Robust",
      description: `Delivering reliable, high-quality services tailored to corporate needs.`,
    },
    {
      img: Frugal.src,
      title: "Frugal",
      description: `Offering cost-effective, flexible solutions without compromising on service quality.`,
    },
  ];
  return (
    <div className="py-[60px] flex flex-col gap-10">
      <div className=" flex flex-col items-center">
        <div className="text-center">
          <h2 className="font-semibold text-[32px] text-[#7878FF]">
            Our Foundational Pillars
          </h2>
          <h2 className="text-[24px] font-medium text-[#4E4E4E]">
            At WTiCabs, our philosophy is built on three key pillars
          </h2>
        </div>
      </div>
      <div className="flex items-center gap-10 mt-[44px]">
        {data.map((item, i) => (
          <div
            key={i}
            className="w-[378px] h-[276px]  rounded-[12px]  bg-white flex items-center justify-center relative p-5"
          >
            <span className="absolute -top-[72px] bg-white shadow-md rounded-full p-4 h-[152px] w-[152px] flex items-center justify-center z-10 ">
              <img src={item.img} alt="" className="w-[72px] h-[72px]" />
            </span>{" "}
            <div className="text-center pt-[88px]">
              <h3 className="text-[32px] text-[#7878FF] font-medium">
                {item.title}
              </h3>
              <p className="text-[#6D6D6D] font-medium ">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoundationPillars;
