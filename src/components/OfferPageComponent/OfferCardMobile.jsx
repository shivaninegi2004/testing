"use client";
import React from "react";
import CircleIcon from "@mui/icons-material/Circle";
import OfferCarImage from "@/assets/image/OfferCarImage.svg";
import ICICISVG from "@/assets/image/ICICI_BANK.svg";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { formatDate } from "@/utils/commonFunction";
import { useRouter } from "next/navigation";
import { addDays } from "date-fns";
import { getDateFormatToSend } from "@/utils/util";
import {
  addFromField,
  addTofield,
} from "@/lib/features/slices/searchInventorySlice";
import { useDispatch } from "react-redux";
import { baseUrl } from "@/baseUrl";

const OfferCardMobile = (props) => {
  const { item } = props;
  const router = useRouter();
  const dispatch = useDispatch();

  const applyOffer = (item) => {
    const sourceObject = {
      primary_text: item.sourcePacket.sourceTitle,
      place_id: item.sourcePacket.sourcePlaceId,
      city: item.sourcePacket.sourceCity,
      country: item.sourcePacket.sourceCountry,
      types: item.sourcePacket.sourceType,
      state: item.sourcePacket.sourceState,
      // lat: 28.6919492,
      // lng: 77.0528648,
    };

    const destinationObject = {
      primary_text: item.destinationPacket.destinationTitle,
      place_id: item.destinationPacket.destinationPlaceId,
      city: item.destinationPacket.destinationCity,
      country: item.destinationPacket.destinationCountry,
      types: item.destinationPacket.destinationType,
      state: item.destinationPacket.destinationState,
      // lat: 28.6919492,
      // lng: 77.0528648,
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

    let offerQuery = {
      searchDate: getDateFormatToSend(new Date()),
      searchTime: "02:50:00",
      pickupDateAndTime: `${getDateFormatToSend(
        addDays(new Date(), item.totalDays + 1)
      )} 10:00:00`,
      returnDateAndTime: `${getDateFormatToSend(
        addDays(new Date(), item.totalDays + 2)
      )} 10:00:00`,
      tripCode: item.tripCode,
      source: item.sourcePacket,
      destination: item.destinationPacket,
      packageSelected: {
        km: "",
        hours: "",
      },
      stopsArray: [],
      isFromOffer: true,
      offerId: item._id,
    };

    dispatch(addFromField(sourceObject));
    dispatch(addTofield(destinationObject));

    router.push(`/cab-booking/${JSON.stringify(offerQuery)}`);
  };
  return (
    <div className="relative pt-3">
      <span className="absolute z-50 top-0 left-1 bg-[#F58F00] text-white text-sm rounded-[20px] font-semibold px-1 inline-block">
        <span className="font-semibold">{item?.discountPercentage}%</span> off
      </span>
      <div className="rounded-[12px] flex flex-col gap-0 shadow-[0px_3px_12px_0px_#0000001F]">
        {/* image */}
        {/* discount */}

        <div className="h-[140px] w-full relative  rounded-t-[12px]">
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
              <div className="offer_card_wrapper h-full w-[70%] px-3  rounded-[12px] absolute z-10">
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

        <div className="bg-white rounded-b-[12px]">
          <div className="flex items-center justify-between px-3 bg-white py-2">
            <p className="flex gap-2 text-[#7878FF]">
              <span>
                <CircleIcon sx={{ fontSize: 5 }} />{" "}
                <span className="text-[12px] font-medium">
                  {item?.vehicleType}
                </span>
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
          {/* details */}
          <div className="bg-white text-[#717171] rounded-b-[12px] shadow-[] text-[14px] flex justify-between items-center gap-[13px] p-3">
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
        </div>
      </div>
    </div>
  );
};

export default OfferCardMobile;
