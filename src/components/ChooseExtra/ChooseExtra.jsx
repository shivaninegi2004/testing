"use client";
import React, { useState } from "react";
import ChooseExtraCard from "@/components/ChooseExtraCard/ChooseExtraCard";
import { useSelector } from "react-redux";

const ChooseExtra = (props) => {
  const { extra  ,isGlobal} = props || [];


  const [selected, setSelected] = useState([]);

  return (
    <>
      {extra && extra?.length > 0 && (
        <div className="w-full mb-10">
          <h3 className="mb-4 text-[#000000] text-[24px] font-semibold leading-[28px]">
            Choose Extra
          </h3>
          <div className="grid grid-cols-2 gap-6 w-full">
            {extra.map((item, index) => {
              return (
                <ChooseExtraCard
                  item={item}
                  key={index}
                  selected={selected}
                  setSelected={setSelected}
                  isGlobal={isGlobal}
                />
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default ChooseExtra;

// <ChooseExtraCard
// item={item}
// key={index}
// selected={selected}
// setSelected={setSelected}
// />
