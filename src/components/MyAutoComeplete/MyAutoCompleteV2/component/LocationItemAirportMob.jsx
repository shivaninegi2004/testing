import { getLocationLatLong } from "@/lib/api_calls/google_api_call";
import React from "react";
import { PiAirplaneTilt } from "react-icons/pi";

function transformLocationData(rawData) {
  return {
    primary_text: rawData.primary_text,
    secondary_text: rawData.secondary_text,
    place_id: rawData.place_id,
    types: rawData.types || [],
    terms: rawData.terms || [],
    city: rawData.city || "",
    state: rawData.state || "",
    country: rawData.country || "",
    isAirport: rawData.isAirport || false,
    success: true,
    latLong: {
      lat: rawData.lat,
      lng: rawData.long,
    },
    fieldType: "FROM",
  };
}

const LocationItemAirportMob = ({ onTapHandler, item }) => {
  const { isAirport, city, primary_text, airportCode } = item || {};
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
        className="flex align-baseline gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
        // onClick={(event) => {
        //   onTapHandler(item);
        // }}

        onClick={(e) => {
          e.stopPropagation();
          getLatlngHadler(item);
        }}
      >
        {/* FLIGHT ICON */}
        {isAirport && (
          <div className="me-1 pt-2">
            <PiAirplaneTilt className="text-[20px]" />
          </div>
        )}

        {/*  */}
        <div className="flex flex-col w-full">
          <span className="text-[14px] leading-[18px] font-normal inline-block">
            {item.city}
          </span>
          <span className="text-[12px] text-[#646464] leading-[18px] font-normal inline-block">
            {item?.primary_text}
          </span>
        </div>

        {/* AIRPORT CODE */}
        {isAirport && (
          <span className="text-[14px] text-[#464646] tracking-[1px] font-semibold">
            {item?.airportCode}
          </span>
        )}
      </div>
    </>
  );
};

export default LocationItemAirportMob;
