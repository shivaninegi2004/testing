"use client";
import React, { useCallback, useEffect, useState } from "react";
import SearchQuery from "@/components/SearchQuery/SearchQuery";
import Container from "@/components/Container/Container";
import InventoryOfferSlider from "@/components/pageComponents/selfDrivePage/InventoryOfferSlider/InventoryOfferSlider";
import CarCard from "@/components/pageComponents/selfDrivePage/CarCard/CarCard";
import WhyWtiCabsCards from "@/components/pageComponents/selfDrivePage/WhyWtiCabsCards/WhyWtiCabsCards";
import CancellationStripe from "@/components/pageComponents/selfDrivePage/CancellationStripe/CancellationStripe";
import TripMapInfo from "@/components/pageComponents/selfDrivePage/TripMapInfo/TripMapInfo";
import TrustPilot from "@/components/pageComponents/selfDrivePage/TrustPilot/TrustPilot";
import NeedHelp from "@/components/pageComponents/selfDrivePage/NeedHelp/NeedHelp";
import FinTechLogoImg from "@/assets/image/fintech_logos_img.svg";
import DiscountOfferImg from "@/assets/image/discount_offer_img.png";
import { useDispatch, useSelector } from "react-redux";

import axiosInstance from "@/service/axiosInstance";
import {
  combineDateAndTimeInOne,
  getDateFormatToSend,
  splitAndJoinStr,
} from "@/utils/util";
import useSWR from "swr";
import { Box, Modal, Typography } from "@mui/material";
import {
  addDateRange,
  addDropTime,
  addFromField,
  addIsOnHomePage,
  addPackage,
  addPickUpTime,
  addRecentSearchInAirport,
  addRecentSearchInOutStationOneWay,
  addRecentSearchInOutStationRoundTrip,
  addTofield,
  addTripCode,
  updateIsTripTypeChanged,
} from "@/lib/features/slices/searchInventorySlice";
import InventoryNotFound from "./InventoryNotFound";
import SearchInvertorySkeleton from "./SearchInvertorySkeleton";
import { getGlobalCouponCodes } from "@/lib/api_calls/searchInventory/api_calls_function";
import {
  AddCompleteStepOne,
  AddCompleteStepThree,
  AddCompleteStepTwo,
} from "@/lib/features/slices/stepperSlice";
import { useRouter } from "next/navigation";
import { hideLoader } from "@/lib/features/slices/loaderSlice";
import Head from "next/head";

import ConfettiExplosion from "react-confetti-explosion";
import TripMap from "@/components/pageComponents/selfDrivePage/TripMapInfo/TripMap";
import SearchQueryMobile from "@/mobile/components/SearchQueryMobile/SearchQueryMobile";
import InventoryVehicleSkeleton from "@/mobile/components/InvertoryVehicle/InventoryVehicleSkeleton";
import { addDays, set } from "date-fns";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import SearchFilter from "./SearchFilter";
import { DateTime } from "luxon";
import axios from "axios";
import CarCardGlobal from "./CarCardGlobal";
import {
  setBaseCurrency,
  setMultiplier,
} from "@/lib/features/slices/currencySlice";
import TripMapInfoGlobal from "@/components/pageComponents/selfDrivePage/TripMapInfo/TripMapInfoGlobal";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import InventoryVehicle from "@/mobile/components/InvertoryVehicle/InventoryVehicle";
import InventoryVehicleGlobal from "@/mobile/components/InvertoryVehicle/InventoryVehicleGlobal";
import SearchQueryTitle from "./SearchQueryTitle";
import AdvertisementBanner from "./AdvertisementBanner";
import SearchQueryDeskTopV2 from "@/components/SearchQueryV2/SearchQueryDesktopV2";
import useDispatchBookingDetails from "@/components/SearchQueryV2/hooks/useDispatchBookingDetails";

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

const CabBookingClient = ({ params }) => {
  // DISPATCH ALL BOOKING DETAILS
  useDispatchBookingDetails();

  const [searchInventoryCars, setSearchInventoryCars] = useState([]);
  const [modifySearchQuery, setModifySearchQuery] = useState({});
  const [open, setOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [isInventoryNoFound, setIsInventoryNoFound] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [allGlobalCoupon, setAllGlobalCoupon] = useState([]);
  const [carImage, setCarImage] = useState({});
  const [offerAppliedObject, setOfferAppliedObject] = useState({});
  const [isOfferAppied, setIsOfferAppied] = useState(false);
  const [openOfferModal, setOpenOfferModal] = useState(false);
  const [searchGlobalInventory, setSearchGlobalInventory] = useState([]);
  const [tripTypeDetailsGlobal, setTripTypeDetailsGlobal] = useState({});
  const [filterArr, setFilterArr] = useState(["All"]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [filterCategoryMap, setFilterCategoryMap] = useState({});
  const currencyState = useSelector((store) => store.currencyReducer);
  const { windowDimensions } = useWindowDimession();

  const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer);

  const dispatch = useDispatch();
  const { userType, userObjId } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));

  const offerRequestBody = {
    offerId: searchQuery.offerId,
    start_time: searchQuery.pickupDateAndTime,
    end_time: searchQuery.returnDateAndTime,
    vehicleType: null,
    isOffer: true,
  };

  const {
    isTripTypeChanged,
    dateRange,
    destination,
    packageSelected,
    dropTime: dropTimeRedux,
    pickUpTime: pickUpTimeRedux,
    searchDate,
    source,
    stopsArray,
    tripCode,
  } = cabsSliceReducer;

  useEffect(() => {
    dispatch(hideLoader());
  }, []);

  useEffect(() => {
    const { tripCode, pickUpTime, dropTime } = searchQuery;
    const {
      time: pickUpTimeParams,
      offset: pickUpTimeOffsetParam,
      timeZone: pickUpTimeZoneParam,
    } = pickUpTime || {};

    const {
      time: dropTimeParams,
      offset: dropTimeOffsetParam,
      timeZone: dropTimeTimeZoneParam,
    } = dropTime;

    const sourceObject = {
      primary_text: searchQuery?.source.sourceTitle,
      place_id: searchQuery?.source.sourcePlaceId,
      city: searchQuery.source.sourceCity,
      state: searchQuery.source.sourceState,
      country: searchQuery.source.sourceCountry,
      types: searchQuery.source.sourceType,
      lat: searchQuery.source.sourceLat,
      lng: searchQuery.source.sourceLng,
      terms: searchQuery.source.terms,
    };

    const destinationObject = {
      primary_text: searchQuery?.destination.destinationTitle,
      place_id: searchQuery.destination.destinationPlaceId,
      city: searchQuery.destination.destinationCity,
      state: searchQuery.destination.destinationState,
      country: searchQuery.destination.destinationCountry,
      types: searchQuery.destination.destinationType,
      lat: searchQuery.destination.destinationLat,
      lng: searchQuery?.destination.destinationLng,
      terms: searchQuery.destination.terms,
    };

    dispatch(addFromField(sourceObject));
    dispatch(addTofield(destinationObject));

    let tempTimeZone = splitAndJoinStr(pickUpTime.timeZone, "_", "/");

    let selectedPickUpTime =
      DateTime.fromISO(pickUpTimeParams).setZone(tempTimeZone);

    dispatch(
      addPickUpTime({
        pickUpTime: {
          time: selectedPickUpTime.toISO(),
          offset: pickUpTimeOffsetParam,
          timeZone: tempTimeZone,
        },
      })
    );

    if (tripCode == searchEngineMap.TWO_WAY) {
      let selectedDropTime =
        DateTime.fromISO(dropTimeParams).setZone(tempTimeZone);

      dispatch(
        addDropTime({
          dropTime: {
            time: selectedDropTime.toISO(),
            offset: dropTimeOffsetParam,
            timeZone: tempTimeZone,
          },
        })
      );
    }
  }, []);

  // INVENTORY SEARCH FOR INDIA
  const getInvertorySearchIndia = useCallback(async () => {
    // let url = `/global/app/v1/inventory/search`;

    if (userType == userTypeMap.TRAVEL_AGENT) {
      searchQuery.user_id = userObjId || null;
    }

    const credentials = btoa(`harsh:123`);
    const headers = {
      Authorization: `Basic ${credentials}`,
    };
    let url = searchQuery.isFromOffer
      ? `/global/app/v1/offers/applyOfferToInventory`
      : `/global/app/v1/globalSearch/searchSwitchBasedOnCountry`;

    let body = searchQuery.isFromOffer ? offerRequestBody : searchQuery;
    try {
      const res = await axiosInstance.post(url, body);

      if (
        res.data.result.inventory === undefined ||
        res.data.result.inventory === null
      ) {
        setIsInventoryNoFound(true);
      } else {
        if (res.status) {
          const { car_types } = res?.data?.result?.inventory;
          const { start_time, end_time, previousTripCode, currentTripCode } =
            res?.data?.result.tripType;

          setSearchInventoryCars([...car_types]);
          setModifySearchQuery({ ...res?.data?.result?.tripType });
          setOfferAppliedObject(res?.data?.result.offerObject);
          setIsOfferAppied(res?.data?.result?.offerObject?.applicable);
          setOpenOfferModal(res?.data?.result.offerObject?.applicable);

          const sourceObject = {
            primary_text: searchQuery.isFromOffer
              ? res.data?.result.tripType?.source.city
              : res.data?.result.tripType?.source.address,
            place_id: source.sourcePlaceId,
            city: res.data?.result.tripType.source.city,
            state: source.sourceState,
            country: source.sourceCountry,
            types: source.sourceType,
            lat: res?.data?.result.tripType?.source?.latitude,
            lng: res?.data?.result.tripType?.source.longitude,
            terms: source?.terms,
          };

          const destinationObject = {};

          if (
            res.data?.result.tripType?.destination != null &&
            res.data?.result.tripType?.destination != undefined &&
            Object.keys(res.data?.result.tripType?.destination).length > 0
          ) {
            (destinationObject.primary_text = searchQuery.isFromOffer
              ? res.data?.result.tripType?.destination.city
              : res.data?.result.tripType?.destination.address),
              (destinationObject.place_id = destination.destinationPlaceId);
            destinationObject.city = res.data?.result.tripType.destination.city;
            destinationObject.state = destination.destinationState;
            destinationObject.country = destination.destinationCountry;
            destinationObject.types = destination.destinationType;
            destinationObject.lat =
              res.data?.result.tripType.destination?.latitude;
            destinationObject.lng =
              res.data?.result.tripType.destination?.longitude;
            destinationObject.terms = destination?.terms;
          }

          const updateTripCodeHandler = (tripCodeValue) => {
            dispatch(
              addTripCode({
                tripCode: tripCodeValue,
              })
            );
          };

          // ADD RECENT SEARCHES START =====

          if (
            parseInt(currentTripCode) ===
            parseInt(searchEngineMap.AIRPORT_TRANSFER)
          ) {
            dispatch(addRecentSearchInAirport());
          }
          if (parseInt(currentTripCode) === parseInt(searchEngineMap.ONE_WAY)) {
            dispatch(addRecentSearchInOutStationOneWay());
          }
          if (parseInt(currentTripCode) === parseInt(searchEngineMap.TWO_WAY)) {
            dispatch(addRecentSearchInOutStationRoundTrip());
          }

          // ADD RECENT SEARCHES END =====

          if (
            parseInt(res.data?.result.tripType.previousTripCode) !=
            parseInt(res.data?.result.tripType.currentTripCode)
          ) {
            setOpen(true);
            if (
              res.data?.result.tripType.currentTripCode ==
              searchEngineMap.ONE_WAY
            ) {
              updateTripCodeHandler(searchEngineMap.ONE_WAY);
              setAlertMessage(
                "You are being redirected to the Outstation Cabs page as your travel destination is outside the city."
              );
            }
            if (
              res.data?.result.tripType.currentTripCode ==
              searchEngineMap.TWO_WAY
            ) {
              updateTripCodeHandler(searchEngineMap.TWO_WAY);
              setAlertMessage(
                "You are being redirected to the Outstation Round Trip Cabs page as your travel destination is outside the city."
              );
            }
            if (
              res.data?.result.tripType.currentTripCode ==
              searchEngineMap.AIRPORT_TRANSFER
            ) {
              updateTripCodeHandler(searchEngineMap.AIRPORT_TRANSFER);
              setAlertMessage(
                "You are being redirected to the Airport Cabs page as your travel destination is within the same city."
              );
            }
            if (
              res.data?.result.tripType.currentTripCode ==
              searchEngineMap.HOURLY_RENTAl
            ) {
              updateTripCodeHandler(searchEngineMap.HOURLY_RENTAl);
              setAlertMessage(
                "We’re sorry! Outstation trips are not available within city limits. Redirecting you to explore Hourly Rental Cabs for in-city travel options."
              );
            }
          }

          if (
            parseInt(res.data?.result.tripType.previousTripCode) ==
            searchEngineMap.TWO_WAY
          ) {
            let endDateTimeTemp = end_time;
            let startDateTimeTemp = start_time;

            let reduxEndDateTimeLuxon = DateTime.fromISO(
              dropTimeRedux?.time
            ).setZone(dropTimeRedux.timeZone);

            let apiEndDateTimeLuxon = DateTime.fromISO(endDateTimeTemp).setZone(
              dropTimeRedux?.timeZone
            );
            let apiStartDateTimeLuxon = DateTime.fromISO(
              startDateTimeTemp
            ).setZone(dropTimeRedux?.timeZone);

            if (
              apiEndDateTimeLuxon.toSeconds() >=
              reduxEndDateTimeLuxon.toSeconds()
            ) {
              dispatch(
                addDateRange({
                  startDate: apiStartDateTimeLuxon.toJSDate(),
                  endDate: apiEndDateTimeLuxon.toJSDate(),
                })
              );

              dispatch(
                addDropTime({
                  dropTime: {
                    ...dropTimeRedux,
                    time: apiEndDateTimeLuxon.toISO(),
                  },
                })
              );
            }
          }
        }
      }
      setIsPageLoading(false);
    } catch (error) {
      setIsPageLoading(false);
      console.log(error, "90");
    }
  }, []);

  // INVERSE SEARCH FOR GLOBAL
  const getInvertorySearchGlobal = async () => {
    let url = searchQuery.isFromOffer
      ? `/global/app/v1/offers/applyOfferToInventory`
      : `/global/app/v1/globalSearch/searchSwitchBasedOnCountry`;

    let body = searchQuery.isFromOffer ? offerRequestBody : searchQuery;

    const updateTripCodeHandler = (tripCodeValue) => {
      dispatch(
        addTripCode({
          tripCode: tripCodeValue,
        })
      );
    };

    try {
      const res = await axiosInstance.post(url, body);

      if (res.status == 200) {
        let { result, tripTypeDetails } = res.data;
        let uniqueVehicleType = new Set();

        result?.forEach((item, index) => {
          let filterCategory = item[2].filterCategory;
          uniqueVehicleType.add(filterCategory);
        });

        const filterVehicleMap = {};

        result.forEach((item) => {
          let key = item[2].filterCategory;
          if (filterVehicleMap.hasOwnProperty(key)) {
            filterVehicleMap[key] += 1;
          } else {
            filterVehicleMap[key] = 1;
          }
        });

        setFilterCategoryMap(filterVehicleMap);

        if (result.length == 0) {
          return;
        }

        const {
          currentTripCode,
          previousTripCode,
          pickupDateTime,
          dropDateTime,
        } = result[0][0];

        setModifySearchQuery(result[0][0]);

        if (previousTripCode != currentTripCode) {
          setOpen(true);
          if (currentTripCode == searchEngineMap.ONE_WAY) {
            setAlertMessage(
              "You are being redirected to the Outstation Cabs page as your travel destination is outside the city."
            );
          }
          if (currentTripCode == searchEngineMap.ONE_WAY) {
            updateTripCodeHandler(currentTripCode);
            setAlertMessage(
              "You are being redirected to the Outstation Cabs page as your travel destination is outside the city."
            );
          }

          if (currentTripCode == searchEngineMap.TWO_WAY) {
            updateTripCodeHandler(currentTripCode);
            setAlertMessage(
              "You are being redirected to the Outstation Round Trip Cabs page as your travel destination is outside the city."
            );
          }
          if (currentTripCode == searchEngineMap.AIRPORT_TRANSFER) {
            updateTripCodeHandler(currentTripCode);
            setAlertMessage(
              "You are being redirected to the Airport Cabs page as your travel destination is within the same city."
            );
          }
        }

        if (parseInt(previousTripCode) == searchEngineMap.TWO_WAY) {
          let endDateTimeTemp = dropDateTime;
          let startDateTimeTemp = pickupDateTime;

          let reduxEndDateTimeLuxon = DateTime.fromISO(
            dropTimeRedux.time
          ).setZone(dropTimeRedux.timeZone);

          let apiEndDateTimeLuxon = DateTime.fromISO(endDateTimeTemp).setZone(
            dropTimeRedux.timeZone
          );
          let apiStartDateTimeLuxon = DateTime.fromISO(
            startDateTimeTemp
          ).setZone(dropTimeRedux.timeZone);

          if (
            apiEndDateTimeLuxon.toSeconds() > reduxEndDateTimeLuxon.toSeconds()
          ) {
            dispatch(
              addDateRange({
                startDate: apiStartDateTimeLuxon.toJSDate(),
                endDate: apiEndDateTimeLuxon.toJSDate(),
              })
            );

            dispatch(
              addDropTime({
                dropTime: {
                  ...dropTimeRedux,
                  time: apiEndDateTimeLuxon.toISO(),
                },
              })
            );
          }
        }

        setFilterArr([...filterArr, ...Array.from(uniqueVehicleType)]);
        setTripTypeDetailsGlobal(tripTypeDetails);
        setSearchGlobalInventory([...result]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsPageLoading(false);
    }
  };

  const fetchCurrencyMultiplier = async (baseCurrency, selectedCurrency) => {
    try {
      if (baseCurrency === selectedCurrency) {
        return 1; // No conversion needed if currencies are the same
      }
      let url = `/global/app/v1/currency/currencyConversion/${selectedCurrency}?baseCurrency=${baseCurrency}`;
      const response = await axiosInstance.get(url);
      const { currencyConverted, data, message } = response.data;

      if (!currencyConverted || message !== "success") {
        throw new Error("Currency conversion failed");
      }

      return data; // The multiplier (e.g., 87.18 for USD to INR)
    } catch (error) {
      console.error("Error fetching currency multiplier:", error.message);
      return 1; // Fallback value
    }
  };

  useEffect(() => {
    dispatch(AddCompleteStepOne({ value: true }));
    dispatch(AddCompleteStepTwo({ value: true }));
    dispatch(AddCompleteStepThree({ value: false }));
    setIsPageLoading(true);

    const fetchData = async () => {
      try {
        let newMultiplier;
        if (searchQuery.isGlobal) {
          dispatch(setBaseCurrency("USD"));
          newMultiplier = await fetchCurrencyMultiplier(
            "USD",
            currencyState.selectedCurrency
          );
          dispatch(setMultiplier(newMultiplier));

          // Assuming this is async
        } else {
          dispatch(setBaseCurrency("INR"));
          newMultiplier = await fetchCurrencyMultiplier(
            "INR",
            currencyState.selectedCurrency
          );
          dispatch(setMultiplier(newMultiplier));
          // Assuming this is async
        }
      } catch (error) {
        console.error("Error in useEffect:", error);
      } finally {
        // setIsPageLoading(false); // Reset loading state
      }
    };

    fetchData();

    setTimeout(() => {
      if (searchQuery.isGlobal) {
        getInvertorySearchGlobal();
      } else {
        getInvertorySearchIndia();
      }
    }, 0);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const body = {
          useID: "",
        };
        const response = await getGlobalCouponCodes("_", body);
        // console.log(response);
        if (response.couponCodesFetched) {
          setAllGlobalCoupon([...response.data]);
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/inventory/getAllRouteCarImages`)
      .then((response) => {
        setCarImage(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <React.Fragment>
      {windowDimensions.width > 1200 ? (
        <>
          <div className="w-full mx-auto py-16 bg-[#EDEDF3]">
            <SearchQuery query={modifySearchQuery}/>
            {/* <SearchQueryDeskTopV2 /> */}
            <div className="flex justify-center items-center w-full relative z-[50] ">
              {isOfferAppied && <ConfettiExplosion particleSize={6} />}
            </div>

            {isPageLoading ? (
              <>
                {[1, 2, 3, 4].map((item, index) => {
                  return <SearchInvertorySkeleton key={index} />;
                })}
              </>
            ) : (
              <>
                {searchQuery.isGlobal == false && isInventoryNoFound ? (
                  <div className="flex flex-col gap-6 py-4 px-6 w-f">
                    <InventoryNotFound />
                  </div>
                ) : searchQuery.isGlobal == true &&
                  searchGlobalInventory.length == 0 ? (
                  <div className="flex flex-col gap-6 py-4 px-6 w-f">
                    <InventoryNotFound />
                  </div>
                ) : (
                  <>
                    <Container>
                      <div className="flex gap-8 w-full pb-10 pt-6">
                        <div className="flex flex-col gap-10 w-[70%]">
                          {/* {allGlobalCoupon.length > 0 && (
                            <div className="flex flex-col gap-3">
                              <h3 className="text-[#000088] text-[24px] leading-[24px] font-semibold mb-3">
                                Coupons for you
                              </h3>
                              <InventoryOfferSlider coupons={allGlobalCoupon} />
                            </div>
                          )} */}

                          <React.Fragment>
                            {searchQuery.isGlobal && (
                              <SearchFilter
                                filter={filterArr}
                                selectedFilter={selectedFilter}
                                setSelectedFilter={setSelectedFilter}
                                filterCategoryMap={filterCategoryMap}
                                totalVehicle={searchGlobalInventory.length}
                              />
                            )}
                          </React.Fragment>

                          <div className="flex flex-col">
                            <SearchQueryTitle
                              userType={userType}
                              tripCode={tripCode}
                              source={searchQuery?.source}
                              destination={searchQuery?.destination}
                            />
                            {searchQuery.isGlobal
                              ? searchGlobalInventory
                                  .filter(
                                    (item) =>
                                      selectedFilter === "All" ||
                                      item[2].filterCategory.toLowerCase() ===
                                        selectedFilter.toLowerCase()
                                  )
                                  .map((item, index) => {
                                    return (
                                      <>
                                        <CarCardGlobal
                                          item={item}
                                          tripTypeDetailsGlobal={
                                            tripTypeDetailsGlobal
                                          }
                                          key={index}
                                        />
                                      </>
                                    );
                                  })
                              : null}

                            {searchInventoryCars.map((item, index) => {
                              return (
                                <CarCard
                                  searchQueryData={modifySearchQuery}
                                  carDetail={item}
                                  carImage={carImage}
                                  trip_type_details={""}
                                  offerAppliedObject={offerAppliedObject}
                                  key={index}
                                />
                              );
                            })}
                          </div>

                          <div className="flex flex-col">
                            <CancellationStripe />
                          </div>
                          <div className="flex flex-col bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-[12px] p-5">
                            <WhyWtiCabsCards tripCode={tripCode} />
                          </div>
                          <div className="w-full">
                            <img
                              src={FinTechLogoImg.src}
                              className="w-[60%] mx-auto"
                              alt=""
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-8 w-[30%]">
                          {searchQuery.isGlobal ? (
                            <>
                              <TripMapInfoGlobal
                                source={source}
                                tripCode={tripCode}
                                destination={destination}
                                modifySearchQuery={modifySearchQuery}
                                isOfferAppied={isOfferAppied}
                              />
                            </>
                          ) : (
                            <>
                              <TripMapInfo
                                source={source}
                                tripCode={tripCode}
                                destination={destination}
                                modifySearchQuery={modifySearchQuery}
                                isOfferAppied={isOfferAppied}
                              />
                            </>
                          )}
                          <TrustPilot />

                          <AdvertisementBanner
                            isGlobal={searchQuery.isGlobal}
                          />

                          <NeedHelp />
                        </div>
                      </div>
                    </Container>
                    {/* <Modal
                      open={open}
                      onClose={handleClose}
                      aria-labelledby="modal-modal-title"
                      aria-describedby="modal-modal-description"
                    >
                      <Box sx={style}>
                        <div className="flex items-center justify-center flex-col gap-5">
                          <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
                            {alertMessage}
                          </span>
                          <button
                            className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
                            onClick={() => setOpen(false)}
                          >
                            Okay
                          </button>
                        </div>
                      </Box>
                    </Modal>

                    {isOfferAppied && (
                      <Modal
                        open={openOfferModal}
                        onClose={() => setIsOfferAppied(false)}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                      >
                        <Box sx={style}>
                          <div className="flex items-center justify-center flex-col gap-5">
                            <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
                              <h2 className="text-[20px] text-[#626262] mb-2 font-extrabold">
                                {offerAppliedObject.offerDetails.offerCode}
                              </h2>
                              <span>Offer applied successfully!</span>
                            </span>
                            <button
                              className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
                              onClick={() => setOpenOfferModal(false)}
                            >
                              Okay
                            </button>
                          </div>
                        </Box>
                      </Modal>
                    )} */}
                  </>
                )}
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <>
            <SearchQueryMobile query={modifySearchQuery} />
            <div className="flex flex-col gap-3 w-full px-3 bg-[#EDEDF3] py-4">
              {/* <div className="flex flex-col gap-8 mb-4 bg-white p-2 rounded-[20px] w-[100%]">
                  {!isOfferAppied && Number(tripCode) !== 3 && (
                    <div className="rounded-[16px] overflow-hidden relative z-10">
                      <TripMap source={source} destination={destination} />
                    </div>
                  )}
                </div> */}

              <div className="flex flex-col gap-4">
                <>
                  {isPageLoading ? (
                    <>
                      {[1, 2, 3, 4, 5].map((item, index) => {
                        return <InventoryVehicleSkeleton key={index} />;
                      })}
                    </>
                  ) : (
                    <>
                      {searchQuery.isGlobal == false && isInventoryNoFound ? (
                        <>
                          <InventoryNotFound />
                        </>
                      ) : searchQuery.isGlobal == true &&
                        searchGlobalInventory.length == 0 ? (
                        <>
                          <InventoryNotFound />
                        </>
                      ) : (
                        <>
                          {searchQuery.isGlobal ? (
                            <>
                              {searchGlobalInventory
                                .filter(
                                  (item) =>
                                    selectedFilter === "All" ||
                                    item[1].vehicleCategory.toLowerCase() ===
                                      selectedFilter.toLowerCase()
                                )
                                .map((item, index) => {
                                  return (
                                    <InventoryVehicleGlobal
                                      item={item}
                                      tripTypeDetailsGlobal={
                                        tripTypeDetailsGlobal
                                      }
                                      key={index}
                                    />
                                  );
                                })}

                              {/* <p>Global</p> */}
                            </>
                          ) : (
                            <>
                              {searchInventoryCars.map((item, index) => {
                                return (
                                  <InventoryVehicle
                                    key={index}
                                    searchQueryData={modifySearchQuery}
                                    carDetail={item}
                                    carImage={carImage}
                                    offerAppliedObject={offerAppliedObject}
                                  />
                                );
                              })}
                            </>
                          )}
                        </>
                      )}
                    </>
                  )}
                </>
              </div>
              <CancellationStripe />
              <TrustPilot />
            </div>
          </>
        </>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flex items-center justify-center flex-col gap-5">
            <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
              {alertMessage}
            </span>
            <button
              className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
              onClick={() => setOpen(false)}
            >
              Okay
            </button>
          </div>
        </Box>
      </Modal>

      {isOfferAppied && (
        <Modal
          open={openOfferModal}
          onClose={() => setIsOfferAppied(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <div className="flex items-center justify-center flex-col gap-5">
              <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
                <h2 className="text-[20px] text-[#626262] mb-2 font-extrabold">
                  {offerAppliedObject.offerDetails.offerCode}
                </h2>
                <span>Offer applied successfully!</span>
              </span>
              <button
                className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
                onClick={() => setOpenOfferModal(false)}
              >
                Okay
              </button>
            </div>
          </Box>
        </Modal>
      )}
    </React.Fragment>
  );
};

export default CabBookingClient;
