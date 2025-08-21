"use client";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { useSelector } from "react-redux";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PackageIcon from "@/assets/image/packages3.svg";

function replaceCityName(text, oldCity, newCity) {
  const regex = new RegExp(oldCity, "gi");
  return text.replace(regex, newCity);
}

const CabServicesHourlyRental = ({ city }) => {
  const [result, setResult] = useState({ items: [] });
  const [secondResult, setSecondResult] = useState({ items: [] });
  const [thirdResult, setThirdResult] = useState({ items: [] });
  const tripCode = useSelector((store) => store.tripReducer.tripCode);
  const [packages, setPackages] = useState([]);
  useEffect(() => {
    // First API call
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAvailableCitiesFromTo/${city}/FROM/LOCAL_RENTAL`,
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
        `/global/app/v1/locationPages/getAvailableCitiesFromTo/${city}/TO/LOCAL_RENTAL`,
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
    axiosInstance
      .get("/global/app/v1/inventory/getAllPackages")
      .then((res) => {
        setPackages(res.data?.data); 
      })
      .catch((error) => {
        console.error("Error fetching packages:", error); 
      });
  }, [tripCode]);

  return (
    <div className="bg-[#ededf3]">
      <div className="px-8 pt-[60px] mb-[60px]">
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
                    <Link href={`/hourly-rental/${item.toSlug}`}>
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
                        <Link href={`/hourly-rental/${item.toSlug}`}>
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
        <div className="pb-[60px] bg-[#fff] p-[40px] rounded-xl">
          <h2 className="text-center text-[#000088] text-[28px] font-semibold pb-[20px]">
            Popular Cab Packages
          </h2>
          <div className="w-full grid grid-cols-3 gap-6 mt-3">
            {packages
              ?.sort((a, b) => a.hours - b.hours)
              ?.map((item, i) => {
                return (
                  <div
                    className="bg-white rounded-[60px] flex items-center p-[10px] gap-10"
                    key={i}
                  >
                    <div className="h-[48px] w-[48px] rounded-full bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] pt-1 pl-1 ">
                      <img
                        src={PackageIcon.src}
                        alt=""
                        className="w-[36px] h-[36px]"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#7878FF] text-[28px] font-extrabold">
                        {item.hours}
                      </span>
                      <span className="text-[#696969] text-[20px] font-medium pt-2">
                        Hours
                      </span>
                      <span className="text-[#7878FF] text-[28px] font-extrabold">
                        {item.kilometers}
                      </span>
                      <span className="text-[#696969] text-[20px] font-medium pt-2">
                        Kms
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CabServicesHourlyRental;
