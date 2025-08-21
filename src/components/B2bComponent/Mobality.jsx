import React from "react";
import ChartCar from "@/assets/image/B2bImages/ChartCar.svg";
const Mobality = () => {
  return (
    <div className="py-[60px] flex flex-col gap-10">
      <div className="text-center">
        <h2 className="font-semibold text-[32px] text-[#000088]">
          Sustainable Mobility Shifting Towards EV’s
        </h2>
      </div>
      <div className="grid grid-cols-3">
        <div className="col-span-2 h-[395px]">
          <img src={ChartCar.src} alt="" className="h-[395px]" />
        </div>
        <div className="flex flex-col gap-2 h-[395px]">
          <div className="w-[163px] h-[100px] text-center bg-gradient-to-r from-[#47CBCA] to-[#0081E3] text-white rounded-[8px] px-5 py-2">
            <span className="font-extrabold text-[32px] ">100 % </span> <br />
            <span className="text-[24px]">Electric</span>
          </div>
          <div className="bg-gradient-to-r from-[#EDEDFF] to-[#F2F6FF] w-[380px] h-[144px] rounded-[12px] flex items-center justify-center py-[12px] px-[24px] text-[#333333]">
            <p className="font-medium text-[20px] w-[297px]">
              Replacing our fleet of CNG diesel vehicles to{" "}
              <span className="font-semibold">Electric Vehicles by 2025.</span>
            </p>
          </div>
          <div className="bg-gradient-to-r from-[#FFFDE8] to-[#FFF5E1] w-[380px] h-[144px] rounded-[12px] flex items-center justify-center py-[12px] px-[24px] text-[#333333]">
            <p className="font-medium text-[20px] w-[297px]">
              Deploying Electric Vehicles for our clients along with setting up
              charging stations
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mobality;
