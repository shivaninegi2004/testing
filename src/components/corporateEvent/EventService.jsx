import React from "react";
import Container from "@/components/Container/Container";
import Link from "next/link";

const EventService = () => {
  const path = [
    {
      href: "event-transportation-service-in-delhi-ncr",
      name: "Event Transportation Service in Delhi NCR",
    },
    {
      href: "event-transportation-service-in-kolkata",
      name: "Event Transportation Service in Kolkata",
    },
    {
      href: "event-transportation-service-in-mumbai",
      name: "Event Transportation Service in Mumbai",
    },
    {
      href: "event-transportation-service-in-pune",
      name: "Event Transportation Service in Pune",
    },
    {
      href: "event-transportation-service-in-bangalore",
      name: "Event Transportation Service in Bangalore",
    },
    {
      href: "event-transportation-service-in-hyderabad",
      name: "Event Transportation Service in Hyderabad",
    },
    {
      href: "event-transportation-service-in-chennai",
      name: "Event Transportation Service in Chennai",
    },
  ];

  return (
    <div className=" py-[60px]">
      <Container>
        <div>
          <h2 className="text-[#000088] text-center text-[32px] font-semibold">
            Event Transportation Services in India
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

export default EventService;
