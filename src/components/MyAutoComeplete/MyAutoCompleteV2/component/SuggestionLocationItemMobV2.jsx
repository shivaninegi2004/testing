import { getLocationLatLong } from "@/lib/api_calls/google_api_call";
import React from "react";

const SuggestionLocationItemMobV2 = ({ onTapHandler, item }) => {
  const getLatlngHadler = async (item) => {
    // IF PLACE ID IS FALSY
    if (item.place_id == null || item.place_id == undefined) {
      console.log("Error place_id not found");
      return;
    }
    try {
      const res = await getLocationLatLong(item);
      const { data, status } = res || {};
      if (status === 200) {
        onTapHandler({ ...item, ...data });
      }
    } catch (error) {
      console.log(error, "getLatlngHadler");
    }
  };
  return (
    <>
      <div
        className="flex items-center gap-2 border-t py-3 hover:bg-[#d4d4d4] border-[#DFDFDF] px-3"
        onClick={(e) => {
          e.stopPropagation();
          getLatlngHadler(item);
        }}
      >
        <div className="flex px-2 flex-col w-full">
          <span className="text-[14px] leading-[18px] font-normal inline-block">
            {/* {item.primary_text} */}
            {item.city}
          </span>
          <span className="text-[12px] text-[#646464] leading-[18px] font-normal inline-block">
            {item.primary_text}
          </span>
        </div>
      </div>
    </>
  );
};

export default SuggestionLocationItemMobV2;
