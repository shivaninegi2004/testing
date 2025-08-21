import React from "react";
import Link from "next/link";

const ElectricVehicleServices = () => {
  const EVArr = [
    {
      text: "Electric Vehicles Transport in Delhi NCR",
      slug: "electric-vehicles-in-delhi-ncr",
    },
    {
      text: "Electric Vehicles Transport in Bangalore",
      slug: "electric-vehicles-in-bangalore",
    },
    {
      text: "Electric Vehicles Transport in Hyderabad",
      slug: "electric-vehicles-in-hyderabad",
    },
    {
      text: "Electric Vehicles Transport in Pune",
      slug: "electric-vehicles-in-pune",
    },
    {
      text: "Electric Vehicles Transport in Mumbai",
      slug: "electric-vehicles-in-mumbai",
    },
    {
      text: "Electric Vehicles Transport in Kolkata",
      slug: "electric-vehicles-in-kolkata",
    },
    {
      text: "Electric Vehicles Transport in Chennai",
      slug: "electric-vehicles-in-chennai",
    }
  ];

  return (
    <div className="py-[60px] bg-white rounded-[12px] px-20">
      <h2 className="font-semibold text-[32px] text-center text-[#000088] pb-8">
        Electric Vehicles Transportation Service in India
      </h2>
      <div className="w-full flex flex-wrap">
        {EVArr.map((item, i) => {
          return (
            <div className="w-3/12 pe-4 mt-4" key={i}>
              <Link href={item.slug} key={i}>
                <h4
                  key={i}
                  className="text-nowrap text-[#393939] text-[14px] font-bold leading-[16px]"
                >
                  {item.text}
                </h4>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ElectricVehicleServices;
