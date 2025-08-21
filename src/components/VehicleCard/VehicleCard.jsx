"use client";
import React, { useEffect, useState } from "react";
import SelectedCar from "../../assets/image/dummy_car.png";
import edit_pencil from "../../assets/image/edit_pencil.svg";
import star from "../../assets/image/star.svg";
import travel_bag_icon from "../../assets/image/travel_bag_icon.svg";
import car_type_icon from "../../assets/image/car_type_icon.svg";
import handshake_icon from "../../assets/image/handshake_icon.svg";
import { BsFillTagsFill, BsFuelPump } from "react-icons/bs";

import { Transition } from "react-transition-group";
import Modal from "@mui/joy/Modal";
import ModalDialog from "@mui/joy/ModalDialog";
import { textClippper } from "@/utils/textClipper";
import { styled, Tooltip, tooltipClasses } from "@mui/material";
import safety_seat from "../../assets/image/safety_seat_icon.svg";
import axiosInstance from "@/service/axiosInstance";
import { baseUrl } from "@/baseUrl";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";

const carItemArr = [
  { src: car_type_icon, text: "SUV" },
  { src: safety_seat, text: "5 Seater" },
  { src: travel_bag_icon, text: "3 bags" },
];
const extraTagArr = [
  { src: handshake_icon, text: "Meet & greet included" },
  { src: handshake_icon, text: "Free waiting time" },
  { src: handshake_icon, text: "Free waiting time" },
];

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
const VehicleCard = (props) => {
  const { vehicleDetail } = props;
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const [modifyCarModal, setModifyCarModal] = useState(false);
  const [carImage, setCarImage] = useState([]);
  const handleModifyCar = () => {
    setModifyCarModal(true);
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

  const makeCarIMageUrl = (carImage) => {
    for (let i = 0; i < carImage.length; i++) {
      if (
        carImage[i].category.toLowerCase().replace(/\s+/g, "") ==
        vehicleDetail?.type.toLowerCase().replace(/\s+/g, "") &&
      carImage[i].carName.toLowerCase().replace(/\s+/g, "") ==
        vehicleDetail?.model.toLowerCase().replace(/\s+/g, "")
      ) {
        return carImage[i]["imageUrl"];
      }
    }
    for (let i = 0; i < carImage.length; i++) {
      if (carImage[i].category.toLowerCase().replace(/\s+/g, "") == "unknown") {
        return carImage[i]["imageUrl"];
      }
    }
  };

  return (
    <div className="w-full h-full">
      <div className="w-full h-full  bg-white flex justify-center mb-10  shadow-[0px_3px_16px_0px_#00000029] p-4">
        <div className="w-[45%] pr-4 relative h-full  flex flex-col px-1 border-r-[1px] border-[#EAEAEA]">
          <div className="w-full h-[85%] pb-4 ">
            {/* <div className="absolute top-0 z-[60] ">
              <span className="flex gap-2 items-center bg-[#fff] rounded-[4px] border-[2px] border-[#e8c827] relative z-50 px-4 py-[2px]">
                <BsFillTagsFill className="text-[14px] text-[#e8c827]" />
                <span className="text-[#e8c827] text-[14px] font-normal">
                 
                  {vehicleDetail?.rating?.tag}
                </span>
              </span>
            </div> */}
            <img
              src={
                baseUrl?.baseUrl + makeCarIMageUrl(carImage)
                // carImage.find(
                //   (item) =>
                //     item.category.toLowerCase().replace(/\s+/g, "") ==
                //       vehicleDetail?.type.toLowerCase().replace(/\s+/g, "") &&
                //     item.carName.toLowerCase().replace(/\s+/g, "") ==
                //       vehicleDetail?.model.toLowerCase().replace(/\s+/g, "")
                // )?.imageUrl


                // carImage.find(
                //   (item) =>
                //     item.category.toLowerCase().replace(/\s+/g, "") ==
                //       vehicleDetail?.type.toLowerCase().replace(/\s+/g, "") &&
                //     item.carName.toLowerCase().replace(/\s+/g, "") ==
                //       vehicleDetail?.model.toLowerCase().replace(/\s+/g, "")
                // )?.imageUrl

                // baseUrl?.baseUrl + carImage[vehicleDetail?.type] ??
                // SelectedCar.src
              }
              alt="car img"
              className="w-full h-full"
            />
          </div>
          <div className="w-full h-[20%] py-1 flex items-center px-2 capitalize text-center justify-center rounded-[12px] bg-[#F3F3F3] text-[#A3A3A3] text-[14px] font-normal">
            <HtmlTooltip
              title={
                <>{vehicleDetail?.type && vehicleDetail?.type.toLowerCase()} </>
              }
              arrow
            >
              {`${textClippper(`${vehicleDetail?.type.toLowerCase()}`, 34)}`}
            </HtmlTooltip>
          </div>
        </div>
        <div className="relative w-[65%]">
          {/* <button
            className="hover:scale-[1.05] absolute flex items-center justify-center right-0 top-0 text-[#7878FF] font-normal text-[16px] whitespace-nowrap bg-white px-2 py-1 rounded-[4px] outline-none"
            onClick={handleModifyCar}
          >
            <img
              src={edit_pencil.src}
              alt="edit button"
              className="pr-1 cursor-pointer"
            />
            Modify Car
          </button> */}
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
                {vehicleDetail?.carTagLine}{" "}
              </span>

              <span className="pl-3 text-[#373737] text-[12px] font-normal flex items-center">
                <img src={star.src} alt="star icon" className="pr-1 w-[16px]" />
                {vehicleDetail?.rating.ratePoints} star ratings
              </span>
            </div>
            <div className="flex">
              {/* <div className="flex items-center gap-1 ">
                <img src={car_type_icon.src} alt="" />
                <span className="text-[#767676] text-[16px] font-normal capitalize">
                  {vehicleDetail?.type.toLowerCase()}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div> */}
              <div className="flex items-center gap-1 ">
                {/* <FaCar className="text-[#767676] text-[20px]" /> */}
                <img src={safety_seat.src} className="w-[14px]" alt="" />
                <span className="text-[#767676] whitespace-nowrap text-[14px] font-normal">
                  {vehicleDetail?.seats} Seater
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div>
              <div className="flex items-center gap-1 ">
                {/* <FaCar className="text-[#767676] text-[20px]" /> */}
                <img src={travel_bag_icon.src} className="w-[14px]" alt="" />
                <span className="text-[#767676] whitespace-nowrap text-[14px] font-normal">
                  {vehicleDetail?.luggageCapacity}
                </span>
                <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {vehicleDetail?.amenities.features.vehicle.map((item, index) => {
                return (
                  <span
                    key={index}
                    className="flex text-[#4F4F4F] capitalize whitespace-nowrap text-[14px] bg-[#F0F0FF] rounded-[8px] px-3 py-1"
                  >
                    {/* <img src={handshake_icon.src} alt="" className="pr-2" /> */}
                    <img
                      src={
                        baseUrl.baseUrl +
                        vehicleDetail?.amenities?.features.vehicle_icons[index]
                      }
                      alt=""
                      className="pr-2"
                    />

                    {item.toLowerCase()}
                  </span>
                );
              })}

              <div className="flex items-center gap-1 py-2 px-4 rounded-[4px] bg-[#F0F0FF]">
                {/* <FaHandshakeSimple className="text-[#6A6A6A]" /> */}
                <BsFuelPump className="text-[#6A6A6A]" />
                <span className="text-[#6A6A6A] text-[14px] font-normal capitalize">
                  {/* Meet & greet included */}
                  {vehicleDetail?.combustion_type.toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
