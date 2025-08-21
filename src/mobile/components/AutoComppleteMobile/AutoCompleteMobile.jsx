import {
  getLocationHandler,
  getLocationLatLong,
} from "@/lib/api_calls/google_api_call";
import { Modal } from "@mui/material";
import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { PiAirplaneTilt } from "react-icons/pi";

let autoCompleteMobileModalStyle = {
  border: "none",
};

const arr = [
  {
    primary_text: "Agra, Uttar Pradesh, India",
    secondary_text: "Uttar Pradesh, India",
  },
  {
    primary_text:
      "Agra Cantt Railway Station, Agra Cantt, Idgah Colony, Agra, Uttar Pradesh, India",
    secondary_text: "Agra Cantt, Idgah Colony, Agra, Uttar Pradesh, India",
  },
  {
    primary_text:
      "Agra - Lucknow Expressway, Khargua, Deeg, Uttar Pradesh, India",
    secondary_text: "Khargua, Deeg, Uttar Pradesh, India",
  },
  {
    primary_text: "Agra Fort, Agra Fort, Rakabganj, Agra, Uttar Pradesh, India",
    secondary_text: "Agra Fort, Rakabganj, Agra, Uttar Pradesh, India",
  },
  {
    primary_text: "Agra Airport, Uttar Pradesh, India",
    secondary_text: "Uttar Pradesh, India",
  },
];

const AutoCompleteMobile = (props) => {
  const {
    placeholder,
    onChange,
    closeHandler,
    setLatLong,
    isIntermediate,
    popularAirport,
    popularCities,
  } = props;
  const [searchLocation, setSearchLocation] = useState("");
  const [location, setLocation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getLocationOnType = async () => {
    const res = await getLocationHandler(searchLocation, false);
    // console.log(res, "res");
    const { result, success } = res?.data;
    // console.log(result)

    if (success) {
      setLocation(result);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      if (searchLocation != "") {
        getLocationOnType();
      }
    }, 1000);
    return () => clearTimeout(id);
  }, [searchLocation]);

  const handleClick = (event) => {
    event.stopPropagation();
    // Prevent the click event from propagating to the parent
  };

  const onLocationClickHandler = async (item) => {
    try {
      // closeHandler(false);
      if (item.place_id) {
        let { data } = await getLocationLatLong(item);
        if (data.success) {
          const latLongWithName = {
            lat: data.latLong.lat,
            lng: data.latLong.lng,
            city: data.city,
            stop: item,
            state: data.state,
            country: data.country,
          };
          setLatLong(latLongWithName);
        }
        if (isIntermediate) {

        } else {
          if (data.success) {
            const latLongWithName = {
              lat: data.latLong.lat,
              lng: data.latLong.lng,
              city: data.city,
              state: data.state,
              country: data.country,
            };
            // console.log(latLongWithName, "latLongWithName");
            setLatLong(latLongWithName);
          }
        }
      } else {
        // console.log("Place Id Not Found ");
      }
    } catch (error) {
      console.log("Server Error");
      console.log(error.toString());
    }
  };

  return (
    <>
      <Modal
        open={true}
        onClose={() => closeHandler()}
        style={autoCompleteMobileModalStyle}
      >
        <div className="w-full bg-[#EDEDF3] px-3 py-4 h-full">
          <div className="flex flex-col gap-3 w-full">
            <button
              className="text-[24px]"
              onClick={() => {
                closeHandler();
              }}
            >
              <IoArrowBack />
            </button>
            <div className="flex flex-col gap-1 py-3 px-4 border bg-[#fff] border-[#E9E9FF] rounded-[8px]">
              <span className="text-[#656565] text-[14px] font-bold leading-3">
                {/* From */}
                {placeholder}
              </span>
              <input
                type="text"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="text-[#585858] text-[16px] py-2 leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
                placeholder={`Enter ${placeholder} up location`}
                autoFocus={true}
              />
            </div>
            <div className="flex flex-col w-full gap-4 bg-white rounded-[12px] pt-6 pb-4">
              <div className="flex flex-col h-[360px] overflow-y-scroll">
                {location.length > 0 && (
                  <div className="">
                    <h3 className="text-[#706f6f] text-[14px] font-bold ps-3 pt-2 uppercase pb-1">
                      Suggestions
                    </h3>
                    {location.map((item, index) => {
                      return (
                        <div
                          className="flex items-center gap-2 border-t py-3 hover:bg-[#d4d4d4] border-[#DFDFDF] px-3"
                          onClick={() => {
                            onChange(item);
                            closeHandler();
                            onLocationClickHandler(item);
                          }}
                          key={index}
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
                      );
                    })}
                  </div>
                )}

                {popularCities?.length > 0 && (
                  <div className="flex flex-col w-full">
                    <span className="text-[#706f6f] text-[14px] font-bold ps-3 pt-2 uppercase pb-1">
                      Popular Cities
                    </span>
                    {popularCities?.flat(Infinity).map((item, index) => {
                      return (
                        <div
                          className="flex align-baseline gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
                          key={index}
                          onClick={(event) => {
                            onChange(item);
                            closeHandler(false);
                            onLocationClickHandler(item);
                          }}
                        >
                          <div className="flex  px-2 flex-col w-full">
                            {/* <span className="text-[14px] leading-[18px] font-normal inline-block">
                              {item.primary_text}
                            </span> */}
                            <span className="text-[12px] text-[#646464] leading-[18px] font-normal inline-block">
                              {item.primary_text}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {popularAirport?.length > 0 && (
                  <div className="flex flex-col w-full">
                    <span className="text-[#706f6f] text-[14px] font-bold ps-3 pt-2 uppercase pb-1">
                      Popular Airport
                    </span>
                    {popularAirport?.flat(Infinity).map((item, index) => {
                      return (
                        <div
                          className="flex align-baseline gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
                          key={index}
                          onClick={(event) => {
                            onChange(item);
                            closeHandler(false);
                            onLocationClickHandler(item);
                          }}
                        >
                          <div className="me-1 pt-2">
                            {/* ICON IMG */}
                            {/* <Image  src={AirportAutoCompleteIcon.src} width={24} height={24}  alt="image" /> */}
                            <PiAirplaneTilt className="text-[20px]" />
                          </div>
                          <div className="flex flex-col w-full">
                            <span className="text-[14px] leading-[18px] font-normal inline-block">
                              {/* {item.primary_text} */}
                              {item.city}
                            </span>
                            <span className="text-[12px] text-[#646464] leading-[18px] font-normal inline-block">
                              {item.primary_text}
                            </span>
                          </div>
                          <span className="text-[14px] text-[#464646] tracking-[1px] font-semibold">
                            {item?.airportCode}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AutoCompleteMobile;
