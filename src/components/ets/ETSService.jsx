import React from "react";
import Container from "@/components/Container/Container";
import Link from "next/link";

const ETSService = () => {
  const path = [
    {
      href: "employee-transportation-services-in-delhi-ncr",
      name: "Employee Transportation Services in Delhi NCR",
    },
    {
      href: "employee-transportation-services-in-kolkata",
      name: "Employee Transportation Services in Kolkata",
    },
    {
      href: "employee-transportation-services-in-mumbai",
      name: "Employee Transportation Services in Mumbai",
    },
    {
      href: "employee-transportation-services-in-pune",
      name: "Employee Transportation Services in Pune",
    },
    {
      href: "employee-transportation-services-in-bangalore",
      name: "Employee Transportation Services in Bangalore",
    },
    {
      href: "employee-transportation-services-in-hyderabad",
      name: "Employee Transportation Services in Hyderabad",
    },
    {
      href: "employee-transportation-services-in-chennai",
      name: "Employee Transportation Services in Chennai",
    },
  ];

  return (
    <div className=" py-[60px]">
      <Container>
        <div>
          <h2 className="text-[#000088] text-center text-[32px] font-semibold">
            Employee Transportation Service in India
          </h2>
          <div className="grid grid-cols-4 gap-x-5 gap-y-2 mt-8">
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

export default ETSService;
