import React from "react";
import CarModelName from "./CarModelName";

const CarImagePart = ({ imgUrl, model }) => {
  return (
    <>
      <div className="flex flex-col justify-center gap-3 border-e border-[#f0f0f0] pe-6 relative">
        <img src={imgUrl} alt="" />
        <CarModelName model={model} />
      </div>
    </>
  );
};

export default CarImagePart;
