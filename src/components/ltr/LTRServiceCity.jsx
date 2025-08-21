import React from 'react'
import Container from "@/components/Container/Container";
import Link from "next/link";
const LTRServiceCity = () => {

  const path = [
    {
      href: "monthly-car-rental-in-delhi-ncr",
      name: "Monthly Car Rental in Delhi NCR",
    },
    {
      href: "monthly-car-rental-in-kolkata",
      name: "Monthly Car Rental in Kolkata",
    },
    {
      href: "monthly-car-rental-in-mumbai",
      name: "Monthly Car Rental in Mumbai",
    },
    {
      href: "monthly-car-rental-in-pune",
      name: "Monthly Car Rental in Pune",
    },
    {
      href: "monthly-car-rental-in-bangalore",
      name: "Monthly Car Rental in Bangalore",
    },
    {
      href: "monthly-car-rental-in-hyderabad",
      name: "Monthly Car Rental in Hyderabad",
    },
    {
      href: "monthly-car-rental-in-chennai",
      name: "Monthly Car Rental in Chennai",
    },
  ];

  return (
    <div className="pt-[60px] pb-16">
      <Container>
        <div>
          <h2 className="text-[#000088] text-center text-[32px] font-semibold">
          Monthly Car Rental In India
          </h2>
          <div className="grid grid-cols-4 gap-x-5 gap-y-2 mt-8">
            {path.map((item, i) => (
              <h4 key={i}>
                <Link href={`/${item.href}`} className="text-[14px]">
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

export default LTRServiceCity;
