"use client";
import React, { useEffect, useState } from "react";
import CarImage from "../../assets/image/car_img.svg";
import Container from "@/components/Container/Container";
import axiosInstance from "@/service/axiosInstance";
import { baseUrl } from "@/baseUrl";

const OurFleets = () => {
  const [carData, setCarData] = useState([]);
  const imageType = [
    { type: "hatchback", name: "Hatchback", desc: "Hyundai I10 or similar" },
    { type: "suv", name: "SUV", desc: "Hyundai Verna, Swift Dzire Or Similar" },
    { type: "muv", name: "MUV", desc: "Toyota Innova Crysta" },
    {
      type: "sedan",
      name: "Sedan",
      desc: "Hyundai Verna, Swift Dzire Or Similar",
    },
  ];

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/inventory/getAllRouteCarImages`)
      .then((response) => {
        setCarData(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="bg-white py-16 my-6">
      <Container>
        <h2 className="font-bold text-[32px] text-[#000088] text-center pb-2">
          Meet Our Fleets
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-8">
          {carData.length &&
            carData.map((item, i) => {
              const imageUrl = item.imageUrl;
              let newCarName = "";
              if (item.carName.toLowerCase() == "unknown") {
                let arr = item.imageUrl.split("/");
                newCarName = arr[arr.length - 1].split(".")[0];
              }

              return (
                <>
                  <div
                    key={i}
                    className="flex flex-col gap-2 items-center justify-center w-3/12"
                  >
                    <div
                      className="flex justify-center w-[275px] h-[194px] px- py-"
                      key={i}
                    >
                      <img
                        src={baseUrl.baseUrl + imageUrl}
                        alt="corporate-car-rental"
                        className="w-full"
                      />
                    </div>
                    <h3 className="text-center text-[24px] text-[#000088] font-bold capitalize">
                      {item.carName.toLowerCase() == "unknown"
                        ? newCarName
                        : item.carName}
                    </h3>
                    <div className="px-8 text-center">
                      <span className="text-center text-[#505050] font-bold leading-[24px] capitalize">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </>
              );
            })}
        </div>
      </Container>
    </div>
  );
};

export default OurFleets;
