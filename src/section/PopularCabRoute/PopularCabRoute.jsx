"use client";
import Container from "@/components/Container/Container";
import React, { useState, useEffect } from "react";
import PuneCabs from "../../assets/image/PuneCabs.png";
import MumbaiCabs from "../../assets/image/MumbaiCabs.png";
import DelhiCabs from "../../assets/image/DelhiCabs.png";
import KolkataCabs from "../../assets/image/KolkataCabs.png";
import ChennaiCabs from "../../assets/image/ChennaiCabs.png";
import HyderabadCabs from "../../assets/image/HyderabadCabs.png";
import AhmedabadCabs from "../../assets/image/AhmedabadCabs.png";
import BangaloreCabs from "../../assets/image/BangaloreCabs.png";
import GoaCabs from "../../assets/image/GoaCabs.png";
import Polygon from "../../assets/image/Polygon.svg";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import axiosInstance from "@/service/axiosInstance";
import { useSelector } from "react-redux";
import PackageIcon from "@/assets/image/packages3.svg";
import Link from "next/link";

const PopularCabRoute = () => {

  const [allPopularOutRoutes, setAllPopularOutRoutes] = useState([]);
  const [allPopularRoutes, setAllPopularRoutes] = useState([]);
  const tripCode = useSelector((store) => store.tripReducer.tripCode);
  const [packages, setPackages] = useState([]);
  const [pageRoutes, setPageRoutes] = useState("airport-cabs");
  // console.log(tripCode);
  useEffect(() => {
    // console.log('tripCode', typeof tripCode, tripCode)

    if (tripCode == "2") {
      setPageRoutes("airport-cabs");
    } else if (tripCode == 3) {
      setPageRoutes("car-rental");
    } else if (tripCode == 1 || tripCode == 0) {
      setPageRoutes("outstation-cabs");
    }

    if (tripCode == 3) {
      axiosInstance
        .get("/global/app/v1/inventory/getAllPackages")
        .then((res) => {
          setPackages(res.data?.data);
          // console.log(res.data.data);
        })
        .catch((error) => {
          console.log(error, "error");
        });
    } else if (tripCode == 0 || tripCode == 1) {
      axiosInstance
        .get(`/global/app/v1/popularRoute/getPopularRouteOnTripCode/india/0`)
        .then((response) => {
          setAllPopularOutRoutes(response?.data);
          // console.log(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      axiosInstance
        .get(
          `/global/app/v1/popularRoute/getPopularRouteOnTripCode/india/${tripCode}`
        )
        .then((response) => {
          setAllPopularRoutes(response?.data);
          // console.log(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [tripCode]);


  return (
    <>
      <Container>
        <div
          className={
            tripCode == 3
              ? "w-full flex flex-col items-center my-[60px] gap-6 px-6 bg-[#E9E9F5] py-[60px]"
              : "w-full flex flex-col items-center my-[60px] gap-6"
          }
        >
          <h2 className="text-[#000088] text-[28px] font-semibold">
            {/* Popular {tripCode == 3 ? "Cab Packages" : "Cab Routes"} */}
            Popular{" "}
            {tripCode == 3
              ? "Cab Packages"
              : tripCode == 2
              ? "Airport Cabs"
              : tripCode == 1
              ? "Outstation Cabs"
              : "Outstation Cabs"}
          </h2>

          <div className="w-full grid grid-cols-3 gap-6 mt-3">
            {tripCode == 3 ? (
              <>
                {packages
                  ?.sort((a, b) => a.hours - b.hours)
                  ?.map((item, i) => {
                    return (
                      <div
                        className="w-[360px] bg-white h-[68px] rounded-[60px] flex items-center p-[10px] gap-10"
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
              </>
            ) : tripCode == 2 ? (
              <>
                {allPopularRoutes &&
                  allPopularRoutes?.map((item, index) => {
                    return (
                      <div
                        className="flex gap-3 items-center bg-white rounded-[12px] h-[76px]"
                        key={index}
                      >
                        <img
                          src={baseUrl.baseUrl + item.imageUrl}
                          alt=""
                          className="h-[76px] w-[76px] object-cover rounded-[12px]"
                        />
                        <div>
                          {item.slug ? (
                            <Link href={`/${item.slug}/${pageRoutes}`}>
                              <h4 className="max-sm:pl-1 cursor-pointer text-[#373737] text-[18px] font-medium font-lato capitalize">
                                {item.cityName}
                              </h4>
                            </Link>
                          ) : (
                            <h4 className="max-sm:pl-1 cursor-pointer text-[#373737] text-[18px] font-medium font-lato capitalize">
                              {item.cityName}
                            </h4>
                          )}

                          <p className="flex gap-1 text-[#7E7E7E] text-[14px] font-normal font-lato ">
                            To:
                            {item.routes?.map((city, index) => {
                              return (
                                <span
                                  key={index}
                                  className="flex text-[14px] items-center text-[#7878FF] whitespace-nowrap font-normal font-lato"
                                >
                                  <img
                                    src={Polygon.src}
                                    alt=""
                                    className="px-[2px] max-sm:hidden h-[6px] "
                                  />
                                  {city.toCity}
                                </span>
                              );
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
              </>
            ) : (
              <>
                {allPopularOutRoutes.map((item, index) => {
                  return (
                    <div
                      className="flex gap-3 items-center bg-white rounded-[12px] h-[76px]"
                      key={index}
                    >
                      <img
                        src={baseUrl.baseUrl + item.imageUrl}
                        alt=""
                        className="h-[76px] w-[76px] object-cover rounded-[12px]"
                      />
                      <div>
                        {item.slug ? (
                          <Link href={`/${item.slug}/${pageRoutes}`}>
                            <h4 className="max-sm:pl-1 cursor-pointer text-[#373737] text-[18px] font-medium font-lato capitalize">
                              {item.cityName}
                            </h4>
                          </Link>
                        ) : (
                          <h4 className="max-sm:pl-1 cursor-pointer text-[#373737] text-[18px] font-medium font-lato capitalize">
                            {item.cityName}
                          </h4>
                        )}

                        <p className="flex gap-1 text-[#7E7E7E] text-[14px] font-normal font-lato ">
                          To:
                          {item.routes?.map((city, index) => {
                            return (
                              <span
                                key={index}
                                className="flex text-[14px] items-center text-[#7878FF] whitespace-nowrap font-normal font-lato"
                              >
                                <img
                                  src={Polygon.src}
                                  alt=""
                                  className="px-[2px] max-sm:hidden h-[6px] "
                                />
                                {city.toCity}
                              </span>
                            );
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </Container>
    </>
  );
};



export default PopularCabRoute;


