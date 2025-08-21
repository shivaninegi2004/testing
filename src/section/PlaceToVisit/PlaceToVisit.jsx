"use client";
import { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import Container from "@/components/Container/Container";
import React from "react";
import Link from "next/link";

const PlaceToVisit = () => {
  const [placesToVisitArr, setPlacesToVisitArr] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/thingsToDo/getPlacesToDo/India`)
      .then((response) => {
        setPlacesToVisitArr(response.data?.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <>
      <Container>
        <div className="flex flex-col items-center gap-6 pb-[72px] ">
          {placesToVisitArr?.length > 0 && (
            <>
              <div className="w-full  grid grid-cols-6 gap-2">
                {placesToVisitArr?.map((item, i) => {
                  return item.isActive ? (
                    <React.Fragment key={i}>
                      {item.slug ? (
                        <Link
                          href={`/travel-guide/${item.slug}`}
                          key={i}
                        >
                          <p className="flex gap-6 cursor-pointer items-center font-medium text-[14px]">
                            <span className="text-[#1C1C1C] line-clamp-1">{item.title}</span>
                          </p>
                        </Link>
                      ) : (
                        <p
                          key={i}
                          className="flex gap-6 cursor-pointer items-center font-semib text-[14px]"
                        >
                          <span className="text-[#1C1C1C] line-clamp-1">{item.title}</span>
                        </p>
                      )}
                    </React.Fragment>
                  ) : (
                    <React.Fragment key={i}></React.Fragment>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </Container>
    </>
  );
};

export default PlaceToVisit;
