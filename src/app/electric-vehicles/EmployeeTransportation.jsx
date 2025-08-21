"use client"
import React, { useState } from "react";
import ET1 from "@/assets/image/EV/ET1.svg";
import ET2 from "@/assets/image/EV/ET2.svg";
import ET3 from "@/assets/image/EV/ET3.svg";
import ET4 from "@/assets/image/EV/ET4.svg";

const EmployeeTransportation = () => {

    const [readMore, setReadMore] = useState(-1)

  const ourServices = [
    {
    title: "Environmental Impact",
    desc: "By reducing carbon emissions, EVs contribute to a cleaner environment, aligning with corporate sustainability goals and enhancing the company's eco-friendly image",
    img: ET1
  },
    {
    title: "Reduced Maintenance Cost",
    desc: "EV fleets generally have fewer moving parts than traditional vehicles, resulting in lower maintenance costs over time.",
    img: ET2
  },
    {
    title: "Health Benefits",
    desc: "The reduced air pollution from EVs can positively impact the health and well-being of employees and the surrounding community, EVs for greener future.",
    img: ET3
  },
    {
    title: "Innovations",
    desc: "Adopting EV services showcases a commitment to innovation, positioning the company as a forward-thinking, technologically advanced organization.",
    img: ET4
  }
]

    const onReadMoreClick = (index) => {
        setReadMore(readMore == index ? -1 : index)
    }

  return (
    <div className="flex flex-col pt-8 pb-16">
      <h2 className="text-[32px] text-[#000088] font-bold text-center py-8">
        Benefits Of Using EV&apos;s for Employee Transportation
      </h2>
      <div className="w-full flex flex-wrap gap-6">
        {ourServices.map((item, i) => (
            <div key={i} className={`w-[276px] ${readMore == i ? 'h-full' : 'h-[294px]'}  bg-white rounded-[12px] shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-start gap-3 px-4 py-4`}>
            <img src={item.img.src} alt="our_services1" className="rounded-[12px]"/>
            <h4 className="text-[18px] text-[#000088] font-bold">
            {item.title}
            </h4>
            <p className="w-full font-normal text-[14px] text-[#333333] leading-[18px]">{readMore == i ? item.desc : item.desc.substring(0, 70)}</p>
            <button className="text-[#7878FF] text-[14px] font-normal underline " onClick={() => onReadMoreClick(i)}>{readMore == i ? 'Read Less' : 'Read more'}</button>
       </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeTransportation;
