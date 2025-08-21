import React from "react";
import ChooseExtraCardGlobal from "./ChooseExtraCardGlobal/ChooseExtraCardGlobal";

const ChooseExtrasGlobal = ({ extraArray }) => {
  return (
    <>
      <div className="flex flex-col w-full gap-5">
        <h3 className="mb-4 text-[#000000] text-[24px] font-semibold leading-[28px]">
          Choose Extra
        </h3>

        <div className="grid grid-cols-2 gap-8">
          {Array.isArray(extraArray) &&
            extraArray.map((item, index) => {
              return <ChooseExtraCardGlobal item={item} key={index} />;
            })}
        </div>
      </div>
    </>
  );
};

export default ChooseExtrasGlobal;
