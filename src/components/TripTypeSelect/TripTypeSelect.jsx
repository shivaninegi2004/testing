import React from "react";
import { searchEngineMap } from "../../utils/searchEngineMap";
import { splitAndJoinStr } from "@/utils/util";

// const tripTypeSelectOption = [
//   "Airport",
//   "Outstation One-way",
//   "Outstation Round-trip",
//   "Hourly Rental",
// ];

const TripTypeSelect = (props) => {
  const { onClick } = props;
  return (
    <div className="bg-[#fafafa] px-2 py-1 w-full overflow-scroll shadow-[1px_1px_1px_1px_#e9e9e9]">
      {Object.keys(searchEngineMap).map((tripname, index) => {
        return (
          <div
            className={` py-2 px-2 bg-[#fafafa] hover:bg-[#dcdcdc] border-b ${
              index == Object.keys(searchEngineMap) - 1
                ? "border-transparent"
                : "border-[#d8d8d8]"
            } cursor-pointer`}
            key={index}
            onClick={(e) => {
              onClick(searchEngineMap[tripname]);
            }}
          >
            <span className="text-[16px] text-[#474747] font-medium whitespace-nowrap">
              {/* {tripname} */}

              {splitAndJoinStr(tripname , "_" , " ")}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default TripTypeSelect;
