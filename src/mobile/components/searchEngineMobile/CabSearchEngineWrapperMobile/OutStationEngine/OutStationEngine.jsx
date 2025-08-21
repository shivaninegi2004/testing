import React, { useEffect, useState } from "react";
import OutStationOneWayMobile from "./OutStationOneWayMobile";
import OutStationTwoWayMobile from "./OutStationTwoWayMobile";
import { usePathname, useRouter } from "next/navigation";

const OutStationEngineMap = {};

const OutStationEngine = ({ outStationOption }) => {
  const [selectedOutStation, setSelectedOutStation] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname == "/outstation-cabs") {
      setSelectedOutStation(outStationOption[0]);
    } else if (pathname == "/outstation-roundtrip") {
      setSelectedOutStation(outStationOption[1]);
    }
  }, [pathname]);

  const route = useRouter();

  return (
    <div className="pt-5 pb-14 relative px-3 bg-white rounded-[14px] shadow-[0px_3px_12px_0px_#5A5A5A1F]">
      <div className="flex w-full gap-2 items-center py-3 px-4 bg-[#f0f0f0] border border-[#E9E9FF] mb-2 rounded-[8px]">
        <span className="text-[14px] text-[#6e6e6e] font-normal leading-4">
          Select
        </span>
        {outStationOption.map((item, index) => (
          <button
            key={index}
            className={`p-1 px-2 text-[14px] border font-medium ${
              selectedOutStation?.to == item?.to
                ? "text-[#7878FF]  border-[#7878FF]"
                : "text-[#B1B1B1]   border-[#B1B1B1]"
            }  rounded-[4px]`}
            onClick={() => {
              route.push(item?.to);
              setSelectedOutStation(item);
            }}
          >
            {item.text}
          </button>
        ))}
      </div>
      {selectedOutStation?.to == "outstation-cabs" ? (
        <OutStationOneWayMobile />
      ) : selectedOutStation?.to == "outstation-roundtrip" ? (
        <OutStationTwoWayMobile />
      ) : (
        <></>
      )}
    </div>
  );
};

export default OutStationEngine;
