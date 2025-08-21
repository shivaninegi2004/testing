import React from "react";
import MyBookingImg from '../../assets/image/my_booking_hero.svg'


const HeroBookingSection = () => {
  return (
    <>
      <div className="w-full h-full relative" name="HeroBookingImg">
        <div className="w-full absolute top-[20%] text-white text-[32px] font-bold text-center">
          My Bookings
        </div>
        <img
          src={MyBookingImg.src}
          alt="My Booking Img"
          className="w-full h-[180px] object-cover"
        />
      </div>
    </>
  );
};

export default HeroBookingSection;
