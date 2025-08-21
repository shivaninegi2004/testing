"use client";
import React from "react";
import CircleIcon from "@mui/icons-material/Circle";
import OfferCarImage from "@/assets/image/OfferCarImage.svg";
import ICICISVG from "@/assets/image/ICICI_BANK.svg";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { formatDate } from "@/utils/commonFunction";
import { useRouter } from "next/navigation";
import { addDays } from "date-fns";
import { getDateFormatToSend, getTimeInHHMM, roundOffTime, splitAndJoinStr } from "@/utils/util";
import {
  addDropTime,
  addFromField,
  addPickUpTime,
  addTofield,
} from "@/lib/features/slices/searchInventorySlice";
import { useDispatch } from "react-redux";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";
const OfferCard = (props) => {
  const { item } = props;
  const router = useRouter();
  const dispatch = useDispatch();

  const applyOffer = (item) => {
    const {
      pickUpTime,
      sourcePacket,
      destinationPacket,
      stopsArray,
      dropTime,
      mindate,
      isGlobal,
    } = item || {};

    const sourceObject = {
      primary_text: sourcePacket.sourceTitle,
      place_id: sourcePacket.sourcePlaceId,
      city: sourcePacket.sourceCity,
      state: sourcePacket.sourceState,
      country: sourcePacket.sourceCountry,
      types: sourcePacket.sourceType,
      lat: 28.6919492,
      lng: 77.0528648,
    };

    const destinationObject = {
      primary_text: destinationPacket.destinationTitle,
      place_id: destinationPacket.destinationPlaceId,
      city: destinationPacket.destinationCity,
      country: destinationPacket.destinationCountry,
      types: destinationPacket.destinationType,
      state: destinationPacket.destinationState,
      lat: 28.6919492,
      lng: 77.0528648,
      terms: [],
    };

    // const offerQuery = {
    //   offerId: item._id,
    //   start_time: `${getDateFormatToSend(
    //     addDays(new Date(), item.totalDays + 1)
    //   )} 10:00`,
    //   end_time: `${getDateFormatToSend(
    //     addDays(new Date(), item.totalDays + 2)
    //   )} 10:00`,
    //   vehicleType: null,
    //   isOffer: true,
    // };

    // console.log(offerQuery, "offerQuery");

    // let offerQuery = {
    //   searchDate: getDateFormatToSend(new Date()),
    //   searchTime: getTimeInHHMM(new Date()),
    //   pickupDateAndTime: `${getDateFormatToSend(
    //     addDays(new Date(), item.totalDays + 1)
    //   )} ${roundOffTime()}`,
    //   returnDateAndTime: `${getDateFormatToSend(
    //     addDays(new Date(), item.totalDays + 2)
    //   )} ${roundOffTime()}`,
    //   tripCode: item.tripCode,
    //   source: item.sourcePacket,
    //   destination: item.destinationPacket,
    //   packageSelected: {
    //     km: "",
    //     hours: "",
    //   },
    //   stopsArray: [],
    //   isFromOffer: true,
    //   offerId: item._id,
    // };

    // dispatch(addFromField(sourceObject));
    // dispatch(addTofield(destinationObject));

    // dispatch(
    //   addPickUpTime({
    //     pickUpTime: roundOffTime(),
    //   })
    // );
    // dispatch(
    //   addDropTime({
    //     dropTime: roundOffTime(),
    //   })
    // );

    const query = {
      countryName: "india".toLowerCase(),
      searchDate: getDateFormatToSend(new Date()),
      searchTime: "02:50:00",
      pickupDateAndTime: convertLocalToUTC(
        pickUpTime.time,
        pickUpTime.timeZone
      ),

      returnDateAndTime: convertLocalToUTC(dropTime.time, dropTime.timeZone),
      tripCode: searchEngineMap.TWO_WAY,
      source: {
        sourceTitle:sourceObject.primary_text,
        sourcePlaceId: sourceObject.place_id,
        sourceCity: sourceObject.city,
        sourceState: sourceObject.state,
        sourceCountry: sourceObject.country,
        sourceType: sourceObject.types,
        sourceLat: sourceObject.lat,
        sourceLng: sourceObject.lng,
        terms: sourceObject.terms,
      },
      destination: {
        destinationTitle: destinationObject.primary_text,
        destinationPlaceId: destinationObject.place_id,
        destinationCity: destinationObject.city,
        destinationState: destinationObject.state,
        destinationCountry: destinationObject.country,
        destinationType: destinationObject.types,
        destinationLat: destinationObject.lat,
        destinationLng: destinationObject.lng,
        terms: destinationObject.terms,
      },
      packageSelected: {
        km: "",
        hours: "",
      },
      stopsArray: [...stopsArray],
      pickUpTime: {
        ...pickUpTime,
        // time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
        timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
      },
      dropTime: {
        ...dropTime,
        timeZone: splitAndJoinStr(dropTime.timeZone, "/", "_"),
      },
      mindate: {
        ...mindate,
        timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
      },
      isGlobal: isGlobal,
    };

    router.push(`/cab-booking/${JSON.stringify(offerQuery)}`);
  };

  return (
    <div className="h-[376px] bg-white p-3 rounded-[12px] flex flex-col gap-4">
      {/* image */}
      <div className="h-[140px] w-full relative  rounded-[12px]">
        {/* discount */}
        <span className="absolute z-50 -top-3 left-1 bg-[#F58F00] text-white px-2 py-1 text-sm rounded-[20px] font-semibold">
          <span className="font-semibold">{item?.discountPercentage}%</span> off
        </span>
        {/* bank logo image */}
        {/* <span className="absolute top-0 right-0 z-50 shadow-2xl bg-white p-2 rounded-[12px]">
          <img src={ICICISVG.src} alt="" className="" />
        </span> */}
        {/* source, destination, totalDays, package,  */}
        {item.imageUrl ? (
          <>
            <img
              src={baseUrl.baseUrl + item.imageUrl}
              alt=""
              className="w-full h-full object-cover brightness-90 rounded-[12px]"
            />
          </>
        ) : (
          <>
            {" "}
            <div className="offer_card_wrapper h-full w-[70%]  rounded-[12px] absolute z-10">
              <div className="offer_card h-full w-full opacity-90  rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] bg-[orange] flex flex-col gap-1 items-start justify-center pl-3">
                <p className="font-semibold text-white text-[14px]">
                  {item?.source} to {item?.destination}
                </p>
                <p className="bg-white text-[#000080] text-[12px] font-semibold px-1 w-fit rounded-tl-lg rounded-br-lg">
                  {item?.totalDays} {item?.package}
                </p>
                <p className="text-white">
                  <span className="text-[#C9C2FD] text-[10px] line-through">
                    ₹20000
                  </span>
                  <span className="text-[12px]">Just at</span>
                  <br />
                  <span>₹9,999</span>
                </p>
              </div>
            </div>
            <img
              src={OfferCarImage.src}
              alt=""
              className="w-full h-full object-cover brightness-90 rounded-[12px]"
            />
          </>
        )}
        {/* <div className="offer_card_wrapper h-full w-[70%]  rounded-[12px] absolute z-10">
          <div className="offer_card h-full w-full opacity-90  rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] bg-[orange] flex flex-col gap-1 items-start justify-center pl-3">
            <p className="font-semibold text-white text-[14px]">
              {item?.source} to {item?.destination}
            </p>
            <p className="bg-white text-[#000080] text-[12px] font-semibold px-1 w-fit rounded-tl-lg rounded-br-lg">
              {item?.totalDays} {item?.package}
            </p>
            <p className="text-white">
              <span className="text-[#C9C2FD] text-[10px] line-through">
                $ 20000
              </span>
              <span className="text-[12px]">Just at</span>
              <br />
              <span>$ 9,999</span>
            </p>
          </div>
        </div>
        <img
          src={OfferCarImage.src}
          alt=""
          className="w-full h-full object-cover brightness-90 rounded-[12px]"
        /> */}
      </div>
      {/* Price and benfit */}
      <div className="flex items-center justify-between">
        <p className="flex gap-2 text-[#7878FF]">
          <span>
            <CircleIcon sx={{ fontSize: 5 }} />{" "}
            <span className="text-[12px] font-medium">{item?.vehicleType}</span>
          </span>
          <span>
            <CircleIcon sx={{ fontSize: 5 }} className="mr-1" />
            <span className="text-[12px] font-medium">
              {item?.totalDays} days {item?.package}
            </span>
          </span>
        </p>

        {/* <p>
          <span className="text-[#242424] font-extrabold"># 19,999</span>
        </p> */}
      </div>
      <div className="border-b border-dashed border-[#d5d5d5]"></div>
      {/* details */}
      <div className="text-[#717171] text-[14px] flex justify-between items-center gap-[13px]">
        <div className="flex flex-col gap-1">
          <p>
            {String(item?.tripType)?.replace("_", " ")} Cabs From{" "}
            <span className="font-bold">{item?.source}</span> to{" "}
            <span className="font-bold">{item?.destination}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarTodayIcon sx={{ fontSize: 16 }} />
            Valid till {formatDate(item?.validityTo)}
          </p>
        </div>
        <button
          className="self-end whitespace-nowrap text-[14px] text-white font-semibold rounded-[12px] p-[8px] bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] shadow-xl"
          onClick={() => applyOffer(item)}
        >
          Book Now
        </button>
      </div>
      <div className="border-b border-dashed border-[#d5d5d5]"></div>
      {/* Offers */}
      <div className="flex justify-between items-center gap-1 text-[#717171]">
        <p className="p-2 border-2 rounded-md border-dashed border-[#9191FF] bg-[#E9E9FF]">
          Code : <span className="font-semibold">{item?.offerCode}</span>
        </p>
        <Link
          className="text-[#686868] underline text-[13px] self-end"
          href={{
            pathname: `/offers/${String(
              item.basicTripType
            ).toLowerCase()}/${String(item.source).toLowerCase()}-${String(
              item.destination
            ).toLowerCase()}-cabs`,
            query: { id: item._id }, // Adding the query parameter
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default OfferCard;
