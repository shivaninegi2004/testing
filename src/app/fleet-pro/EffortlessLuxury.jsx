import React from "react";
import effortless_luxury_car from "@/assets/image/FleetPro/effortless_luxury_car.svg";
import Container from "@/components/Container/Container";
import Link from "next/link";

const EffortlessLuxury = () => {
  return (
    <div className="bg-white py-12">
      <Container>
        <div className="flex py-6 gap-6 max-sm:flex-col" name="trustedSection">
          <div name="left" className="flex flex-col h-full gap-4 w-[50%]">
            <h2 className="text-[40px] text-[#000088] leading-[42px]">
              Effortless Luxury, In Partnership with Uber Black
            </h2>
            <h3 className="text-[#333333] text-[24px] leading-[28px]">
              Elevate Your Journey with Premium Car Rentals and Uber Black
              Partnership
            </h3>
            <p className="text-[16px] font-normal text-[#333333] leading-[24px]">
              Experience a seamless blend of luxury, convenience, and style. Our
              exclusive partnership with Uber Black ensures top-tier vehicles
              and professional service for every journey. Whether it’s a
              business trip or a night out, travel confidently with the premium
              experience you deserve.
            </p>
            <Link href="/uber-black-partner">
              <button className="inline-block rounded-[12px] bg-[#000088] text-[#fff] px-5 py-2 sm:px-6 sm:py-3 text-[14px] sm:text-[16px] md:text-[18px] font-semibold">
                Learn More
              </button>
            </Link>
          </div>
          <div className=" w-[50%]">
            <img
              src={effortless_luxury_car.src}
              className="rounded-[12px] w-full h-full"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default EffortlessLuxury;
