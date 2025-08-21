import React from "react";

const CarModelNameGlobal = ({ model }) => {
  return (
    <>
      {model && (
        <div className="bg-[#F3F3F3] rounded-[12px] py-1 flex justify-center w-[90%] mx-auto px-2">
          <span className="text-wrap text-center capitalize text-[#555555] text-[12px] font-normal leading-[20px]">
            {/* Hyundai i10, Suzuki Swift */}
            {model.toLowerCase()}
          </span>
        </div>
      )}
    </>
  );
};

export default CarModelNameGlobal;
