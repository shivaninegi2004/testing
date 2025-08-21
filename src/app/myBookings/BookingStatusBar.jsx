import React from "react";
import CarSVGOrange from "../../assets/image/directions_car.svg";
import CarSVGGray from "../../assets/image/directions_car_gray.svg";

const BookingStatusBar = ({ bookingStatus, setBookingStatus }) => {
  return (
    <>
      <button
        className={`border-none outline-none rounded-[12px] ${
          bookingStatus == "CONFIRMED" ? "bg-[#FFEDDD]" : "bg-[#F5f5f5]"
        }  text-center py-3 px-4 flex items-center justify-center gap-2`}
        onClick={() => setBookingStatus("CONFIRMED")}
      >
        <img
          src={bookingStatus == "CONFIRMED" ? CarSVGOrange.src : CarSVGGray.src}
          alt="MyBookingSVG"
        />
        <span
          className={
            bookingStatus == "CONFIRMED"
              ? "text-transparent bg-clip-text bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
              : "text-[#888888]"
          }
        >
          Upcoming
        </span>
      </button>
      <button
        onClick={() => setBookingStatus("CANCELLED")}
        className={`border-none outline-none rounded-[12px] ${
          bookingStatus == "CANCELLED" ? "bg-[#FFEDDD]" : "bg-[#F5f5f5]"
        }  text-center py-3 px-4 flex items-center justify-center gap-2`}
      >
        <img
          src={bookingStatus == "CANCELLED" ? CarSVGOrange.src : CarSVGGray.src}
          alt="MyBookingSVG"
        />
        <span
          className={
            bookingStatus == "CANCELLED"
              ? "text-transparent bg-clip-text bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
              : "text-[#888888]"
          }
        >
          Cancelled
        </span>
      </button>
      <button
        onClick={() => setBookingStatus("COMPLETED")}
        className={`border-none outline-none rounded-[12px] ${
          bookingStatus == "COMPLETED" ? "bg-[#FFEDDD]" : "bg-[#F5f5f5]"
        }  text-center py-3 px-4 flex items-center justify-center gap-2`}
      >
        <img
          src={bookingStatus == "COMPLETED" ? CarSVGOrange.src : CarSVGGray.src}
          alt="MyBookingSVG"
        />{" "}
        <span
          className={
            bookingStatus == "COMPLETED"
              ? "text-transparent bg-clip-text bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
              : "text-[#888888]"
          }
        >
          Completed
        </span>
      </button>
    </>
  );
};

export default BookingStatusBar;
