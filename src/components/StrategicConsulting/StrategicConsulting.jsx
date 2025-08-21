import React from "react";
import { IoStar } from "react-icons/io5";
import { FaStarHalfAlt } from "react-icons/fa";
import Google_logo from "@/assets/image/strategicImages/Google_logo.svg";
import StrategicBanner_inner from "@/assets/image/strategicImages/StrategicBanner_inner.svg";
import Container from "../Container/Container";

const StrategicConsulting = () => {
  return (
    <Container>
      <div className="grid grid-cols-2 gap-8 items-center justify-between pt-[60px] pb-[115px]">
        <div className="flex flex-col">
          <h2 className="text-[32px] font-bold text-[#000088] pb-[10px]">
            Strategic Consulting & Advisory Services
          </h2>
          <h3 className="text-[28px] font-semibold text-[#333333] pb-[20px]">
            Unlocking the Power of Mobility with WTiCabs
          </h3>
          <p className="text-[#585858] text-justify">
            At WTiCabs, we offer a comprehensive suite of consulting services
            designed to optimize your corporate commute programs and drive
            sustainable growth. Our team of experts provides valuable insights
            and practical solutions tailored to meet your unique business needs.
          </p>
        </div>
        <div className="relative">
          <img src={StrategicBanner_inner.src} alt="" />
          <div className="absolute z-10 -left-4 bottom-[-55px] bg-white text-white shadow-xl rounded-2xl p-6 w-[310px] justify-center items-center px-[20px] py-[15px] mr-[10px]">
            <div className="flex items-center justify-between">
              <img src={Google_logo.src}></img>
              <div>
                <h1 className="text-[20px] text-[#333333] font-bold mb-[5px]">
                  4.5 Star
                </h1>
                <div className="flex gap-1 mb-[8px]">
                  <IoStar className="text-[#fec200] text-[16px]" />
                  <IoStar className="text-[#fec200] text-[16px]" />
                  <IoStar className="text-[#fec200] text-[16px]" />
                  <IoStar className="text-[#fec200] text-[16px]" />
                  <FaStarHalfAlt className="text-[#fec200] text-[16px]" />
                </div>
                <p className="text-base font-semibold text-[#A3A3A3] mt-2">
                  Customer Rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default StrategicConsulting;
