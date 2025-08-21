"use client";
import React from "react";
import CarIcon from "@/assets/image/B2bImages/CarIcon.svg";
import corporateCar from "@/assets/image/B2bImages/corporateCar.svg";
import electricVehicle from "@/assets/image/B2bImages/electricVehicle.svg";
import airportTransfer from "@/assets/image/B2bImages/airportTransfer.svg";
import mobilitySol from "@/assets/image/B2bImages/mobilitySol.svg";
import strategic from "@/assets/image/B2bImages/strategic.svg";
import eventCommute from "@/assets/image/B2bImages/eventCommute.svg";
import monthlyRental from "@/assets/image/B2bImages/monthlyRental.svg";
import fleetPro from "@/assets/image/B2bImages/fleetPro.svg";
import Link from "next/link";
import Container from "../Container/Container";

const B2bService = () => {
  const data = [
    {
      title: "Employee Transportation",
      img: CarIcon.src,
      description: `Commuting your employees daily from office to home and vice-versa ensuring all the compliance & safety measures.`,
      href: "/employee-transportation-services",
    },
    {
      title: "Corporate Car Rental",
      img: corporateCar.src,
      description: `Managing Adhoc commute for your employees, guests and VIP’s like airport transfers, traveling outstation, events etc.`,
      href: "/corporate-car-rental",
    },
    {
      title: "Airport Transfers",
      img: airportTransfer.src,
      description: `Gives employees the comfort of home to office cabs with WTicabs employee transport service.`,
      href: "/airport-transfer",
    },
    {
      title: "Long Term Car Rental",
      img: monthlyRental.src,
      description: `Transporting employees to sites of projects situated in tier 2 & tier 3 cities or offsite – customized as per the clients requirements.`,
      href: "/monthly-car-rental",
    },
    {
      title: "Fleet Management Services",
      img: fleetPro.src,
      description: `Efficient and reliable Fleet Management Services to optimize operations, reduce costs, and ensure seamless transportation for your business.`,
      href: "/fleet-pro",
    },
    {
      title: "Event Transportation",
      img: eventCommute.src,
      description: `Optimizing Fleet, Managing transport team & Transiting to an Automated Workplace Commute Ecosystem`,
      href: "/event-transportation-services",
    },
    {
      title: "Electric Vehicle (EV) Transportation",
      img: electricVehicle.src,
      description: `Deploying Electric vehicles for Corporates across the country`,
      href: "/electric-vehicles",
    },
    {
      title: "Mobility Solutions",
      img: mobilitySol.src,
      description: `Redefine entire Corporate Transportation Experience through our Managed Staff Mobility Solutions`,
      href: "/mobility-solutions",
    },
    {
      title: "Strategic Consulting and Advisory",
      img: strategic.src,
      description: `Empowering businesses with strategic insights and expert advisory to drive sustainable growth and success.`,
      href: "/strategy-consulting-services",

    },
  ];
  return (
    <div className="py-[60px] flex flex-col gap-10">
      <div className=" flex flex-col items-center">
        <div className="text-center w-[840px]">
          <h2 className="font-semibold text-[32px] text-[#000088]">
            Our Services
          </h2>
          <p className="text-[#4E4E4E] font-medium mt-5">
            {/* WTicabs efficiently manage ground transportation a services for
              corporate by providing safe and secure employee mobility experience
              through better governance & pre-configured processes to apply
              operational excellence techniques to continually involve your
              mobility needs. */}
            WTicabs simplifies corporate ground transportation. We provide safe
            and secure employee mobility solutions through efficient processes
            and operational excellence.
          </p>
        </div>
      </div>
      <div className=" grid grid-cols-3 gap-y-14 gap-x-9 mt-[70px]">
        {data.map((item, i) => (
          <div key={i} className="w-full h-full pb-4">
            <div className="px-[48px] pt-[52px] pb-[40px]  text-center w-[380px] h-full relative bg-white flex items-center justify-between  flex-col rounded-[12px]">
              <span className="absolute -top-[50px] bg-white shadow-md rounded-[16px] p-4 h-[88px] w-[88px] flex items-center justify-center z-10 ">
                <img src={item.img} alt="" className="w-[88px] h-[88px]" />
              </span>
              <h3 className="text-[24px]  font-bold">{item.title}</h3>
              <p className="text-[#333333] mt-[12px] line-clamp-4">
                {item.description}
              </p>

              <Link
                href={`${item.href}`}
                // onClick={() => router.push(`${item.href}`)}
                className="text-blue-700 underline mt-4"
              >
                View more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default B2bService;
