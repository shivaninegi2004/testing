"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
// import { FaqSection } from "@/components/FaqSection/FaqSection";
import { usePathname } from "next/navigation";
import { FaqCard } from "@/components/FaqSection/FaqCard";
import { useSelector } from "react-redux";
import axiosInstance from "@/service/axiosInstance";

const FAQSection = () => {
  const [allFaq, setAllFaq] = useState([]);
  const tripCode = useSelector((store) => store.tripReducer.tripCode);
  const homeRoute = usePathname();

  const [isClient, setIsClient] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    setIsClient(true);
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  useEffect(() => {
    if (tripCode == 0 || tripCode == 1) {
      axiosInstance
        .get(`/global/app/v1/faq/getAllFaq/0`)
        .then((response) => {
          // console.log(response.data)
          setAllFaq([
            ...response.data.result.filter((ele) => ele.isActive == true),
          ]);
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      axiosInstance
        .get(`/global/app/v1/faq/getAllFaq/${tripCode}`)
        .then((response) => {
          // console.log(response.data)
          setAllFaq([
            ...response.data.result.filter((ele) => ele.isActive == true),
          ]);
        })
        .catch((error) => {
          console.log(error);
        });
    }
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
          className={`${homeRoute == "/" && "bg-[#F7F7FB]"} ${
            windowDimensions.width < 1200 ? "py-4" : "p-10"
          }  rounded-[8px]`}
        >
          {allFaq.length > 0 ? (
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="font-bold text-[24px] text-[#130B50] text-center">
                  Frequently Asked Questions (FAQ’s)
                </h3>
              </div>
              <div
                className={`grid ${
                  windowDimensions.width < 1200 ? "grid-cols-1" : "grid-cols-2"
                }  gap-8 items-start p-0`}
              >
                <div className="">
                  {firstPart?.map((ele, i) => {
                    return (
                      <React.Fragment key={i}>
                        {ele.isActive && (
                          <div>
                            <FaqCard ele={ele} />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
                <div className="">
                  {secondPart?.map((ele, i) => {
                    return (
                      <React.Fragment key={i}>
                        {ele.isActive && (
                          <div key={i}>
                            <FaqCard ele={ele} />
                          </div>
                        )}
                      </React.Fragment>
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

export default FAQSection;
