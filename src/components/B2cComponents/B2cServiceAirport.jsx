"use client";
import React, { useState, useEffect } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { IoStar } from "react-icons/io5";
import { FaStarHalfAlt } from "react-icons/fa";
import axiosInstance from "@/lib/axiosInstance";
import Google_logo from "@/assets/image/Google_logo.svg";
import PhoneBoy from "@/assets/image/PhoneCall_Boy.svg";
import image_of_boy from "@/assets/image/image_of_boy.svg";

const B2cServiceAirport = () => {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    axiosInstance
      .get("/global/app/v1/aboutWti/getAboutWtiData")
      .then((response) => {
        if (response.data.success) {
          setAboutData(response.data.result);
        }
      })
      .catch((error) => {
        console.log("Error fetching data: ", error);
      });
  }, []);

  if (!aboutData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-2 items-center w-full gap-10 py-16">
      <div className="gap-6 justify-center items-center">
        <div className="flex">
          <div className="bg-white text-white rounded-2xl p-6 w-[80%] justify-center items-center px-[20px] py-[15px] mr-[10px] h-[165px]">
            <img className="mb-[12px]" src={Google_logo.src}></img>
            <div className="flex gap-1 mb-[8px]">
              <IoStar className="text-[#fec200] text-[16px]" />
              <IoStar className="text-[#fec200] text-[16px]" />
              <IoStar className="text-[#fec200] text-[16px]" />
              <IoStar className="text-[#fec200] text-[16px]" />
              <FaStarHalfAlt className="text-[#fec200] text-[16px]" />
            </div>
            <h2 className="text-[20px] text-[#333333] font-bold">
              {aboutData?.rating} Star
            </h2>
            <p className="text-base font-semibold text-[#A3A3A3] mt-2">
              Customer Rating
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img src={PhoneBoy.src} className="w-full h-auto object-cover" />
          </div>
        </div>

        <div className="flex">
          <div className="w-[80%] relative">
            <img
              src={image_of_boy.src}
              alt=""
              className="absolute top-[-55px] bg-[#ededf3] w-full pr-[10px] py-[10px] h-auto object-cover rounded-[20px]"
            />
          </div>

          <div className="bg-gradient-to-r from-[#130B50] to-[#2B19B6] text-white mt-[10px] rounded-2xl px-[10px] py-[12px] justify-center items-center">
            <h3 className="text-xl">
              <span className="text-white text-4xl font-bold">
                {aboutData?.fleet}+{" "}
              </span>
              Car Fleets
            </h3>
            <p className="text-sm mt-2">
              Our strength comes from our fleet of well maintained cabs
            </p>
          </div>
        </div>
      </div>
      <div>
        <div>
          <h2 className="text-[24px] text-[#7878FF] font-semibold">
            {aboutData?.mainTitle}
          </h2>
        </div>
        <div className="flex flex-col gap-5">
          <h3 className="text-[#333333] text-[40px] font-bold">
            {aboutData?.subTitle}
          </h3>
          <div className="flex flex-col gap-5">
            {aboutData?.content.map((item) => (
              <div className="flex gap-3" key={item._id}>
                <div>
                  <CheckIcon className="text-[#00AC42]" />
                </div>
                <div>
                  <h4 className="text-[18px] font-medium">{item?.title}</h4>
                  <p className="text-[14px] text-[#5A5A5A]">{item?.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2cServiceAirport;
