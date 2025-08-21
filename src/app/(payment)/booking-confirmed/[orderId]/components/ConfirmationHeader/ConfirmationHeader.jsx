import React from "react";
import BookingConfirmedIcon from "@/assets/image/BookingConfirmedIcon.svg";

const ConfirmationHeader = () => {
  return (
    <div>
      <h2 className="text-[#31B79E] text-[20px] font-semibold flex items-center justify-center gap-2">
        <img
          className="fill-[#31B79E] text-white size-[20px]"
          src={BookingConfirmedIcon.src}
          alt="BookingConfirmedIcon"
        />{" "}
        Booking Confirmed
      </h2>
    </div>
  );
};

export default ConfirmationHeader;
