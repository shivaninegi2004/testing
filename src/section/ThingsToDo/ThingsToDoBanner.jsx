import React from "react";
import { baseUrl } from "@/baseUrl";

const ThingsToDoBanner = (props) => {
  const { mainTitle, mainImg } = props?.data;

  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div className="relative w-full h-[484px] bg-no-repeat">
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h2 className="text-white text-center text-[40px] font-bold">
            {mainTitle}
          </h2>
        </div>

        <img
          src={baseUrl.baseUrl + mainImg}
          alt=""
          className="object-cover h-full w-full brightness-[40%]"
        />
      </div>
    </div>
  );
};

export default ThingsToDoBanner;
