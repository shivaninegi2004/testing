import React, { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import {
  getLocationHandler,
  getLocationLatLong,
} from "@/lib/api_calls/google_api_call";
import "react-toastify/dist/ReactToastify.css";
import { PiAirplaneTilt } from "react-icons/pi";

const MyAutoComplete = ({
  onChange = null,
  setLatLong = null,
  closeHandler = null,
  placeholder = null,
  popularAirport = null,
  popularCities = null,
}) => {
  const [searchLocation, setSearchLocation] = useState("");
  const [location, setLocation] = useState([]);

  const getLocationOnType = async () => {
    const res = await getLocationHandler(searchLocation, false);
    const { result, success } = res?.data;
    if (success) {
      setLocation(result);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      if (searchLocation != "") {
        getLocationOnType();
      }
    }, 500);
    return () => clearTimeout(id);
  }, [searchLocation]);

  const handleClick = (event) => {
    event.stopPropagation();
    // Prevent the click event from propagating to the parent
  };

  const onLocationClickHandler = async (item) => {
    try {
      if (item.place_id) {
        let { data } = await getLocationLatLong(item);
        if (data.success) {
          const latLongWithName = {
            lat: data.latLong.lat,
            lng: data.latLong.lng,
            city: data.city,
            // stop: item,
            state: data.state,
            country: data.country,
          };

          setLatLong(latLongWithName);
        }
      }
    } catch (error) {
      console.log(error.toString());
    }
  };

  return (
    <>
      <div
        className="absolute w-[360px] top-[38%] left-[0px] z-[99] shadow-[0px_1px_6px_0px_#00000033]"
        onClick={handleClick}
      >
        <div className="w-full h-full bg-white rounded-[4px]">
          <div className="flex bg-white relative z-50 h-[44px] shadow-[0px_2px_3px_0px_#0000001A]  rounded-t-[4px]">
            <div className="w-[36px] flex justify-center items-center">
              <SearchIcon className="text-[16px]" />
            </div>
            <input
              type="text"
              autoFocus={true}
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="rounded-t-[4px] grow py-2 pe-2 text-[16px] font-medium text-[#4b4b4b] focus:outline-none  placeholder:text-[16px] placeholder:font-medium placeholder:text-[#6b6b6b]"
              placeholder={`${placeholder} ...`}
            />
          </div>
          <div className="flex flex-col gap-2 bg-white overflow-y-scroll h-[320px] w-full shadow-[0px_1px_2px_0px_#00000059] rounded-b-[4px]">
            {location.length > 0 && (
              <div className="">
                <span className="text-[#706f6f] text-[14px] font-bold ps-3 pt-2 uppercase pb-1">
                  Suggestions
                </span>
                {location.map((item, index) => {
                  return (
                    <div
                      className="flex gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
                      key={index}
                      onClick={(event) => {
                        onChange(item);
                        closeHandler(false);
                        onLocationClickHandler(item);
                      }}
                    >
                      <div>
                        {/* ICON IMG
                    <img src="" alt="" /> */}
                      </div>
                      <div className="flex flex-col w-full">
                        <span className="text-[14px] leading-[18px] font-normal inline-block">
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
                      className="flex gap-2 px-2 py-2 bg-white hover:bg-[#e4e4e4] transition-all cursor-pointer"
                      key={index}
                      onClick={(event) => {
                        onChange(item);
                        closeHandler(false);
                        onLocationClickHandler(item);
                      }}
                    >
                      <div>
                        {/* ICON IMG
                  <img src="" alt="" /> */}
                      </div>
                      <div className="flex flex-col w-full">
                        <span className="text-[14px] leading-[18px] font-normal inline-block">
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
    </>
  );
};

export default MyAutoComplete;
