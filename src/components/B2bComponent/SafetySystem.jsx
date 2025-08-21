import Container from "@/components/Container/Container";
import React from "react";
import BusStop from "@/assets/image/B2bImages/BusStop.svg";
import Women from "@/assets/image/B2bImages/Women.svg";
import Safety from "@/assets/image/B2bImages/Safety.svg";

const SafetySystem = () => {
  return (
    <Container>
      <div className="grid grid-cols-2 gap-5">
        <div className="h-[180px] w-[580px] flex items-center justify-between gap-4 bg-gradient-to-r from-[#D2D2FF] to-[#D4E7FF] px-5 py-4 rounded-[12px]">
          <div className="flex flex-col gap-3">
            <h3 className="w-fit h-[32px] text-white font-medium bg-[#A3A5FF] rounded-md px-2 py-1">
              Women Safety
            </h3>
            <p className="text-[#000088] text-[14px]">
              We treat safety & security as part of a responsible business
              program
            </p>
            <p>
              <button className="bg-white text-[#000088] text-[14px] rounded-[8px] px-4 py-1">
                View more
              </button>
            </p>
          </div>
          <div className="flex  items-center relative">
            <img src={Safety.src} alt="" className=" w-[120px] h-[120px]" />
            <img
              src={Women.src}
              alt=""
              className=" w-[200px] h-[200px] mb-14"
            />
          </div>
        </div>
        <div className="h-[180px]  w-[580px]  flex  justify-between gap-4 bg-gradient-to-r from-[#FFDEA0] to-[#FFDFD1] px-5 py-4 rounded-[12px]">
          <div className="">
            <div className="flex flex-col gap-3">

            <h3 className="w-fit h-[32px] text-white font-medium bg-[#A5782C] rounded-md px-2 py-1">
              Hybrid Commute System
            </h3>
            <p className="text-[#333333] text-[14px]">
              Build a demand responsive transportation program that can
              accommodate the flexible nature of a hybrid work culture
            </p>
            <p>
              <button className="bg-white text-[#000088] text-[14px] rounded-[8px] px-4 py-1">
                View more
              </button>
            </p>
            </div>
          </div>
          <div className="-mt-5">
            <img src={BusStop.src} alt="" className="w-[380px] h-[180px] object-fit " />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default SafetySystem;
