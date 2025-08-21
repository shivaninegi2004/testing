import React, { useEffect, useState } from "react";
import useGetSingleInventoryDetailGlobal from "../hooks/useGetSingleInventoryDetailGlobal";
import CabBookingDetailDesktopGlobalV2 from "./CabBookingDetailDesktopGlobalV2";
import {
  setAppliedCouponsGlobal,
  setBackendTotalFare,
  setDiscountedTotalPayAmount,
  setGrandTotalPayAmountGlobal,
} from "@/lib/features/slices/reservationGlobalSliceV2";
import { useDispatch, useSelector } from "react-redux";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import CabBookingDetailMobileGlobalV2 from "./CabBookingDetailMobileGlobalV2";
import useGetCoupons from "../hooks/useGetCoupons";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useParams } from "next/navigation";

const CabBookingDetailsGlobalV2 = () => {
  const { isMobile, isDesktop } = useWindowDimession();

  const { couponsList } = useGetCoupons({});

  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const params = useParams();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));
  const { tripTypeDetails } = selectedQuery || {};
  const { airport_type } = tripTypeDetails || {};

  const isAirportType = airport_type === "PICKUP" || airport_type === "DROP";

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const dispatch = useDispatch();
  const {
    isLoading,
    totalFareGlobal,
    totalKilometers,
    fareBreakUpDetailsGlobal,
    vehicleDetailsGlobal,
    isGlobal,
  } = useGetSingleInventoryDetailGlobal({});

  const {
    vehicleImageLink,
    carCategoryName,
    extraArray,
    passengerCapacity,
    extras,
    title,
    rating,
    checkinTooltip,
    checkInluggageCapacity,
    cabinLuggageCapacity,
    cabinTooltip,
  } = vehicleDetailsGlobal || {};

  const {
    tripType,
    airportWaitingCharges = [],
    waitingCharge,
    waitingInterval,
    freeWaitingTime,
  } = fareBreakUpDetailsGlobal || {};

  const inclusionsCharges = {
    airportPickupCharge: airportWaitingCharges[0],
  };

  const exclusionsCharges = {
    airportWaitingCharges: airportWaitingCharges,
  };

  const carDetailCardData = {
    carImageData: {
      imgUrl: vehicleImageLink, // REQUIRED FROM BACKEND
      type: carCategoryName,
    },
    carDetailData: {
      amenitieTextList: extras,
      //   iconsList: iconsList,
      title: title,
      seats: passengerCapacity,
      checkinTooltip: checkinTooltip,
      checkInluggageCapacity: checkInluggageCapacity,
      cabinLuggageCapacity: cabinLuggageCapacity,
      cabinTooltip: cabinTooltip,
      ratePoints: rating,
      isGlobal: isGlobal,
    },
  };

  useEffect(() => {
    if (totalFareGlobal) {
      dispatch(setBackendTotalFare({ backendTotalFare: totalFareGlobal }));
      dispatch(setDiscountedTotalPayAmount());
      dispatch(setGrandTotalPayAmountGlobal());
    }
  }, [totalFareGlobal]);

  useEffect(() => {
    if (isTravelAgent && couponsList && couponsList?.length > 0) {
      dispatch(setAppliedCouponsGlobal({ couponItem: couponsList[0] }));
      dispatch(setGrandTotalPayAmountGlobal());
    }
  }, [couponsList]);
  return (
    <>
      {isDesktop === true && (
        <CabBookingDetailDesktopGlobalV2
          carDetailCardData={carDetailCardData}
          isLoadingPage={isLoading}
          extraArray={extraArray}
          sourceTitle={""}
          destinationTitle={""}
          totalFareGlobal={totalFareGlobal}
          tripType={tripType}
          totalKilometers={totalKilometers}
          inclusionsCharges={inclusionsCharges}
          exclusionsCharges={exclusionsCharges}
          waitingCharge={waitingCharge}
          freeWaitingTime={freeWaitingTime}
          waitingInterval={waitingInterval}
          vehicleDetailsGlobal={vehicleDetailsGlobal}
          fareBreakUpDetailsGlobal={fareBreakUpDetailsGlobal}
          couponsList={couponsList}
          isAirportType={isAirportType}
        />
      )}

      {isMobile === true && (
        <CabBookingDetailMobileGlobalV2
          carDetailCardData={carDetailCardData}
          isLoadingPage={isLoading}
          extraArray={extraArray}
          sourceTitle={""}
          destinationTitle={""}
          tripType={tripType}
          totalFareGlobal={totalFareGlobal}
          totalKilometers={totalKilometers}
          inclusionsCharges={inclusionsCharges}
          exclusionsCharges={exclusionsCharges}
          waitingCharge={waitingCharge}
          freeWaitingTime={freeWaitingTime}
          waitingInterval={waitingInterval}
          vehicleDetailsGlobal={vehicleDetailsGlobal}
          fareBreakUpDetailsGlobal={fareBreakUpDetailsGlobal}
          couponsList={couponsList}
          isAirportType={isAirportType}
        />
      )}
    </>
  );
};

export default CabBookingDetailsGlobalV2;
