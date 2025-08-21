"use client"
import React from "react";
import AirportCounter1 from "@/assets/image/AirportCounterImages/AirportCounter1.svg";
import AirportCounter2 from "@/assets/image/AirportCounterImages/AirportCounter2.svg";
import AirportCounter3 from "@/assets/image/AirportCounterImages/AirportCounter3.svg";
import ContactIcon from "@/assets/image/AirportCounterImages/ContactIcon.svg";
import EmailIcon from "@/assets/image/AirportCounterImages/EmailIcon.svg";
import LocationIcon from "@/assets/image/AirportCounterImages/LocationIcon.svg";
const LocationCounterInner = ({ slug, contactNumber, email }) => {
  const formattedSlug = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : '';
  return (
    <div className="pt-[66px] pb-[60px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
        <div className="flex flex-col">
          <div className="flex flex-col gap-[16px]">
            <h2 className="text-[#000088] text-[31px] font-semibold">
              WTicabs – Airport Counters Across India
            </h2>
            <p className="text-[#333] text-[16px] mb-[28px]">
              Welcome to WTicabs, your reliable travel companion at major
              airports across India. We proudly serve travelers at Bangalore,
              Jaipur, Rajahmundry, Guwahati, Amritsar, Madurai, Jabalpur,
              Bhopal, Gwalior, Chennai, Port Blair, Varanasi, and Gaya. Whether
              you need a seamless airport transfer, local rides, or outstation
              trips, our counters provide quick bookings and personalized
              assistance. Experience safe, comfortable, and affordable rides
              with our professional drivers and well-maintained cabs. Choose
              WTicabs for hassle-free travel, every time!
            </p>
          </div>

          <div className="grid grid-cols-2 bg-[#fff] px-[16px] py-[16px] rounded-xl">
            <div className="flex gap-[12px] mb-[24px] items-center">
              <img
                className="w-[54px]"
                src={ContactIcon.src}
              />
              <p className="text-[16px] font-normal">
                <span className="text-[16px] font-normal">{contactNumber}</span>
              </p>
            </div>
            <div className="flex gap-[12px] mb-[24px] items-center">
              <img
                className="w-[54px]"
                src={EmailIcon.src}
              />
              <p className="text-[16px] font-normal">
                <span className="text-[16px] font-normal">
                  {email}
                </span>
              </p>
            </div>
            <div className="flex gap-[12px] items-center">
              <img
                className="w-[54px]"
                src={LocationIcon.src}
              />
              <p className="text-[16px] font-normal">
                <span className="text-[16px] font-normal">{formattedSlug}</span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <img className="mb-[12px]" src={AirportCounter1.src} />
          <div className="flex gap-[12px]">
            <img src={AirportCounter2.src}></img>
            <img src={AirportCounter3.src}></img>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationCounterInner;
