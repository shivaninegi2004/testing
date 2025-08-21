"use client";
import React, { useEffect, useState } from "react";
// import SelectedCar from "../../assets/image/dummy_car.png";
// import edit_pencil from "../../assets/image/edit_pencil.svg";
import star from "../../../assets/image/star.svg";
import travel_bag_icon from "../../../assets/image/travel_bag_icon.svg";
import car_type_icon from "../../../assets/image/car_type_icon.svg";
// import handshake_icon from "../../assets/image/handshake_icon.svg";
import { BsFillTagsFill, BsFuelPump, BsHandbag } from "react-icons/bs";

import { Transition } from "react-transition-group";
import Modal from "@mui/joy/Modal";
import ModalDialog from "@mui/joy/ModalDialog";
import { textClippper } from "@/utils/textClipper";
import { styled, Tooltip, tooltipClasses } from "@mui/material";
import safety_seat from "../../../assets/image/safety_seat_icon.svg";
import axiosInstance from "@/lib/axiosInstance";
import { baseUrl } from "@/baseUrl";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";
import { FaPumpSoap, FaSprayCan, FaToiletPaper } from "react-icons/fa6";
import { FaBoxTissue } from "react-icons/fa";
import { MdLuggage } from "react-icons/md";

const extraIcons = {
  tissue: <FaBoxTissue className="text-[#6A6A6A]" />, // Tissue icon
  sanitizer: <FaPumpSoap className="text-[#6A6A6A]" />, // Sanitizer icon
  "car freshner": <FaSprayCan className="text-[#6A6A6A]" />, // Car Freshener icon
};

const HtmlTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#f5f5f9",
    color: "rgba(0, 0, 0, 0.87)",
    maxWidth: 220,
    fontSize: theme.typography.pxToRem(12),
    border: "1px solid #dadde9",
  },
}));
const VehicleCardGlobal = (props) => {
  const { vehicleDetail } = props;
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );



  return (
    <div className="w-full h-full">
      <div className="w-full h-full  bg-white flex justify-center mb-10  shadow-[0px_3px_16px_0px_#00000029] p-4">
        <div className="w-[45%] pr-4 relative h-full  flex flex-col px-1 border-r-[1px] border-[#EAEAEA]">
          <div className="w-full h-[85%] pb-4 ">
            <img
              src={
                vehicleDetail?.vehicleImageLink

                // baseUrl?.baseUrl + carImage[vehicleDetail?.type] ??
                // SelectedCar.src
              }
              alt="car img"
              className="w-full h-full"
            />
          </div>
          <div className="w-full h-[20%] py-1 flex items-center px-2 capitalize text-center justify-center rounded-[12px] bg-[#F3F3F3] text-[#A3A3A3] text-[16px] font-normal">
            <HtmlTooltip
              title={<>{vehicleDetail?.carCategoryName.toLowerCase()}</>}
              arrow
            >
              {`${textClippper(
                `${vehicleDetail?.carCategoryName.toLowerCase()}`,
                34
              )}`}
            </HtmlTooltip>
          </div>
        </div>
        <div className="relative w-[65%]">
          <div className=" px-5 flex flex-col gap-2 ">
            <div className="text-[14px] text-[#373737] font-bold whitespace-nowrap flex">
              {/* Fuel Efficient */}
              <span
                className={`${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "text-[#0075FF]"
                    : "text-[#373737] "
                } text-[24px] capitalize`}
              >
                {vehicleDetail?.title}{" "}
              </span>

              <span className="pl-3 text-[#373737] text-[12px] font-normal flex items-center">
                <span>{vehicleDetail.rating}</span>
                <img
                  src={star.src}
                  alt="star icon"
                  className="pr-1 w-[16px] mx-1"
                />
                <span> {vehicleDetail.reviews} Reviews</span>
                {/* 5 star ratings */}
              </span>
            </div>
            <div className="flex flex-col">
              {/* <div className="flex items-center gap-1 ">
              
                <img src={travel_bag_icon.src} className="w-[14px]" alt="" />
                <span className="text-[#767676] whitespace-nowrap text-[14px] font-normal">
                  {vehicleDetail?.luggageCapacity}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div> */}

              <div className="flex gap-2 flex-wrap">
                <Tooltip
                  title={
                    <LuggageToolTip message={vehicleDetail.checkInluggageCapacity} />
                  }
                  placement="top"
                  arrow
                >
                  <div className="flex flex-nowrap items-center gap-1">
                    {/* <img src={BagIcon.src} alt="" /> */}
                    <MdLuggage className="text-[#767676] text-[14px]" />
                    <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                      {vehicleDetail.checkInluggageCapacity} Check-in Luggage
                    </span>
                  </div>
                </Tooltip>
                <Tooltip
                  title={
                    <LuggageToolTip message={vehicleDetail.cabinTooltip} />
                  }
                  placement="top"
                  arrow
                >
                  <div className="flex flex-nowrap items-center gap-1">
                    {/* <img src={BagIcon.src} alt="" /> */}
                    <BsHandbag className="text-[#767676] text-[14px]" />
                    <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                      {vehicleDetail.cabinLuggageCapacity} Cabin Luggage
                    </span>
                  </div>
                </Tooltip>
              </div>

              <div className="flex items-center gap-1 ">
                {/* <FaCar className="text-[#767676] text-[20px]" /> */}
                <img src={safety_seat.src} className="w-[14px]" alt="" />
                <span className="text-[#767676] whitespace-nowrap text-[14px] font-normal">
                  {vehicleDetail?.passengerCapacity} Passenger
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {vehicleDetail?.extras?.map((extra, index) => {
                const formattedExtra = extra.toLowerCase(); // Normalize keys
                return (
                  <div
                    key={index}
                    className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]"
                  >
                    {extraIcons[formattedExtra]}
                    <span className="text-[#6A6A6A] capitalize text-[14px]">
                      {extra}
                    </span>
                  </div>
                );
              })}

              <div className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]">
                {/* <FaHandshakeSimple className="text-[#6A6A6A]" /> */}
                <BsFuelPump className="text-[#6A6A6A]" />
                <span className="text-[#6A6A6A] capitalize text-[14px] font-normal">
                  {/* Meet & greet included */}
                  {vehicleDetail?.fuelType}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCardGlobal;

const LuggageToolTip = ({ message }) => {
  return (
    <>
      <span>{message}</span>
    </>
  );
};
