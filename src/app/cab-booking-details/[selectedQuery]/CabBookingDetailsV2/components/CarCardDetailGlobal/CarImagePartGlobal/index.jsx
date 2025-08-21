import React from "react";
import CarModelNameGlobal from "./CarModelNameGlobal";

const CarImagePartGLobal = ({ imgUrl, model }) => {

  
  return (
    <>
      <div className="flex flex-col justify-center gap-3 border-e border-[#f0f0f0] pe-6 relative">
        <img
          src={
            imgUrl || "https://dgdlm6ddvctpd.cloudfront.net/carimages/Dzire.png"
          }
          alt=""
        />
        <CarModelNameGlobal model={model} />
      </div>
    </>
  );
};

export default CarImagePartGLobal;
