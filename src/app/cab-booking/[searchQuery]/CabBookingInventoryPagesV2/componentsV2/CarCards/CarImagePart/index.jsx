import React from "react";
import CarTagTitle from "./CarTagTitle";
import CarModelName from "./CarModelName";

const CarImagePart = ({ tagTitle, imgUrl, model }) => {
  return (
    <div className="flex flex-col justify-center gap-3 border-e border-[#f0f0f0] pe-6 relative">
      <CarTagTitle tagTitle={tagTitle} />
      <img
        // src={imgUrl || "https://dgdlm6ddvctpd.cloudfront.net/carimages/Dzire.png"}
        src={imgUrl }
        alt=""
      />
      <CarModelName model={model} />
    </div>
  );
};

export default CarImagePart;
