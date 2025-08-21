"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";

const ThingsToDo = () => {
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
    <div className="bg-white py-14">
      <Container>
        <div className="flex flex-col items-center gap-6 pb-[72px] ">
          {allThingsToDo?.length > 0 && (
            <>
              <h2 className="text-[#0F0A34] text-[28px] font-semibold">
                Explore more on WTi
              </h2>
              <div className="w-full flex flex-wrap gap-4">
                {allThingsToDo?.map((item, i, arr) => {
                  return item.isActive ? (
                    <Link href={item.slug}>
                      <p className="flex gap-6 cursor-pointer" key={i}>
                        <span className="text-[#1C1C1C]">{item.title}</span>
                        {i != arr.length - 1 && (
                          <span className="border-r-2 border-[#e9e8e8] w-[2px] "></span>
                        )}
                      </p>
                    </Link>
                  ) : (
                    <React.Fragment key={i}></React.Fragment>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </Container>
    </div>
  );
};
export default ThingsToDo;
