"use client";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import Container from "@/components/Container/Container";
import { baseUrl } from "@/baseUrl";
import { capitalizeWords } from "@/utils/commonFunction";

function replaceCityName(text, oldCity, newCity) {
  const regex = new RegExp(oldCity, "gi");
  return text.replace(regex, newCity);
}

const WhyBookAirportCabs = ({ city, tripType }) => {
  const [readMore, setReadMore] = useState(-1);
   const onReadMoreClick = (index) => {
     setReadMore(readMore == index ? -1 : index);
   };
  const [reasons, setReasons] = useState([]);
  const [heading, setHeading] = useState("");

  useEffect(() => {
    const defaultHeading = `Why Book Airport Cabs with WTi in Mumbai?`;
    const updatedHeading = replaceCityName(defaultHeading, "Mumbai", city);
    setHeading(updatedHeading);

    if (city && tripType) {
      axiosInstance
        .get(
          `/global/app/v1/whyBookWti/getAllWhyBookWtiContentOnTripType/${tripType}?location=${city}`,
          {
            headers: {
              Authorization: "Basic aGFyc2g6MTIz",
            },
          }
        )
        .then((response) => {
          setReasons(response.data.result || []);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [city, tripType]);

  return (
    <div className="bg-white pt-16 pb-[44px]">
      <Container>
        <div className="w-full px-[20px]">
          <h2 className="text-[#000088] text-2xl font-bold text-center mb-8">
            {/* {heading} */}
          Why{" "}
            {tripType == "AIRPORT"
              ? "Book Airport Cabs"
              : tripType == "OUTSTATION"
              ? "Book Outstation Cabs"
              : " Choose Car Rental"}{" "}
            with WTi in {capitalizeWords(city)}?
          </h2>
          <div className="grid grid-cols-4 gap-6">
            {reasons.map((reason, idx) => (
              <div key={idx} className="bg-white">
                <img
                  src={baseUrl.baseUrl + reason?.img}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-[#000088] text-base font-semibold mb-2">
                  {reason?.title}
                </h3>
                <p className="mt-2 text-[#333] text-sm">
                  {readMore != idx
                    ? String(reason.content).slice(0, 80) + "..."
                    : String(reason.content)}
                </p>
                <button
                  className="text-[#7878FF] text-[14px] font-normal underline mt-1"
                  onClick={() => onReadMoreClick(idx)}
                >
                  {readMore == idx ? "Read Less" : "Read more"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default WhyBookAirportCabs;
