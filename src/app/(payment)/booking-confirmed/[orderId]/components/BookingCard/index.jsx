import React from "react";
import ConfirmationHeader from "../ConfirmationHeader/ConfirmationHeader";
import ConfirmationCode from "../ConfirmationCode/ConfirmationCode";
import BookingGreeting from "../BookingGreeting/BookingGreeting";
import BookingSummary from "../BookingSummary/BookingSummary";
import CarImage from "../CarImage/CarImage";
import LocationDetails from "../LocationDetails";
import { useRouter } from "next/navigation";
import PackageField from "../PackageField/PackageField";

const BookingCard = ({
  bookingSummaryData,
  bookingPickUpData,
  bookingDropData,
  trip_type,
  carImageUrl,
}) => {
  // bookingSummaryData



  const router = useRouter();
  return (
    <div className="bg-white h-fit rounded-[20px] shadow-[0px_3px_24px_0px_#0000001F] flex flex-col gap-2 items-center justify-center px-7 py-[2rem]">
      <ConfirmationHeader />
      <BookingGreeting />
      <ConfirmationCode />
      {/* HORIZONTAL LINE */}
      <div className="w-full bg-[#DCDCDC] h-[2px] rounded-[4px] mt-8"></div>

      <div className="grid grid-cols-[40%_auto] gap-2 w-full mt-6">
        <CarImage imgUrl={carImageUrl} alt="" />
        <BookingSummary
          bookingId={bookingSummaryData.confirmationCodeText}
          bookingType={bookingSummaryData.bookingType}
          cabCategory={bookingSummaryData.cabCategory}
          bookingOtp={bookingSummaryData.bookingOtp}
          creationDate={bookingSummaryData.creationDate}
        />
      </div>

      {/* <div className="w-[2px] bg-[#DCDCDC] h-full rounded-[4px] mt-8"></div> */}
      <div className="flex justify-between items-start w-full mt-6">
        <LocationDetails
          locationType={"Pick Up"}
          location={bookingPickUpData.locationText || ""}
          date={bookingPickUpData.date}
          dateLabel={"PickUp date"}
          timeLabel={"PickUp time"}
          time={bookingPickUpData.time || ""}
        />

        <div className="w-[2px] bg-[#DCDCDC] h-[80px] rounded-[4px] mt-8"></div>

        {trip_type !== "LOCAL_RENTAL" && (
          <LocationDetails
            locationType={"Drop"}
            location={bookingDropData.locationText || ""}
            dateLabel={"Drop date"}
            date={bookingDropData.date}
            timeLabel={"Drop time"}
            time={bookingDropData.time || ""}
          />
        )}

        {trip_type === "LOCAL_RENTAL" && (
          <PackageField packageText={bookingSummaryData.packageText} />
        )}
      </div>

      <div className="flex flex-col justify-center gap-4 mt-6">
        <button
          onClick={() => router.push("/")}
          className="outline-none bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[20px] font-semibold text-white rounded-[12px] px-4 py-3 hover:scale-[1.03]"
        >
          Book Again
        </button>
        <h5 className="text-[16px] text-[#333333] flex items-center justify-center font-normal gap-1">
          Have any issue?
          <span className="text-[#7878FF] underline underline-offset-4">
            Report here
          </span>
        </h5>
      </div>
    </div>
  );
};

export default BookingCard;
