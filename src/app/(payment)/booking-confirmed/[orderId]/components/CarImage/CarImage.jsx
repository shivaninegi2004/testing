import React from "react";

const CarImage = ({ imgUrl = "", alt = "" }) => {
  return (
    <>
      <div className="w-[100%] h-[90%] pt-3">
        <img src={imgUrl} alt={alt} />
      </div>
    </>
  );
};

export default CarImage;
