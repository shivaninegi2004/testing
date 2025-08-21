import useWindowDimession from "@/lib/hooks/useWindowDimession";
import { Box, Modal } from "@mui/material";
import { useParams } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";
import useGetGlobalInventory from "../hooks/useGetGlobalInventory";
import GlobalCabBookingInventoryDeskTopV2 from "./GlobalCabBookingInventoryDeskTopV2";
import { DateTime } from "luxon";
import CarInventoryListGolbalContainerMob from "../componentsV2/CarInventoryListContainerMob/CarInventoryListGolbalContainerMob";
import GlobalCabBookingInventoryMobV2 from "./GlobalCabBookingInventoryMobV2";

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

const CabBookingInventoryGlobalPage = () => {
  const {
    carInventoryList,
    filterCategoryList,
    tripTypeDetails,
    filterCategoryMap,
    tripTypeInfo,
    isLoading,
    isError,
    isTripCodeChanged,
    tripCodeChangeAlertMsg,
    isTripCodeChangedHandler,
  } = useGetGlobalInventory();

  const { isMobile, isDesktop } = useWindowDimession();
  const params = useParams();
  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const { tripCode, source, destination, isGlobal } = searchQuery || {};
  const { pickupDateTime, totalTime, timeZoneTemp, totalDistance } =
    tripTypeInfo || {};

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  function convertMinutesToHours(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours} : ${remainingMinutes} `;
  }

  const travelDuration = convertMinutesToHours(totalTime);

  const pickupDate = DateTime.fromISO(pickupDateTime)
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
    pickupDate: pickupDate,
    totalKmsTextVal: `${totalDistance} kms`,
    travelDuration: `${travelDuration} Appx`,
  };

  return (
    <>
      {/* DESKTOP VIEW FOR INDIA */}
      {isDesktop === true && (
        <GlobalCabBookingInventoryDeskTopV2
          tripCode={tripCode}
          tripInfoData={tripInfoData}
          tripTypeDetails={tripTypeDetails}
          filterCategoryList={filterCategoryList}
          filterCategoryMap={filterCategoryMap}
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
        <GlobalCabBookingInventoryMobV2
          carInventoryList={carInventoryList}
          isLoading={isLoading}
          tripTypeDetails={tripTypeDetails}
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

export default CabBookingInventoryGlobalPage;
