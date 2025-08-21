import React, { useEffect } from "react";
import CabBookingDetailDesktopIndiaV2 from "./CabBookingDetailDesktopIndiaV2";
import useGetSingleInventoryDetailIndia from "../hooks/useGetSingleInventoryDetailIndia";
import { getExtraInclusionAndExclusionsCharges } from "../helperFunction";
import { useDispatch, useSelector } from "react-redux";
import {
  setAppliedCoupons,
  setBaseFareIndia,
  setDriverCharge,
  setGrandTotalPayAmount,
  setInclusionsInCarInventoryIndia,
  setTaxIndia,
  setTotalChargeWithoutCharge,
} from "@/lib/features/slices/reservationIndiaSliceV2";
import Script from "next/script";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import CabBookingDetailMobileIndiaV2 from "./CabBookingDetailMobileIndiaV2";
import useGetCoupons from "../hooks/useGetCoupons";
import { userTypeMap } from "@/utils/searchEngineMap";

const CabBookingDetailsIndiaV2 = () => {
  const { isMobile, isDesktop } = useWindowDimession();

  const { couponsList } = useGetCoupons({});
  const { isLoading, inventory, tripType } = useGetSingleInventoryDetailIndia();

  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  console.log(tripType, "tripType=====");

  const { car_types } = inventory || {};

  const {
    fare_details,
    type,
    amenities,
    carTagLine,
    seats,
    base_km,
    luggageCapacity,
    rating,
    extrasIdArray: extraArray,
    carImageUrl,
  } = car_types || {};

  const { vehicle_icons: iconsList, vehicle: amenitieTextList } =
    amenities?.features || {};

  const { totalKilometers, source, destination, trip_type_details } =
    tripType || {};

  const { airport_type } = trip_type_details || {};

  const isAirportType = airport_type === "PICKUP" || airport_type === "DROP";



  const {
    per_km_extra_charge,
    extra_charges,
    base_fare,
    total_driver_charges,
  } = fare_details || {};

  const inclusionsCharges = getExtraInclusionAndExclusionsCharges({
    extraCharges: extra_charges,
  }).includedCharges;

  const exclusionsCharges = getExtraInclusionAndExclusionsCharges({
    extraCharges: extra_charges,
  }).excludedCharges;



  const carDetailCardData = {
    carImageData: {
      imgUrl: carImageUrl, // REQUIRED FROM BACKEND carImageUrl
      type: type,
    },
    carDetailData: {
      amenitieTextList: amenitieTextList,
      iconsList: iconsList,
      title: carTagLine,
      seats: seats,
      baseKm: base_km,
      luggageCapacity: luggageCapacity,
      ratePoints: rating?.ratePoints,
    },
  };

  const inventoryExtraCharges = {
    inclusionsCharges: inclusionsCharges,
    exclusionsCharges: exclusionsCharges,
  };

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setBaseFareIndia({ basefare: base_fare }));
    dispatch(setTaxIndia());
    dispatch(
      setInclusionsInCarInventoryIndia({ inclusionsCharges: inclusionsCharges })
    );

    dispatch(setDriverCharge({ driverCharge: total_driver_charges }));
    dispatch(setTotalChargeWithoutCharge());
    dispatch(setGrandTotalPayAmount());
  }, [dispatch, base_fare, inclusionsCharges, total_driver_charges]);

  useEffect(() => {
    if (isTravelAgent && couponsList && couponsList.length > 0) {
      // console.log(couponsList[0]  ,"couponsList[0]")

      dispatch(setAppliedCoupons({ couponItem: couponsList[0] }));
      dispatch(setGrandTotalPayAmount());
    }
  }, [couponsList]);



  return (
    <>
      <Script
        id="razorpay-checkout-js"
        src="https://checkout.razorpay.com/v1/checkout.js"
      />

      <div className="">
        {/* DESKTOP VIEW */}
        {isDesktop === true && (
          <CabBookingDetailDesktopIndiaV2
            carDetailCardData={carDetailCardData}
            totalKilometers={totalKilometers}
            fareDetails={fare_details}
            inclusionsCharges={inventoryExtraCharges.inclusionsCharges}
            exclusionsCharges={inventoryExtraCharges.exclusionsCharges}
            per_km_extra_charge={per_km_extra_charge}
            extraArray={extraArray}
            sourceTitle={source?.address || ""}
            destinationTitle={destination?.address || ""}
            inventory={inventory}
            tripType={tripType}
            isLoadingPage={isLoading}
            couponsList={couponsList}
            isAirportType={isAirportType}
          />
        )}

        {/* MOBILE VIEW */}
        {isMobile === true && (
          <CabBookingDetailMobileIndiaV2
            carDetailCardData={carDetailCardData}
            totalKilometers={totalKilometers}
            fareDetails={fare_details}
            inclusionsCharges={inventoryExtraCharges.inclusionsCharges}
            exclusionsCharges={inventoryExtraCharges.exclusionsCharges}
            per_km_extra_charge={per_km_extra_charge}
            extraArray={extraArray}
            sourceTitle={source?.address || ""}
            destinationTitle={destination?.address || ""}
            inventory={inventory}
            tripType={tripType}
            isLoadingPage={isLoading}
            couponsList={couponsList}
            isAirportType={isAirportType}
          />
        )}
      </div>
    </>
  );
};

export default CabBookingDetailsIndiaV2;
