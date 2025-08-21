import { getLocationLatLong } from "@/lib/api_calls/google_api_call";
import React from "react";

const SuggestionLocationItem = ({ item, onTapHandler, fieldType }) => {
  const { primary_text } = item || {};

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
        onTapHandler({ ...item, ...data, fieldType });
      }
    } catch (error) {
      console.log(error, "getLatlngHadler");
    }
  };

  return (
    <>
      <div
        className="flex gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
        onClick={(event) => {
          getLatlngHadler(item);
        }}
      >
        <span className="text-[14px] leading-[18px] font-normal inline-block">
          {primary_text}
        </span>
      </div>
    </>
  );
};

export default SuggestionLocationItem;
