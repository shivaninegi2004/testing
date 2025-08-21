import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import { Tooltip } from "@mui/material";
import React from "react";

const splitStr = (str) => {
  return str.split(" ");
};

function removeCommas(str) {
  return str.replace(/,/g, "");
}

const SearchQueryTitleV2 = ({ userType, tripCode, source, destination }) => {
  
  const isTraveAgent = userType === userTypeMap.TRAVEL_AGENT;
  const addExtractTwoWords = (str) => {
    const tempArr = splitStr(removeCommas(str));
    if (tempArr.length > 1) {
      return `${tempArr[0]} ${tempArr[1]}`;
    } else {
      return `${tempArr[0]}`;
    }
  };

  let searchQueryTitleStr = source?.sourceTitle;

  if (tripCode != searchEngineMap.HOURLY_RENTAl) {
    searchQueryTitleStr += " to " + destination?.destinationTitle;
  }
  return (
    <>
      <Tooltip title={searchQueryTitleStr}>
        <h3
          className={`${
            isTraveAgent ? "text-[#333333] " : "text-[#000088] "
          } text-[24px] leading-[24px] font-semibold mb-3`}
        >
          {/* {splitAndJoinStr()}     */}
          <span className="capitalize">
            {addExtractTwoWords(source?.sourceTitle)}
          </span>{" "}
          {tripCode != searchEngineMap.HOURLY_RENTAl && (
            <>
              to{" "}
              <span className="capitalize">
                {" "}
                {addExtractTwoWords(destination?.destinationTitle)}
              </span>{" "}
            </>
          )}
          Cabs
          {/* <span className="capitalize"> {source?.sourceCity}</span> to{" "}
          <span className="capitalize"> {destination?.destinationCity}</span> Cabs */}
        </h3>
      </Tooltip>
    </>
  );
};

export default SearchQueryTitleV2;
