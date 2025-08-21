import CabBookingClient from "@/app/cab-booking/[searchQuery]/CabBookingClient";
import CabBookingClientV2 from "./index";
export const metadata = {
  title: "Cab Booking",
};
const SelfDrive = ({ params }) => {
  return (
    <>
      {/* <CabBookingClient params={params} /> */}
      <CabBookingClientV2 />
    </>
  );
};
export default SelfDrive;

// "use client";
// import React, { useCallback, useEffect, useState } from "react";
// import SearchQuery from "@/components/SearchQuery/SearchQuery";
// import Container from "@/components/Container/Container";
// import InventoryOfferSlider from "@/components/pageComponents/selfDrivePage/InventoryOfferSlider/InventoryOfferSlider";
// import CarCard from "@/components/pageComponents/selfDrivePage/CarCard/CarCard";
// import WhyWtiCabsCards from "@/components/pageComponents/selfDrivePage/WhyWtiCabsCards/WhyWtiCabsCards";
// import CancellationStripe from "@/components/pageComponents/selfDrivePage/CancellationStripe/CancellationStripe";
// import TripMapInfo from "@/components/pageComponents/selfDrivePage/TripMapInfo/TripMapInfo";
// import TrustPilot from "@/components/pageComponents/selfDrivePage/TrustPilot/TrustPilot";
// import NeedHelp from "@/components/pageComponents/selfDrivePage/NeedHelp/NeedHelp";
// import FinTechLogoImg from "../../../assets/image/fintech_logos_img.svg";
// import DiscountOfferImg from "../../../assets/image/discount_offer_img.png";
// import { useDispatch, useSelector } from "react-redux";
// // import useFetch from "@/utils/helper/customHooks";
// // import { baseUrl } from "@/baseUrl";
// // import axios from "axios";
// import axiosInstance from "@/lib/axiosInstance";
// import { combineDateAndTimeInOne, getDateFormatToSend } from "@/utils/util";
// import useSWR from "swr";
// import { Box, Modal, Typography } from "@mui/material";
// import {
//   addDateRange,
//   addDropTime,
//   addFromField,
//   addIsOnHomePage,
//   addPackage,
//   addPickUpTime,
//   addRecentSearchInAirport,
//   addRecentSearchInOutStationOneWay,
//   addRecentSearchInOutStationRoundTrip,
//   addTofield,
//   addTripCode,
//   updateIsTripTypeChanged,
// } from "@/lib/features/slices/searchInventorySlice";
// import InventoryNotFound from "./InventoryNotFound";
// import SearchInvertorySkeleton from "./SearchInvertorySkeleton";
// import { getGlobalCouponCodes } from "@/lib/api_calls/searchInventory/api_calls_function";
// import {
//   AddCompleteStepOne,
//   AddCompleteStepThree,
//   AddCompleteStepTwo,
// } from "@/lib/features/slices/stepperSlice";
// import { useRouter } from "next/navigation";
// import { hideLoader } from "@/lib/features/slices/loaderSlice";
// import Head from "next/head";

// import ConfettiExplosion from "react-confetti-explosion";
// import TripMap from "@/components/pageComponents/selfDrivePage/TripMapInfo/TripMap";
// import InvertoryVehicle from "@/mobile/components/InvertoryVehicle/InvertoryVehicle";
// import SearchQueryMobile from "@/mobile/components/SearchQueryMobile/SearchQueryMobile";
// import InventoryVehicleSkeleton from "@/mobile/components/InvertoryVehicle/InventoryVehicleSkeleton";
// import { addDays } from "date-fns";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: 400,
//   bgcolor: "#fff",
//   // boxShadow: 24,
//   p: 4,
//   borderRadius: 2,
//   outline: "none",
// };

// const SelfDrive = ({ params }) => {
//   const [searchInventoryCars, setSearchInventoryCars] = useState([]);
//   const [modifySearchQuery, setModifySearchQuery] = useState({});
//   const [open, setOpen] = useState(false);
//   const [alertMessage, setAlertMessage] = useState("");
//   const [isInventoryNoFound, setIsInventoryNoFound] = useState(false);
//   const [isPageLoading, setIsPageLoading] = useState(true);
//   const [allGlobalCoupon, setAllGlobalCoupon] = useState([]);
//   const [carImage, setCarImage] = useState({});
//   const [offerAppliedObject, setOfferAppliedObject] = useState({});
//   const [isOfferAppied, setIsOfferAppied] = useState(false);
//   const [openOfferModal, setOpenOfferModal] = useState(false);
//   const [isClient, setIsClient] = useState(false);
//   const [windowDimensions, setWindowDimensions] = useState({
//     width: 0,
//     height: 0,
//   });

//   useEffect(() => {
//     setIsClient(true);
//     // Check if window object is available (client-side only)
//     if (typeof window !== "undefined") {
//       setWindowDimensions({
//         width: window.innerWidth,
//         height: window.innerHeight,
//       });
//     }
//   }, []);

//   const route = useRouter();

//   const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer);
//   const dispatch = useDispatch();

//   const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));

//   console.log(searchQuery , "searchQuery104")

//   const offerRequestBody = {
//     offerId: searchQuery.offerId,
//     start_time: searchQuery.pickupDateAndTime,
//     end_time: searchQuery.returnDateAndTime,
//     vehicleType: null,
//     isOffer: true,
//   };

//   const {
//     isTripTypeChanged,
//     dateRange,
//     destination,
//     packageSelected,
//     dropTime: dropTimeRedux,
//     pickUpTime: pickUpTimeRedux,
//     searchDate,
//     source,
//     stopsArray,
//     tripCode,
//   } = cabsSliceReducer;

//   useEffect(() => {
//     dispatch(hideLoader());
//   }, []);

//   useEffect(() => {
//     const sourceObject = {
//       primary_text: searchQuery?.source.sourceTitle,
//       place_id: searchQuery?.source.sourcePlaceId,
//       city: searchQuery.source.sourceCity,
//       state: searchQuery.source.sourceState,
//       country: searchQuery.source.sourceCountry,
//       types: searchQuery.source.sourceType,
//     };

//     const destinationObject = {
//       primary_text: searchQuery?.destination.destinationTitle,
//       place_id: searchQuery.destination.destinationPlaceId,
//       city: searchQuery.destination.destinationCity,
//       state: searchQuery.destination.destinationState,
//       country: searchQuery.destination.destinationCountry,
//       types: searchQuery.destination.destinationType,
//     };

//     dispatch(addFromField(sourceObject));
//     dispatch(addTofield(destinationObject));

//     dispatch(
//       addDateRange({
//         startDate: new Date(dateRange.startDate),
//         endDate:
//           tripCode == 1
//             ? new Date(dateRange.endDate)
//             : new Date(addDays(dateRange.startDate, 1)),
//         key: "selection",
//       })
//     );

//     dispatch(
//       addPickUpTime({
//         pickUpTime: pickUpTimeRedux,
//       })
//     );

//     dispatch(
//       addDropTime({
//         dropTime: dropTimeRedux,
//       })
//     );

//     dispatch(addPackage(packageSelected));
//     // dispatch(addPackage(packageSelected));
//   }, []);

//   const getInvertorySearch = useCallback(async () => {
//     // let url = `/global/app/v1/inventory/search`;
//     let url = searchQuery.isFromOffer
//       ? `/global/app/v1/offers/applyOfferToInventory`
//       : `/global/app/v1/inventory/search`;

//     let body = searchQuery.isFromOffer ? offerRequestBody : searchQuery;

//     try {
//       const res = await axiosInstance.post(url, body);

//       if (res.data.inventory === undefined || res.data.inventory === null) {
//         setIsInventoryNoFound(true);
//       } else {
//         if (res.status) {
//           const { car_types } = res?.data?.inventory;
//           const { start_time, end_time } = res?.data.tripType;

//           setSearchInventoryCars([...car_types]);
//           setModifySearchQuery(res?.data.tripType);
//           setOfferAppliedObject(res?.data.offerObject);
//           setIsOfferAppied(res?.data?.offerObject?.applicable);
//           setOpenOfferModal(res?.data?.offerObject?.applicable);

//           const sourceObject = {
//             primary_text: searchQuery.isFromOffer
//               ? res.data.tripType?.source.city
//               : res.data.tripType?.source.address,
//             place_id: source.sourcePlaceId,
//             city: res.data.tripType.source.city,
//             state: source.sourceState,
//             country: source.sourceCountry,
//             types: source.sourceType,
//             lat: res?.data.tripType?.source?.latitude,
//             lng: res?.data.tripType?.source.longitude,
//             terms: source?.terms,
//           };

//           const destinationObject = {
//             // primary_text: res.data.tripType?.destination.address,
//             // place_id: destination.destinationPlaceId,
//             // city: res.data.tripType.destination.city,
//             // state: destination.destinationState,
//             // country: destination.destinationCountry,
//             // types: destination.destinationType,
//             // lat: res.data.tripType.destination.latitude,
//             // lng: res.data.tripType.destination.longitude,
//           };

//           if (
//             res.data.tripType?.destination != null &&
//             res.data.tripType?.destination != undefined &&
//             Object.keys(res.data.tripType?.destination).length > 0
//           ) {
//             (destinationObject.primary_text = searchQuery.isFromOffer
//               ? res.data.tripType?.destination.city
//               : res.data.tripType?.destination.address),
//               (destinationObject.place_id = destination.destinationPlaceId);
//             destinationObject.city = res.data.tripType.destination.city;
//             destinationObject.state = destination.destinationState;
//             destinationObject.country = destination.destinationCountry;
//             destinationObject.types = destination.destinationType;
//             destinationObject.lat = res.data.tripType.destination?.latitude;
//             destinationObject.lng = res.data.tripType.destination?.longitude;
//             destinationObject.terms = destination?.terms;
//           }

//           let startDateTemp = start_time.split(" ")[0]; // START DATE
//           let startTimeTemp = start_time.split(" ")[1]; // START TIME
//           let endDateTemp = end_time.split(" ")[0]; // END DATE
//           let endTimeTemp = end_time.split(" ")[1]; // END TIME

//           console.log(
//             "startDateTemp =",
//             startDateTemp,
//             "startTimeTemp =",
//             startTimeTemp,
//             "endDateTemp =",
//             endDateTemp,
//             "endTimeTemp =",
//             endTimeTemp
//           );

//           if (
//             parseInt(res.data.tripType["previousTripCode"]) ===
//             parseInt(res.data.tripType.currentTripCode)
//           ) {
//             if (res.data.tripType.currentTripCode == 0) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 0,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInOutStationOneWay());
//             }

//             if (res.data.tripType.currentTripCode == 1) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 1,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInOutStationRoundTrip());

//               const userEndDateObj = combineDateAndTimeInOne(
//                 getDateFormatToSend(dateRange.endDate),
//                 dropTimeRedux
//               );

//               const ApiEndDateObj = combineDateAndTimeInOne(
//                 endDateTemp,
//                 endTimeTemp
//               );

//               console.log("UPDATE END DATE")

//               if (
//                 new Date(userEndDateObj).getTime() <
//                 new Date(ApiEndDateObj).getTime()
//               ) {
//                 dispatch(
//                   addDateRange({
//                     startDate: dateRange.startDate,
//                     endDate: new Date(ApiEndDateObj),
//                     key: "selection",
//                   })
//                 );

//                 dispatch(
//                   addDropTime({
//                     dropTime: endTimeTemp,
//                   })
//                 );
//               }

//             }

//             if (res.data.tripType.currentTripCode == 2) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 2,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInAirport());
//             }
//             if (parseInt(res.data.tripType.currentTripCode) == 3) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 3,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//             }
//           } else {
//             // CHANGE TRIP TYPE ON API RESPONSE

//             dispatch(updateIsTripTypeChanged({ isTripTypeChanged: true }));
//             if (!isTripTypeChanged) {
//               setOpen(true); // Show the modal
//               sessionStorage.setItem("modalShown", "true"); // Store flag in sessionStorage
//             }

//             if (res.data.tripType.currentTripCode == 0) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 0,
//                 })
//               );
//               setAlertMessage(
//                 "You are being redirected to the Outstation Cabs page as your travel destination is outside the city."
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInOutStationOneWay());
//             }

//             if (res.data.tripType.currentTripCode == 1) {
//               dispatch(
//                 addTripCode({
//                   tripCode: 1,
//                 })
//               );
//               setAlertMessage(
//                 "You are being redirected to the Outstation Round Trip Cabs page as your travel destination is outside the city."
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInOutStationRoundTrip());

//               const userEndDateObj = combineDateAndTimeInOne(
//                 getDateFormatToSend(dateRange.endDate),
//                 dropTimeRedux
//               );

//               const ApiEndDateObj = combineDateAndTimeInOne(
//                 endDateTemp,
//                 endTimeTemp
//               );

//               // CHECK USER SELECT END DATETIME LESS THEN TO API ENDDATE DISPATCH API ENDDATE
//               if (
//                 new Date(userEndDateObj).getTime() <
//                 new Date(ApiEndDateObj).getTime()
//               ) {
//                 dispatch(
//                   addDateRange({
//                     startDate: dateRange.startDate,
//                     endDate: new Date(ApiEndDateObj),
//                     key: "selection",
//                   })
//                 );

//                 dispatch(
//                   addDropTime({
//                     dropTime: endTimeTemp,
//                   })
//                 );
//               }
//             }

//             if (res.data.tripType.currentTripCode == 2) {
//               setAlertMessage(
//                 "You are being redirected to the Airport Cabs page as your travel destination is within the same city."
//               );

//               dispatch(
//                 addTripCode({
//                   tripCode: 2,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(addTofield(destinationObject));
//               dispatch(addRecentSearchInAirport());
//             }
//             if (parseInt(res.data.tripType.currentTripCode) == 3) {
//               let packageObj = res.data.tripType.package_id.split("_");

//               searchQuery.packageSelected = {
//                 kilometers: packageObj[1],
//                 hours: packageObj[2],
//               };

//               setAlertMessage(
//                 "We’re sorry! Outstation trips are not available within city limits. Redirecting you to explore Hourly Rental Cabs for in-city travel options."
//               );
//               dispatch(
//                 addTripCode({
//                   tripCode: 3,
//                 })
//               );
//               dispatch(addFromField(sourceObject));
//               dispatch(
//                 addPackage({
//                   kilometers: packageObj[1],
//                   hours: packageObj[2],
//                 })
//               );
//             }
//           }
//         }
//       }
//       setIsPageLoading(false);
//     } catch (error) {
//       setIsPageLoading(false);
//       console.log(error, "90");
//     }
//   }, []);

//   useEffect(() => {
//     dispatch(AddCompleteStepOne({ value: true }));
//     dispatch(AddCompleteStepTwo({ value: true }));
//     dispatch(AddCompleteStepThree({ value: false }));
//     setIsPageLoading(true);

//     setTimeout(() => {
//       getInvertorySearch();
//     }, 2000);
//   }, []);

//   // useEffect(() => {
//   //   dispatch(addPackage(searchQuery.packageSelected));
//   // }, []);

//   useEffect(() => {
//     (async () => {
//       try {
//         const body = {
//           useID: "",
//         };
//         const response = await getGlobalCouponCodes("_", body);
//         // console.log(response);
//         if (response.couponCodesFetched) {
//           setAllGlobalCoupon([...response.data]);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     })();
//   }, []);

//   const handleClose = () => {
//     setOpen(false);
//   };

//   useEffect(() => {
//     axiosInstance
//       .get(`/global/app/v1/inventory/getAllRouteCarImages`)
//       .then((response) => {
//         setCarImage(response.data?.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);

//   if (!isClient) {
//     return null;
//   }

//   return (
//     <React.Fragment>
//       {windowDimensions.width > 1200 ? (
//         <>
//           <div className="w-full mx-auto py-16 bg-[#EDEDF3]">
//             <SearchQuery query={modifySearchQuery} />
//             <div className="flex justify-center items-center w-full relative z-[50] ">
//               {isOfferAppied && <ConfettiExplosion particleSize={6} />}
//             </div>

//             {isInventoryNoFound ? (
//               <InventoryNotFound />
//             ) : (
//               <>
//                 {isPageLoading ? (
//                   <div className="flex flex-col gap-6 py-4 px-6 w-f">
//                     {[1, 2, 3, 4].map((item, index) => {
//                       return <SearchInvertorySkeleton key={index} />;
//                     })}
//                   </div>
//                 ) : (
//                   <>
//                     <Container>
//                       <div className="flex gap-8  w-full py-10">
//                         <div className="flex flex-col gap-10 w-[70%]">
//                           {allGlobalCoupon.length > 0 && (
//                             <div className="flex flex-col">
//                               <h3 className="text-[#000088] text-[24px] font-semibold mb-4">
//                                 Coupons for you
//                               </h3>
//                               <InventoryOfferSlider coupons={allGlobalCoupon} />
//                             </div>
//                           )}

//                           <div className="flex flex-col">
//                             <h3 className="text-[#000088] text-[24px] font-semibold mb-4">
//                               {/* Delhi to Gurgaon Cabs */}
//                               <span className="capitalize">
//                                 {" "}
//                                 {source?.sourceCity}
//                               </span>{" "}
//                               to{" "}
//                               <span className="capitalize">
//                                 {" "}
//                                 {destination?.destinationCity}
//                               </span>{" "}
//                               Cabs
//                             </h3>
//                             {searchInventoryCars.map((item, index) => {
//                               return (
//                                 <CarCard
//                                   searchQueryData={modifySearchQuery}
//                                   carDetail={item}
//                                   carImage={carImage}
//                                   offerAppliedObject={offerAppliedObject}
//                                   key={index}
//                                 />
//                               );
//                             })}
//                           </div>
//                           <div className="flex flex-col">
//                             <CancellationStripe />
//                           </div>
//                           <div className="flex flex-col bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-[12px] p-5">
//                             <WhyWtiCabsCards tripCode={tripCode} />
//                           </div>
//                           <div className="w-full">
//                             <img
//                               src={FinTechLogoImg.src}
//                               className="w-[60%] mx-auto"
//                               alt=""
//                             />
//                           </div>
//                         </div>
//                         <div className="flex flex-col gap-8 w-[30%]">
//                            <TripMapInfo
//                             source={source}
//                             tripCode={tripCode}
//                             destination={destination}
//                             modifySearchQuery={modifySearchQuery}
//                             isOfferAppied={isOfferAppied}
//                           />
//                           <TrustPilot />

//                           <img
//                             src={DiscountOfferImg.src}
//                             className="w-full rounded-[20px]"
//                             alt=""
//                           />
//                           <NeedHelp />
//                         </div>
//                       </div>
//                     </Container>
//                     {/* <Modal
//                       open={open}
//                       onClose={handleClose}
//                       aria-labelledby="modal-modal-title"
//                       aria-describedby="modal-modal-description"
//                     >
//                       <Box sx={style}>
//                         <div className="flex items-center justify-center flex-col gap-5">
//                           <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
//                             {alertMessage}
//                           </span>
//                           <button
//                             className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
//                             onClick={() => setOpen(false)}
//                           >
//                             Okay
//                           </button>
//                         </div>
//                       </Box>
//                     </Modal>

//                     {isOfferAppied && (
//                       <Modal
//                         open={openOfferModal}
//                         onClose={() => setIsOfferAppied(false)}
//                         aria-labelledby="modal-modal-title"
//                         aria-describedby="modal-modal-description"
//                       >
//                         <Box sx={style}>
//                           <div className="flex items-center justify-center flex-col gap-5">
//                             <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
//                               <h2 className="text-[20px] text-[#626262] mb-2 font-extrabold">
//                                 {offerAppliedObject.offerDetails.offerCode}
//                               </h2>
//                               <span>Offer applied successfully!</span>
//                             </span>
//                             <button
//                               className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
//                               onClick={() => setOpenOfferModal(false)}
//                             >
//                               Okay
//                             </button>
//                           </div>
//                         </Box>
//                       </Modal>
//                     )} */}
//                   </>
//                 )}
//               </>
//             )}
//           </div>
//         </>
//       ) : (
//         <>
//           {isClient && (
//             <>
//               <SearchQueryMobile query={modifySearchQuery} />
//               <div className="flex flex-col gap-3 w-full px-3 bg-[#EDEDF3] py-4">
//                 {/* <div className="flex flex-col gap-8 mb-4 bg-white p-2 rounded-[20px] w-[100%]">
//                   {!isOfferAppied && tripCode !== 3 && (
//                     <div className="rounded-[16px] overflow-hidden relative z-10">
//                       <TripMap source={source} destination={destination} />
//                     </div>
//                   )}
//                 </div> */}

//                 <div className="flex flex-col gap-4">
//                   <>
//                     {isInventoryNoFound ? (
//                       <>
//                         <InventoryNotFound />
//                       </>
//                     ) : (
//                       <>
//                         {isPageLoading ? (
//                           <>
//                             {[1, 2, 3, 4, 5].map((item, index) => {
//                               return <InventoryVehicleSkeleton key={index}/>;
//                             })}
//                           </>
//                         ) : (
//                           <>
//                             {searchInventoryCars.map((item, index) => {
//                               return (
//                                 <InvertoryVehicle
//                                   key={index}
//                                   searchQueryData={modifySearchQuery}
//                                   carDetail={item}
//                                   carImage={carImage}
//                                   offerAppliedObject={offerAppliedObject}
//                                 />
//                               );
//                             })}
//                           </>
//                         )}
//                       </>
//                     )}
//                   </>
//                 </div>
//                 <CancellationStripe />
//                 <TrustPilot />
//               </div>
//             </>
//           )}
//         </>
//       )}

//       <Modal
//         open={open}
//         onClose={handleClose}
//         aria-labelledby="modal-modal-title"
//         aria-describedby="modal-modal-description"
//       >
//         <Box sx={style}>
//           <div className="flex items-center justify-center flex-col gap-5">
//             <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
//               {alertMessage}
//             </span>
//             <button
//               className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
//               onClick={() => setOpen(false)}
//             >
//               Okay
//             </button>
//           </div>
//         </Box>
//       </Modal>

//       {isOfferAppied && (
//         <Modal
//           open={openOfferModal}
//           onClose={() => setIsOfferAppied(false)}
//           aria-labelledby="modal-modal-title"
//           aria-describedby="modal-modal-description"
//         >
//           <Box sx={style}>
//             <div className="flex items-center justify-center flex-col gap-5">
//               <span className="text-[16px] text-center text-[#4a4a4a] font-medium leading-[24px]">
//                 <h2 className="text-[20px] text-[#626262] mb-2 font-extrabold">
//                   {offerAppliedObject.offerDetails.offerCode}
//                 </h2>
//                 <span>Offer applied successfully!</span>
//               </span>
//               <button
//                 className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium "
//                 onClick={() => setOpenOfferModal(false)}
//               >
//                 Okay
//               </button>
//             </div>
//           </Box>
//         </Modal>
//       )}
//     </React.Fragment>
//   );
// };

// export default SelfDrive;
