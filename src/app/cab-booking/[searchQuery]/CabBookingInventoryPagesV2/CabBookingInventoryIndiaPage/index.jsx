import React, { useEffect } from "react";
import IndiaCabBookingInventoryDeskTopV2 from "./IndiaCabBookingInventoryDeskTopV2";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import { useParams } from "next/navigation";
import useGetIndiaInventory from "../hooks/useGetIndiaInventory";
import { useSelector } from "react-redux";
import { Box, Modal } from "@mui/material";
import IndiaCabBookingInventoryMobV2 from "./IndiaCabBookingInventoryMobV2";
import { DateTime } from "luxon";
import { getDifferenceInHours, splitAndJoinStr } from "@/utils/util";
import { searchEngineMap } from "@/utils/searchEngineMap";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#fff",
  // boxShadow: 24,
  p: 4,
  borderRadius: 2,
  outline: "none",
};

const CabBookingInventoryIndiaPagesV2 = () => {
  const { isMobile, isDesktop } = useWindowDimession();
  const {
    carInventoryList,
    tripTypeInfo,
    isLoading,
    isError,
    isTripCodeChanged,
    tripCodeChangeAlertMsg,
    isTripCodeChangedHandler,
  } = useGetIndiaInventory();

  const params = useParams();
  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const { tripCode, source, destination, isGlobal, pickUpTime } =
    searchQuery || {};
  const { start_time, distance_booked, end_time, package_id, currentTripCode } =
    tripTypeInfo || {};

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const diff = getDifferenceInHours(end_time, start_time);

  const isHourlyRental =
    parseInt(currentTripCode) === searchEngineMap.HOURLY_RENTAl;

  const timeZoneTemp = splitAndJoinStr(pickUpTime?.timeZone, "_", "/");

  //
  const updatedDistanceBooked =
    isHourlyRental && package_id?.includes("_")
      ? package_id.split("_")[1]
      : distance_booked;

  const pickupDate = DateTime.fromISO(start_time)
    .setZone(timeZoneTemp)
    .toFormat("yyyy-MM-dd");

  const tripInfoData = {
    tripCode: tripCode,
    sourceTitle: source.sourceTitle || "",
    destinationTitle: destination.destinationTitle || "",
    sourceLatLong: { sourceLat: source.sourceLat, sourceLng: source.sourceLng },
    destinationLatLong: {
      destinationLat: destination.destinationLat,
      destinationLng: destination.destinationLng,
    },
    totalKmsTextVal: `${updatedDistanceBooked} kms`,
    travelDuration: `${diff} hrs Appx`,
    pickupDate: pickupDate,
    start_time: start_time,
    end_time: end_time,
  };

  return (
    <>
      {/* DESKTOP VIEW FOR INDIA */}
      {isDesktop === true && (
        <IndiaCabBookingInventoryDeskTopV2
          tripInfoData={tripInfoData}
          tripTypeInfo={tripTypeInfo} // FOR 3RD ULR MAKE
          isGlobal={isGlobal}
          source={source}
          destination={destination}
          userType={userType}
          carInventoryList={carInventoryList}
          isLoading={isLoading}
        />
      )}

      {/* MOBILE VIEW FOR INDIA */}
      {isMobile === true && (
        <IndiaCabBookingInventoryMobV2
          carInventoryList={carInventoryList}
          tripTypeInfo={tripTypeInfo} // FOR 3RD ULR MAKE
          isLoading={isLoading}
        />
      )}

      {/* ALERT TRIP TYPE CHANGE MESSAGE MODAL*/}

      <Modal
        open={isTripCodeChanged}
        onClose={() => isTripCodeChangedHandler(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flex items-center justify-center flex-col gap-5">
            <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
              {tripCodeChangeAlertMsg}
            </span>
            <button
              className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
              onClick={() => isTripCodeChangedHandler(false)}
            >
              Okay
            </button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default CabBookingInventoryIndiaPagesV2;
