import React from "react";
import our_services1 from "@/assets/image/corporate-car-rental/our_services1.svg";
import our_services2 from "@/assets/image/corporate-car-rental/our_services2.svg";
import our_services3 from "@/assets/image/corporate-car-rental/our_services3.svg";
import our_services4 from "@/assets/image/corporate-car-rental/our_services4.svg";

const OurServices = () => {

  const ourServices = [
    {
    title: "Airport Transfer",
    desc: "Premium Airport transfers for employees, guests & VIP’s with verified & professional chauffeurs & 24*7 Service centre.",
    img: our_services1
  },
    {
    title: "Outstation Travel",
    desc: "Providing outstation and inter city rentals for your employees, guests important personnel’s.",
    img: our_services2
  },
    {
    title: "Local Car Rental",
    desc: "Hire chauffeur driven cabs for commuting your employees for meetings or your guests from or to hotels.",
    img: our_services3
  },
    {
    title: "Corporate Events & Conferences",
    desc: "We have you covered for all your people commuting needs during events & conferences.",
    img: our_services4
  }
]
  return (
    <div className="flex flex-col py-8">
      <h2 className="text-[36px] text-[#000088] font-bold text-center py-2">
        Our Services
      </h2>
      <p className="text-[16px] text-[#424242] text-center px-[14%] pb-8">
        WTicabs efficiently manage ground transportation services for corporate
        by providing safe and secure employee mobility experience through better
        governance & pre-configured processes to apply operational excellence
        techniques to continually involve your mobility needs.
      </p>
      <div className="w-full flex flex-wrap gap-6">
        {ourServices.map((item, i) => (
         <div key={i} className="w-[276px] h-[374px] bg-white rounded-[12px] shadow-[0px_3px_20px_0px_#00008829] flex flex-col items-center gap-5 px-4 py-6">
         <img src={item.img.src} alt="our_services1" className="rounded-[12px]"/>
         <h3 className="text-[24px] text-[#000088] font-semibold text-center leading-[24px]">
         {item.title}
         </h3>
         <p className="w-full font-normal text-[14px] text-[#333333] text-center px-2 leading-[18px]">{item.desc}</p>
       </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
