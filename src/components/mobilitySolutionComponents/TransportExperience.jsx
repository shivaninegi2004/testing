import React from "react";
import TE from "@/assets/image/mobilitySolution/transportExp.svg";
import Today from "@/assets/image/mobilitySolution/today.svg";
import OldWorld from "@/assets/image/mobilitySolution/OldWorld.svg";
import NewWorld from "@/assets/image/mobilitySolution/NewWorld.svg";
const TransportExperience = () => {
  return (
    <div>
      <div className="grid grid-cols-2 gap-5 items-center">
        <div>
          <h2 className="text-[24px] text-[#000088] font-bold">
            Redefine Entire Corporate Transportation Experience Through Our
            Managed Staff Mobility Solutions
          </h2>
          <p className="text-[#333] mt-5">
            From strategic tenured strategists to analysts and operations
            managers, we implement customized corporate transport solutions
            while offering configurable resource plans—including dedicated teams
            or cross-customer solution support.
          </p>
          <div className="mt-8 flex flex-col gap-6">
            <div className="flex gap-3 items-center">
              <p>
                <img src={OldWorld.src} alt="" className="w-[48px] h-[48px]" />
              </p>
              <div>
                <h4 className="text-[20px] text-[#000088] font-semibold">
                Old World
                </h4>
                <span className="text-[14px] text-[#777777] font-medium">
                Own and manage assets
                </span>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <p>
                <img src={Today.src} alt="" className="w-[48px] h-[48px]" />
              </p>
              <div>
                <h4 className="text-[20px] text-[#000088] font-semibold">
                  Today
                </h4>
                <span className="text-[14px] text-[#777777] font-medium">
                  Outsource Capacity, Own Operation
                </span>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <p>
                <img src={NewWorld.src} alt="" className="w-[48px] h-[48px]" />
              </p>
              <div>
                <h4 className="text-[20px] text-[#000088] font-semibold">
                New World
                </h4>
                <span className="text-[14px] text-[#777777] font-medium">
                On- Demand Managed Service
                </span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <img src={TE.src} alt="" />
        </div>
      </div>
    </div>
  );
};

export default TransportExperience;
