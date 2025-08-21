"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import axiosInstance from "@/lib/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

const CountryInfo = ({ slug }) => {
  const [content, setContent] = useState({});
  const [info, setInfo] = useState({});
  const [visitInfo, setVisitInfo] = useState([]);
  const [temperatureUnit, setTemperatureUnit] = useState("summer");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    if (slug) {
      axiosInstance
        .get(`/global/app/v1/countryPages/getCountryPagesContentOnCountry/${slug}`)
        .then((response) => {
          dispatch(hideLoader());
          const data = response.data?.result;
          setContent(data?.contentOne || {});
          setInfo(data?.info || {});
          setVisitInfo(data?.info?.bestTimeToVisit || []);
        })
        .catch((err) => {
          console.error(err);
          dispatch(hideLoader());
        });
    }
  }, [slug]);

  return (
    <Container>
      <div className="py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-[#000088] mb-4">{content?.title}</h1>
            {content?.desc?.map((item, index) => (
              <div key={index}>
                <p className="text-lg text-[#484848] leading-7 mb-6">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-bold text-[#000088] mb-4">General Information</h2>
            <div className="grid grid-cols-3 gap-4">
              {info?.generalInfo?.timezone && (
                <div>
                  <h3 className="text-sm text-gray-700">Time Zone</h3>
                  <p className="font-bold text-[#3B3B3B]">{info?.generalInfo?.timezone?.time}</p>
                  {/* <p className="text-sm text-[#3B3B3B]">{info?.generalInfo?.timezone?.difference}</p> */}
                </div>
              )}
              {info?.generalInfo?.currencyInfo && (
                <div>
                  <h3 className="text-sm text-gray-700">Currency</h3>
                  <p className="font-bold text-[#3B3B3B]">{info?.generalInfo?.currencyInfo?.currencyName}</p>
                  {/* <p className="text-sm text-[#3B3B3B]">{info?.generalInfo?.currencyInfo?.conversion}</p> */}
                </div>
              )}
              {info?.generalInfo?.languageInfo && (
                <div>
                  <h3 className="text-sm text-gray-700">Languages</h3>
                  <p className="font-bold text-[#3B3B3B]">{info?.generalInfo?.languageInfo}</p>
                </div>
              )}
            </div>

            {/* Local Weather */}
            {/* <hr className="border-b mt-[12px]" /> */}
            {/* <div className="mb-6 mt-[18px]">
              <div className="flex items-center gap-[10px] mb-4">
                <h3 className="font-semibold text-[16px] text-[#000088]">Local Weather</h3>
                <button
                  onClick={() => setTemperatureUnit("summer")}
                  className={`px-[10px] h-[24px] rounded-md text-[14px] ${
                    temperatureUnit === "summer" ? "bg-[#E8E8FF] text-[#5F5FEA]" : "text-[#6A6A6A]"
                  }`}
                >
                  Summer
                </button>
                <button
                  onClick={() => setTemperatureUnit("winter")}
                  className={`px-[10px] h-[24px] rounded-md text-[14px] ${
                    temperatureUnit === "winter" ? "bg-[#E8E8FF] text-[#5F5FEA]" : "text-[#6A6A6A]"
                  }`}
                >
                  Winter
                </button>
              </div>

              <div className="grid grid-cols-3 gap-10">
                {temperatureUnit === "summer" && info?.localWeather?.celcius && (
                  <div className="text-[#3B3B3B] text-[14px]">
                    <p>{info?.localWeather?.celcius?.period}</p>
                    <div className="flex text-[14px] font-bold gap-3">
                      <p className="flex gap-2">{info?.localWeather?.celcius?.degree[0]?.split("-").map((ele, index) => (
                          <span key={index}>{ele}° C</span>
                        ))}</p>
                    </div>
                  </div>
                )}
                {temperatureUnit === "winter" && info?.localWeather?.winter && (
                  <div className="text-[#3B3B3B] text-[14px]">
                    <p>{info?.localWeather?.winter?.period}</p>
                    <div className="flex text-[14px] font-bold gap-3">
                      <p className="flex gap-2">
                        {info?.localWeather?.winter?.degree[0]?.split("-").map((ele, index) => (
                          <span key={index}>{ele}° F</span>
                        ))}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div> */}

            {/* Best Time to Visit */}
            <hr className="border-b my-4" />
            <h3 className="font-bold text-[#000088] mb-4">Best Time To Visit</h3>
            <ul className="space-y-2">
              {visitInfo.map((visit, index) => (
                <li key={index} className="text-[#3B3B3B] text-[14px]">
                  <span className="font-bold">{visit?.period}:</span> {visit?.place}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default CountryInfo;
