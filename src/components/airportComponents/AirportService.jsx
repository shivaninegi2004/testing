"use Client";
import React from "react";
import Container from "@/components/Container/Container";
import Link from "next/link";

const AirportService = () => {
  const path = [
    {
      href: "airport-transfer-in-delhi-ncr",
      name: "Airport Transfer Service in Delhi NCR",
    },
    {
      href: "airport-transfer-in-hyderabad",
      name: "Airport Transfer Service in Hyderabad",
    },
    {
      href: "airport-transfer-in-pune",
      name: "Airport Transfer Service in Pune",
    },
    {
      href: "airport-transfer-in-bangalore",
      name: "Airport Transfer Service in Bangalore",
    },
    {
      href: "airport-transfer-in-chennai",
      name: "Airport Transfer Service in Chennai",
    },
    {
      href: "airport-transfer-in-mumbai",
      name: "Airport Transfer Service in Mumbai",
    },
    {
      href: "airport-transfer-in-kolkata",
      name: "Airport Transfer Service in Kolkata",
    },
  ];

  return (
    <div className="">
      <Container>
        <div>
          <h2 className="text-[#000088] text-center text-[32px] font-semibold">
            Airport Transfer Services In India
          </h2>
          <div className="grid grid-cols-4 gap-x-5 gap-y-2 mt-8 items-center justify-center">
            {path.map((item, i) => (
              <h4 key={i}>
                <Link href={`/${item.href}`} className="text-[12px]">
                  {item.name}
                </Link>
              </h4>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AirportService;
