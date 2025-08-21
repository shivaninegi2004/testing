"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import axiosInstance from "@/service/axiosInstance";
import Link from "next/link";
import PlaceToVisit from "@/section/PlaceToVisit/PlaceToVisit";

export const ThingsToDo = () => {
  const [allThingsToDo, setAllThingsToDo] = useState([]);
  useEffect(() => {
    const config = {
      method: "get",
      url: `${baseUrl}/global/app/v1/thingsToDo/getThingsToDo/India`,
      // headers: { Authorization: "Basic aGFyc2g6MTIz" },
    };
    axiosInstance
      .get("/global/app/v1/thingsToDo/getThingsToDo/India")
      .then((response) => {
        // console.log("----------------------------------",response.data.result);
        setAllThingsToDo(response.data.result);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);
  return (
    <div className="bg-white pt-[60px]">
      <Container>
        <div className="flex flex-col items-center gap-6 ">
          {allThingsToDo?.length > 0 && (
            <>
              <h2 className="text-[#0F0A34] text-[28px] font-semibold">
                Explore more on WTi
              </h2>
              <div className="w-full grid grid-cols-6 gap-3">
                {allThingsToDo?.map((item, i) => {
                  return item.isActive ? (
                    <React.Fragment key={i}>
                      {item.slug ? (
                        <Link href={`/travel-guide/${item.slug}`} key={i}>
                          <p className="flex gap-6 cursor-pointer items-center font-medium text-[14px]">
                            <span className="text-[#1C1C1C] line-clamp-1">
                              {item.title}
                            </span>
                          </p>
                        </Link>
                      ) : (
                        <p className="flex gap-6 cursor-pointer items-center font-medium text-[14px]">
                          <span className="text-[#1C1C1C] line-clamp-1">
                            {item.title}
                          </span>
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
        <div className="h-[1px] w-full block bg-[#999] opacity-20 my-5"></div>
        <PlaceToVisit />
      </Container>
    </div>
  );
};
