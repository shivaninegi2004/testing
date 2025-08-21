import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import OneWayEngineMobV2 from "./OneWayEngineMobV2";
import RoundTripEngineMobV2 from "./RoundTripEngineMobV2";
import { useRouter } from "next/navigation";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const OutStationMobV2 = ({ outStationOption }) => {
  const [selectedOutStation, setSelectedOutStation] = useState(null);
  const pathname = usePathname();
  const route = useRouter();
    const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT

  useEffect(() => {
    if (pathname == "/outstation-cabs") {
      setSelectedOutStation(outStationOption[0]);
    } else if (pathname == "/outstation-roundtrip") {
      setSelectedOutStation(outStationOption[1]);
    }
  }, [pathname]);

  return (
    <>
      <div className="relative bg-white rounded-[14px] shadow-[0px_3px_12px_0px_#5A5A5A1F]">
        <div className="px-3 pt-4">
          <div className="flex w-full gap-2 items-center py-3 px-4 bg-[#f0f0f0] border border-[#E9E9FF] mb-2 rounded-[8px]">
            <span className="text-[14px] text-[#6e6e6e] font-normal leading-4">
              Select
            </span>
            {outStationOption.map((item, index) => (
              <button
                key={index}
                className={`p-1 px-2 text-[14px] border font-medium ${
                  selectedOutStation?.to == item?.to ? isTravelAgent 
                    ? "text-[#0075FF]  border-[#0075FF]" : "text-[#7878FF]  border-[#7878FF]"
                    : "text-[#B1B1B1]   border-[#B1B1B1]"
                }  rounded-[4px]`}
                // className={`p-1 px-2 text-[14px] border font-medium ${
                //   selectedOutStation?.to == item?.to 
                //     ? "text-[#7878FF]  border-[#7878FF]"
                //     : "text-[#B1B1B1]   border-[#B1B1B1]"
                // }  rounded-[4px]`}
                onClick={() => {
                  route.push(item?.to);
                  setSelectedOutStation(item);
                }}
              >
                {item.text}
              </button>
            ))}
          </div>
        </div>
        {selectedOutStation?.to == "outstation-cabs" ? (
          <OneWayEngineMobV2 />
        ) : selectedOutStation?.to == "outstation-roundtrip" ? (
          <RoundTripEngineMobV2 />
        ) : (
          <></>
        )}
      </div>
    </>
  );
};

export default OutStationMobV2;
