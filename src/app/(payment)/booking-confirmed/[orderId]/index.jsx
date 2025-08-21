import useWindowDimession from "@/lib/hooks/useWindowDimession";
import React, { useEffect } from "react";
import BookingConfirmedPageDesktop from "./desktop";
import useReservationAndReceipt from "../hook/useReservationAndReceipt";
import {
  convertToLocalDateWithLuxon,
  convertToLocalTimeHHMM,
  formatDate,
} from "../../helper.function";
import { splitAndJoinStr } from "@/utils/util";
import { hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";

const BookingConfirmedPage = () => {
  const { isDesktop, isMobile } = useWindowDimession();
  const { isLoading, bookingDetails } = useReservationAndReceipt();
  
  const dispatch = useDispatch()

  const {
    verification_code,
    order_reference_number,
    vehicle_details,
    trip_type_details,
    source,
    destination,
    end_time,
    start_time,
    timezone,
    createdAt,
    package: packageID,
    carImageUrl,
    countryName,
  } = bookingDetails || {};

  const { basic_trip_type, trip_type } = trip_type_details || {};

  useEffect(() => {
    dispatch(hideLoader());
  }, []);

  const isGlobal = countryName !== "india";
  const { model, fleet_id } = vehicle_details || {};

  const { vehicleImageLink } = fleet_id || {};

  const bookingType =
    basic_trip_type === "AIRPORT" ? "AIRPORT" : trip_type?.replace("_", " ");
  const createdAtDate = formatDate(createdAt);

  let packageIDArr = (packageID && packageID.split("_")) || [];
  const packageText = `${packageIDArr[0]} ${packageIDArr[2]}hrs ${packageIDArr[1]}kms`;

  const bookingSummaryData = {
    confirmationCodeText: order_reference_number,
    bookingOtp: verification_code || "",
    bookingType: bookingType,
    cabCategory: model,
    creationDate: createdAtDate,
    packageText: packageText,
    carImageUrl: carImageUrl,
  };

  // IF BOOKING IS GLOBAL

  if (isGlobal === true) {
    bookingSummaryData.carImageUrl = vehicleImageLink || "";
  }

  const pickUpDateStr = convertToLocalDateWithLuxon({
    time: start_time,
    offSet: 0,
    timeZone: timezone,
  });

  const pickUpTimeStr = convertToLocalTimeHHMM({
    time: start_time,
    offSet: 0,
    timeZone: timezone,
  });

  const dropDateStr = convertToLocalDateWithLuxon({
    time: end_time,
    offSet: 0,
    timeZone: timezone,
  });

  const dropTimeStr = convertToLocalTimeHHMM({
    time: end_time,
    offSet: 0,
    timeZone: timezone,
  });

  const bookingPickUpData = {
    tripCode: "", // TRIP CODE NEEDED FROM BACKEND
    locationText: source?.address || "",
    date: pickUpDateStr,
    time: pickUpTimeStr,
  };

  const bookingDropData = {
    tripCode: "", // TRIP CODE NEEDED FROM BACKEND
    locationText: destination?.address || "",
    date: dropDateStr || "",
    time: dropTimeStr,
  };

  return (
    <section>
      <BookingConfirmedPageDesktop
        bookingSummaryData={bookingSummaryData}
        bookingPickUpData={bookingPickUpData}
        bookingDropData={bookingDropData}
        trip_type={trip_type}
        carImageUrl={bookingSummaryData.carImageUrl}
      />
    </section>
  );
};

export default BookingConfirmedPage;
