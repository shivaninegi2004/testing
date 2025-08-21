"use client";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { useSelector } from "react-redux";
import Link from "next/link";
import { usePathname } from "next/navigation";

function replaceCityName(text, oldCity, newCity) {
  const regex = new RegExp(oldCity, "gi");
  return text.replace(regex, newCity);
}

const CabServicesOutstation = ({ city }) => {
  const [result, setResult] = useState({ items: [] });
  const [secondResult, setSecondResult] = useState({ items: [] });
  const tripCode = useSelector((store) => store.tripReducer.tripCode);

  useEffect(() => {
    // First API call
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAvailableCitiesFromTo/${city}/FROM/OUTSTATION`,
        {
          headers: {
            Authorization: "Basic aGFyc2g6MTIz",
          },
        }
      )
      .then((response) => {
        setResult({
          items: response.data.result,
        });
      })
      .catch((error) => {
        console.log(error);
      });

    // Second API call
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAvailableCitiesFromTo/${city}/TO/OUTSTATION`,
        {
          headers: {
            Authorization: "Basic aGFyc2g6MTIz",
          },
        }
      )
      .then((response) => {
        setSecondResult({
          items: response.data.result,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  }, [tripCode]);

  return (
    <div className="bg-[#ededf3]">
      <div className="px-8 pt-[60px]">
        {/* First Heading */}
        {result.items.length > 0 && (
          <div className="bg-[#fff] pt-[40px] px-[40px] mb-[60px] rounded-xl pb-[60px]">
            <h2 className="text-xl font-bold mb-[40px] text-center text-[#000088] capitalize">
              {`Cabs Service from ${city}`}
            </h2>
            <div className="grid grid-cols-4 gap-2 pb-[40px]">
              {result.items.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center cursor-pointer text-[14px] text-[#6B6B6B] font-normal mb-2"
                >
                  <div className="w-[6px] h-[6px] rounded-[50%] bg-[#6B6B6B]"></div>

                  {item.toSlug ? (
                    <Link href={`/outstation-cabs/${item.toSlug}`}>
                      <span className="ms-3 text-[14px] text-[#333333]">
                        {item?.mainText}
                      </span>
                    </Link>
                  ) : (
                    <p>
                      <span className="ms-3 text-[14px] text-[#333333]">
                        {item?.mainText}
                      </span>
                    </p>
                  )}
                </li>
              ))}
            </div>
            <hr />
            {/* Second Heading */}
            {secondResult.items.length > 0 && (
              <>
                <h2 className="mt-[28px] text-xl font-bold mb-[40px] text-center text-[#000088] capitalize">
                  {`Cabs Service To ${city}`}
                </h2>
                <div className="grid grid-cols-4 gap-2">
                  {secondResult.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center cursor-pointer text-[14px] text-[#6B6B6B] font-normal mb-2"
                    >
                      <div className="w-[6px] h-[6px] rounded-[50%] bg-[#6B6B6B]"></div>

                      {item.toSlug ? (
                        <Link href={`/outstation-cabs/${item.toSlug}`}>
                          <span className="ms-3 text-[14px] text-[#333333]">
                            {item?.mainText}
                          </span>
                        </Link>
                      ) : (
                        <p>
                          <span className="ms-3 text-[14px] text-[#333333]">
                            {item?.mainText}
                          </span>
                        </p>
                      )}
                    </li>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CabServicesOutstation;
