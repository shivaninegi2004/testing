import React from "react";
import ChooseExtraCardGlobalMobile from "./ChooseExtraCardGlobalMobile/ChooseExtraCardGlobalMobile";

const ChooseExtrasGlobalMobile = ({extraArray}) => {
  return (
    <>
      <div className="flex flex-col w-full gap-5 bg-white px-4 py-5">
        <h3 className="mb-4 text-[#000000] text-[20px] font-semibold leading-[28px]">
          Choose Extra
        </h3>

        <div className="grid grid-cols-1 gap-2">
          {Array.isArray(extraArray) &&
            extraArray.map((item, index) => {
              return <ChooseExtraCardGlobalMobile item={item} key={index} />;
            })}
        </div>
      </div>
    </>
  );
};

export default ChooseExtrasGlobalMobile;
