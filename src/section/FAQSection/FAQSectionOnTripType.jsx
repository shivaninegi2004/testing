"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
// import { FaqSection } from "@/components/FaqSection/FaqSection";
import { usePathname } from "next/navigation";
import { FaqCard } from "@/components/FaqSection/FaqCard";
import { useSelector } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";

const FAQSectionOnTripType = ({tripCode}) => {
  const [allFaq, setAllFaq] = useState([]);
  const homeRoute = usePathname();
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/faq/getAllFaq/${tripCode}`, // As per trip type
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    axiosInstance
      .get(`/global/app/v1/faq/getAllFaq/${tripCode}`)
      .then((response) => {
        // console.log(response.data)
        setAllFaq(response.data.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [tripCode]);
  // Calculate the middle index to divide the array
  const middleIndex = Math.ceil(allFaq?.length / 2);

  // Divide the array into two parts
  const firstPart = allFaq?.slice(0, middleIndex);
  const secondPart = allFaq?.slice(middleIndex);
  // console.log(color)
  return (
    <div className={homeRoute == "/" ? "py-14" : "py-5"}>
      <Container>
        <div
          className={`${
            homeRoute == "/" && "bg-[#F7F7FB] "
          } p-10 rounded-[8px]`}
        >
          {allFaq.length > 0 ? (
            <div className="flex flex-col gap-10 ">
              <div>
                <h2 className="font-bold text-[24px] text-[#130B50] text-center">
                  Frequently Asked Questions (FAQ’s)
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-8 items-start p-0">
                <div className="grid grid-cols-1 gap-4">
                  {firstPart?.map((ele, i) => {
                    return (
                      <div key={i} className="p-0">
                        <FaqCard ele={ele} />
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {secondPart?.map((ele, i) => {
                    return (
                      <div key={i}>
                        <FaqCard ele={ele} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
      </Container>
    </div>
  );
};

export default FAQSectionOnTripType;
