"use client";
import React, { useState, useEffect } from "react";
import CarFleetProServiceImg from "../../assets/image/car_fleet_service_img.svg";
import B2BServiceImg from "../../assets/image/car_b2b_service_img.svg";
import LtrServiceImg from "../../assets/image/car_ltr_service_img.svg";
import DoubleArrowDropdownImg from "../../assets/image/double_dropdown_arrow_img.svg";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
// import { useRouter } from "next/navigation";
import axiosInstance from "@/service/axiosInstance";
import Link from "next/link";
// const serviceArr = [
//   {
//     img: CarFleetProServiceImg,
//     title: "Fleet Pro",
//     desc: "B2C services for drivers",
//   },
//   {
//     img: B2BServiceImg,
//     title: "B2B",
//     desc: "B2B services for Corporates",
//   },
//   {
//     img: LtrServiceImg,
//     title: "LTR",
//     desc: "Long Term Rental",
//   },
// ];

const ServiceStripe = () => {
  const [serviceArr, setServiceArr] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/bookingEngine/getServices/India`)
      .then((response) => {
        setServiceArr(response.data.services);
        // console.log(response.data.services);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="w-[1000px] mx-auto relative -top-[92px]">
      <div className="flex justify-center items-center gap-3 my-4">
        <img src={DoubleArrowDropdownImg.src} alt="" />
        <span className="text-[#ffffff]">Explore more</span>
        <img src={DoubleArrowDropdownImg.src} alt="" />
      </div>
      <div className=" bg-white py-3 rounded-[12px] shadow-[0px_3px_30px_0px_#4A4A4A1F]">
        <div className="w-[90%] mx-auto grid grid-cols-3 gap-10">
          {serviceArr?.map((item, index) => {
            return <ServiceBox item={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default ServiceStripe;

const ServiceBox = (props) => {
  const { item } = props;
  // const router = useRouter();
  // {
  //   /* countryName, isActive, serviceIcon, serviceSubtitle, serviceTitle */
  // }
  // const handleNavigate = () => {
  //   if (item.serviceTitle == "B2B") {
  //     let path = "/workplace-commute";
  //     router.push(path);
  //     return;
  //   } else {
  //     let path = String(item.serviceTitle)?.toLowerCase()?.replace(" ", "-");
  //     router.push(path);
  //   }
  // };
  console.log(String(item.serviceTitle)?.toLowerCase()?.replace(" ", "-"));

  return (
    <Link
      href={
        item.serviceTitle == "B2B"
          ? "/workplace-commute"
          : item.serviceTitle?.toLowerCase()?.replace(" ", "-") == "fleet-pro"
          ? "/fleet-pro"
          : `/car-attachment`
      }
    >
      <div
        className="w-full flex justify-center items-center cursor-pointer"
        // onClick={handleNavigate}
      >
        <div className="w-[48px] h-[48px]">
          <img src={baseUrl.baseUrl + item?.serviceIcon} alt="" />
        </div>
        <div className="flex flex-col ms-2">
          <h3 className="text-[#383838] text-[16px] font-medium">
            {item.serviceTitle}
          </h3>
          <span className="text-[#9A9A9A] text-[12px] font-nprmal">
            {item.serviceSubtitle}
          </span>
        </div>
      </div>
    </Link>
  );
};






  