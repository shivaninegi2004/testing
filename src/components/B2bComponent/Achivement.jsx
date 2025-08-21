import React from "react";
import Achive from "@/assets/image/B2bImages/Achivement.svg";
import Revenue from "@/assets/image/B2bImages/Revenue.svg";
import Partner from "@/assets/image/B2bImages/Partner.svg";
import Team from "@/assets/image/B2bImages/Team.svg";
import Stock from "@/assets/image/B2bImages/Stock.svg";

const Achivement = () => {
  const data = [
    {
      img: Revenue.src,
      title: "Revenue Growth",
      description: "Collaborating with 2,200+ organizations across sectors.",
    },
    {
      img: Team.src,
      title: "Team Expansion",
      description: "From 84 to an empowered workforce of 1000+ employees.",
    },
    {
      img: Partner.src,
      title: "Partnerships",
      description: "Collaborating with 2,200+ organizations across sectors.",
    },
    {
      img: Stock.src,
      title: "Public Listing",
      description: "Successfully listed on the NSE SME platform in 2024",
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-5 py-[60px] items-center">
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <h3 className="text-[#000088] text-[44px] font-semibold">
            Achievements That Define Us
          </h3>
          <p className="text-[#858585] mt-3 ">
            Over the years, WTiCabs has consistently pushed boundaries to
            deliver impactful results:
          </p>
        </div>
        <div>
          <img src={Achive.src} alt="" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {data.map((item, i) => (
          <div
            className="w-[276px] h-[180px] rounded-[12px] p-5 shadow-[0_5px_15px_rgba(0,0,0,0.35)] "
            key={i}
          >
            <p>
              <img src={item.img} alt="" />
            </p>
            <h4 className="text-[20px] text-[#000088] font-semibold mt-[22px] mb-[12px]">
              {item.title}
            </h4>
            <p className="text-[#7C7C7C]">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achivement;
