import React from "react";
import { FaCar } from "react-icons/fa6";
import { IoMdArrowBack } from "react-icons/io";
import { GiCancel } from "react-icons/gi";
import { FaRegCheckCircle } from "react-icons/fa";

const BookingStatusBarMobile = ({ bookingStatus, setBookingStatus }) => {
  return (
    <React.Fragment>
      <div className="flex flex-col px-6 bg-white pt-[66px]">
        <div className="flex justify-center items-center relative pb-5">
          <button className="absolute left-0">
            <IoMdArrowBack className="text-[24px]" />
          </button>
          <h2 className="text-[#000000] text-[20px] font-semibold">
            My Bookings
          </h2>
        </div>
        <div className="w-full h-[1px] bg-[#E8E8E8]"></div>
        <div className="w-full flex justify-between items-center py-6">
          <button
            className={`flex items-center gap-2  border rounded-[12px] ${
              bookingStatus == "CONFIRMED"
                ? "border-[#49C401] px-3 py-2"
                : "border-transparent"
            }`}
            onClick={() => setBookingStatus("CONFIRMED")}
          >
            <FaCar
              className={`${
                bookingStatus == "CONFIRMED"
                  ? "text-[#49C401]"
                  : "text-[#A0A0A0]"
              }  text-[16px]`}
            />
            <span
              className={
                bookingStatus == "CONFIRMED"
                  ? "text-[#49C401] text-[14px] font-semibold"
                  : "text-[#A0A0A0] text-[14px] font-semibold"
              }
            >
              Upcoming
            </span>
          </button>
          <button
            className={`flex items-center gap-2  border rounded-[12px] ${
              bookingStatus == "COMPLETED"
                ? "border-[#49C401] px-3 py-2"
                : "border-transparent"
            }`}
            onClick={() => setBookingStatus("COMPLETED")}
          >
            <FaRegCheckCircle
              className={`${
                bookingStatus == "COMPLETED"
                  ? "text-[#49C401]"
                  : "text-[#A0A0A0]"
              }  text-[16px]`}
            />
            <span
              className={
                bookingStatus == "COMPLETED"
                  ? "text-[#49C401] text-[14px] font-semibold"
                  : "text-[#A0A0A0] text-[14px] font-semibold"
              }
            >
              Completed
            </span>
          </button>
          <button
            className={`flex items-center gap-2  border rounded-[12px] ${
              bookingStatus == "CANCELLED"
                ? "border-[#49C401] px-3 py-2"
                : "border-transparent"
            }`}
            onClick={() => setBookingStatus("CANCELLED")}
          >
            <GiCancel
              className={`${
                bookingStatus == "CANCELLED"
                  ? "text-[#49C401] "
                  : "text-[#A0A0A0]"
              }  text-[16px]`}
            />
            <span
              className={
                bookingStatus == "CANCELLED"
                  ? "text-[#49C401] text-[14px] font-semibold"
                  : "text-[#A0A0A0] text-[14px] font-semibold"
              }
            >
              Cancelled
            </span>
          </button>
        </div>
      </div>
    </React.Fragment>
  );
};

export default BookingStatusBarMobile;
