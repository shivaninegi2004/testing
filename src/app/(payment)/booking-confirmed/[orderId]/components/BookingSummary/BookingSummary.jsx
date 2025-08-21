import React from "react";

const BookingSummary = ({
  bookingId,
  bookingType,
  cabCategory,
  creationDate,
  bookingOtp,
}) => {
  return (
    <>
      <div className={`w-full flex flex-col gap-2`}>
        <div className="flex font-medium text-[14px] text-[#787878]">
          Booking ID : <span className="text-[#000000]">{bookingId}</span>
        </div>
        <div className=" flex font-medium text-[14px] text-[#787878]">
          Booking Type : <span className="text-[#000000]">{bookingType}</span>
        </div>
        <div className=" flex font-medium text-[14px] text-[#787878]">
          Cab Category : <span className="text-[#000000]"> {cabCategory} </span>
        </div>
        <div className=" flex font-medium text-[14px] text-[#787878]">
          Creation Date :{" "}
          <span className="text-[#000000]"> {creationDate} </span>
        </div>
        <div className="flex font-medium text-[14px] text-[#787878]">
          Booking Otp : <span className="text-[#000000]"> {bookingOtp} </span>
        </div>
      </div>
    </>
  );
};

export default BookingSummary;
