"use client";
import Container from "@/components/Container/Container";
import React, { use, useEffect, useState } from "react";
import EastIcon from "@mui/icons-material/East";
import WhatIncludes from "@/components/WhatIncludes/WhatIncludes";
import DriverCabsDetails from "../../../components/DriverCabDetails/DriverCabsDetails";
import ChooseExtra from "@/components/ChooseExtra/ChooseExtra";
import SignUpOrLoginStripe from "../../../components/SignUpOrLoginStripe/SignUpOrLoginStripe";
import VehicleCard from "../../../components/VehicleCard/VehicleCard";
import TripDetailForm from "../../../components/TripDetailForm/TripDetailForm";
import BrandPromotionalCard from "../../../components/BrandPromotionCard/BrandPromotionalCard";
import PaymentCardTripReview from "@/components/PaymentCardTripReview/PaymentCardTripReview";
import CountDownBar from "@/components/CountDownBar/CountDownBar";
import StepperBar from "@/components/StepperBar/StepperBar";
import SearchQuery from "@/components/SearchQuery/SearchQuery";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import useSWR from "swr";
import { getGlobalCouponCodes } from "@/lib/api_calls/searchInventory/api_calls_function";
import {
  addBaseFare,
  addDestination,
  addDistance,
  addEndTime,
  addExtraSelected,
  addOneDistance,
  addSource,
  addStartTime,
  addTripTypeDetail,
  addVehicleDetail,
} from "@/lib/features/slices/reservationSlice";
import {
  AddCompleteStepOne,
  AddCompleteStepThree,
  AddCompleteStepTwo,
} from "@/lib/features/slices/stepperSlice";
import { hideLoader } from "@/lib/features/slices/loaderSlice";
import PaymentCardTripReviewMobile from "@/mobile/components/PaymentCardTripReviewMobile/PaymentCardTripReviewMobile";
import ChooseExtraMobile from "@/mobile/components/ChooseExtraMobile/ChooseExtraMobile";
import CouponCodes from "@/components/CouponCodes/CouponCodes";
import CouponCodesMobile from "@/mobile/components/CouponCodesMobile/CouponCodesMobile";
import Script from "next/script";

import VehicleCardGlobal from "./VehicleCardGlobal";
import WhatIncludesGlobal from "./WhatIncludesGlobal";
import PaymentCardTripReviewGlobal from "@/components/PaymentCardTripReview/PaymentCardTripReviewGlobal";
import axios from "axios";
import { addGlobalReservationData } from "@/lib/features/slices/globalFinalPageSliceForReservation";
import { userTypeMap } from "@/utils/searchEngineMap";
import PageSkeleton from "../pageSkeleton";
import PaymentCardTripReviewMobileGlobal from "@/mobile/components/PaymentCardTripReviewMobile/PaymentCardTripReviewMobileGlobal";
import PageSkletionMobile from "../pageSkletionMobile";
import {
  addFareBreakUpDetailsGlobal,
  addTotalFareGlobal,
  addVehicleDetailsGlobal,
} from "@/lib/features/slices/reservationSliceGlobal";
import CouponCodesGlobalMobile from "@/mobile/components/CouponCodesMobile/CouponCodesGlobalMobile";

const TripReview = ({ params }) => {
  const [modifySearchQuery, setModifySearchQuery] = useState({});
  const [vehicleDetail, setVehicleDetail] = useState(null);
  const [tripType, setTripType] = useState(null);
  const [offerAppliedObject, setOfferAppliedObject] = useState({});
  const [allGlobalCoupon, setAllGlobalCoupon] = useState([]);
  const [baseCurrency, setbaseCurrency] = useState("INR");
  const [totalFare, setTotalFare] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [inventory, setInventory] = useState(null);

  const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer);
  const { userExist, userDetails } = useSelector(
    (store) => store.userFormReducer
  );

  const { userType, userObjId } = userDetails || {};

  useEffect(() => {
    dispatch(addExtraSelected([]));
  }, []);

  const [isClient, setIsClient] = useState(false);
  const [fareBreakUpDetails, setfareBreakUpDetails] = useState(null);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  const {
    dateRange,
    destination,
    dropTime,
    packageSelected,
    pickUpTime,
    searchDate,
    source,
    stopsArray,
    tripCode,
  } = cabsSliceReducer;

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));

  const dispatch = useDispatch();

  useEffect(() => {
    const searchQueryData = {
      dateRange,
      destination,
      dropTime,
      packageSelected,
      pickUpTime,
      searchDate,
      source,
      stopsArray,
      tripCode,
    };
    setModifySearchQuery(searchQueryData);
    dispatch(hideLoader());
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    setIsClient(true);
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  const getInvertorySearchIndia = async () => {
    if (userType == userTypeMap.TRAVEL_AGENT) {
      selectedQuery.user_id = userObjId || null;
    }

    let url = `/global/app/v1/globalSearch/getFinalGlobalVehicleData`;
    try {
      const res = await axiosInstance.post(url, selectedQuery);
      const { inventory, tripType } = res.data.result;
      if (res.status == 200) {
        setInventory(inventory);
        setVehicleDetail({ ...inventory.car_types });
        setTripType({ ...tripType });
        setOfferAppliedObject(res?.data.result.offerObject);
        setIsPageLoading(false);
      }
    } catch (error) {
      console.log(error, "90");
      setIsPageLoading(false);
    }
  };

  const getInventorySearchGlobal = async () => {
    let url = `/global/app/v1/globalSearch/getFinalGlobalVehicleData`;
    try {
      const res = await axiosInstance.post(url, selectedQuery);

      if (res.status == 200) {
        const {
          fareBreakUpDetails,
          vehicleDetails,
          totalFare: totalFareBked,
        } = res.data.result;

        dispatch(addGlobalReservationData(res.data.result));
        setTotalFare(totalFareBked);
        setVehicleDetail(vehicleDetails);
        setfareBreakUpDetails(fareBreakUpDetails);
        setbaseCurrency(res?.data.result.baseCurrency);
        setIsPageLoading(false);

        // DISPATCH IN GLOBAL RESERVATION

        dispatch(addTotalFareGlobal({ total_fare_global: totalFareBked }));
        dispatch(
          addVehicleDetailsGlobal({ vehicleDetailsGlobal: vehicleDetails })
        );

        dispatch(
          addFareBreakUpDetailsGlobal({
            fareBreakUpDetailsGlobal: fareBreakUpDetails,
          })
        );
      }
    } catch (error) {
      console.log(error, "90");
      setIsPageLoading(false);
    }

    // const { fareBreakUpDetails, vehicleDetails } = res;
    // setVehicleDetail(vehicleDetails);
    // setfareBreakUpDetails(fareBreakUpDetails);
    // setbaseCurrency(res?.baseCurrency);
  };

  useEffect(() => {
    dispatch(AddCompleteStepOne({ value: true }));
    dispatch(AddCompleteStepTwo({ value: true }));
    dispatch(AddCompleteStepThree({ value: true }));
    if (selectedQuery.isGlobal) {
      getInventorySearchGlobal();
    } else {
      getInvertorySearchIndia();
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const body = {
          userID: userDetails.userId,
          role: userDetails.userType,
        };
        const response = await getGlobalCouponCodes("_", body);
        if (response.couponCodesFetched) {
          setAllGlobalCoupon([...response.data]);
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  useEffect(() => {
    if (vehicleDetail != null && tripType != null) {
      const {
        sku_id,
        type,
        subcategory,
        combustion_type,
        carrier,
        model,
        make_year_type,
        make_year,
        fare_details,
      } = vehicleDetail;

      const {
        trip_type,
        trip_type_details,
        one_way_distance,
        start_time,
        end_time,
      } = tripType;

      const selectedVehicleDetail = {
        sku_id: sku_id,
        type: type,
        subcategory: subcategory,
        combustion_type: combustion_type,
        model: model,
        carrier: carrier,
        make_year_type: make_year_type,
        make_year: make_year,
      };
      dispatch(addVehicleDetail(selectedVehicleDetail));
      dispatch(
        addTripTypeDetail({
          trip_type: trip_type,
          basic_trip_type: trip_type_details.basic_trip_type,
          airport_type: trip_type_details.airport_type,
        })
      );
      dispatch(addOneDistance(one_way_distance));
      dispatch(addBaseFare(fare_details.base_fare));
    }

    dispatch(addSource(source));
    dispatch(addDestination(destination));
  }, [vehicleDetail, fareBreakUpDetails]);

  const { trip_type_details } = tripType || {};

  console.log(tripType, "tripType283");

  return (
    <React.Fragment>
      {
        <div>
          <Script
            id="razorpay-checkout-js"
            src="https://checkout.razorpay.com/v1/checkout.js"
          />
          {windowDimensions.width > 1200 ? (
            <>
              {" "}
              <div className="py-16 bg-[#EDEDF3]">
                <div className="bg-white w-full h-[5rem]  flex px-[4.6rem]">
                  <StepperBar />
                </div>

                {isPageLoading ? (
                  <>
                    <PageSkeleton />
                  </>
                ) : (
                  <React.Fragment>
                    <div className=" py-8"></div>
                    <section>
                      <Container>
                        <div className="grid grid-cols-[8fr_4fr] py-8 gap-8">
                          <div
                            id="leftSectionWithExtras"
                            className="flex flex-col "
                          >
                            <div className="relative">
                              <CountDownBar />
                              <div className="z-20 relative">
                                {selectedQuery.isGlobal ? (
                                  <VehicleCardGlobal
                                    vehicleDetail={vehicleDetail}
                                  />
                                ) : (
                                  <VehicleCard vehicleDetail={vehicleDetail} />
                                )}
                              </div>
                            </div>
                            {!selectedQuery.isGlobal ? (
                              <WhatIncludes
                                inclusionOrExclusion={
                                  vehicleDetail?.fare_details
                                }
                                inventory={inventory}
                              />
                            ) : (
                              <WhatIncludesGlobal
                                fareBreakUpDetails={fareBreakUpDetails}
                                baseCurrency={baseCurrency}
                              />
                            )}

                            {/* <DriverCabsDetails /> */}

                            {selectedQuery.isGlobal ? (
                              <ChooseExtra
                                extra={vehicleDetail?.extraArray}
                                isGlobal={true}
                              />
                            ) : (
                              <ChooseExtra
                                extra={vehicleDetail?.extrasIdArray}
                                isGlobal={false}
                              />
                            )}
                            <TripDetailForm
                              source={source}
                              destination={destination}
                              trip_type_details={trip_type_details}
                            />
                            <SignUpOrLoginStripe />
                          </div>
                          <>
                            {selectedQuery.isGlobal ? (
                              <PaymentCardTripReviewGlobal
                                coupons={allGlobalCoupon}
                                currency={baseCurrency}
                                totalFare={totalFare}
                                vehicleDetail={vehicleDetail}
                              />
                            ) : (
                              <PaymentCardTripReview
                                coupons={allGlobalCoupon}
                                vehicleDetail={vehicleDetail}
                                tripType={tripType}
                                offerAppliedObject={offerAppliedObject}
                              />
                            )}
                          </>
                        </div>
                        <div className="w-[100%] pb-10">
                          <BrandPromotionalCard />
                        </div>
                      </Container>
                    </section>
                  </React.Fragment>
                )}
              </div>
            </>
          ) : (
            <>
              {isPageLoading ? (
                <>
                  <PageSkletionMobile />
                </>
              ) : (
                <React.Fragment>
                  <div className="pb-16 bg-[#EDEDF3] w-full flex flex-col justify-center items-end">
                    <div className="bg-white w-full h-[5rem]  flex px-[1rem]">
                      {/* <StepperBar /> */}
                    </div>
                    <section className="w-full">
                      <div className="relative">
                        <CountDownBar />
                        <div className="z-20 relative">
                          {selectedQuery.isGlobal ? (
                            <>
                              <VehicleCardGlobal
                                vehicleDetail={vehicleDetail}
                              />
                            </>
                          ) : (
                            <VehicleCard vehicleDetail={vehicleDetail} />
                          )}
                        </div>
                      </div>

                      {!selectedQuery.isGlobal ? (
                        <WhatIncludes
                          inclusionOrExclusion={vehicleDetail?.fare_details}
                          inventory={inventory}
                        />
                      ) : (
                        <WhatIncludesGlobal
                          fareBreakUpDetails={fareBreakUpDetails}
                          baseCurrency={baseCurrency}
                        />
                      )}

                      <ChooseExtraMobile extra={vehicleDetail?.extraArray} />

                      {selectedQuery.isGlobal ? (
                        <CouponCodesGlobalMobile
                          vehicleType={vehicleDetail?.type}
                          couponCode={allGlobalCoupon}
                          offerAppliedObject={offerAppliedObject}
                          fare_details={vehicleDetail?.fare_details}
                        />
                      ) : (
                        <CouponCodesMobile
                          vehicleType={vehicleDetail?.type}
                          couponCode={allGlobalCoupon}
                          offerAppliedObject={offerAppliedObject}
                          fare_details={vehicleDetail?.fare_details}
                        />
                      )}

                      <TripDetailForm
                        source={source}
                        destination={destination}
                        trip_type_details={trip_type_details}
                      />
                      <div className="relative bg-white">
                        <div className="fixed bottom-0  bg-white  z-50 left-0 w-full shadow-[0px_-7px_12px_0px_#0000001F]">
                          {selectedQuery.isGlobal ? (
                            <>
                              <PaymentCardTripReviewMobileGlobal
                                coupons={allGlobalCoupon}
                                currency={baseCurrency}
                                totalFare={totalFare}
                                vehicleDetail={vehicleDetail}
                              />
                            </>
                          ) : (
                            <PaymentCardTripReviewMobile
                              coupons={allGlobalCoupon}
                              vehicleDetail={vehicleDetail}
                              tripType={tripType}
                              offerAppliedObject={offerAppliedObject}
                            />
                          )}
                        </div>
                      </div>
                    </section>
                  </div>
                </React.Fragment>
              )}
            </>
          )}
        </div>
      }
    </React.Fragment>
  );
};

export default TripReview;
