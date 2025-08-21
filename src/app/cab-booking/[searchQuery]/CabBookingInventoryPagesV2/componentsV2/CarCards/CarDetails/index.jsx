import React from "react";
import CarAmenities from "./CarAmenities";
import CarSpecs from "./CarSpecs";
import CarTtileAndRating from "./CarTtileAndRating";
import useWindowDimession from "@/lib/hooks/useWindowDimession";

const CarDetails = ({
  amenitiesNameList,
  amenitiesIconList,
  title,
  seats,
  luggageCapacity,
  ratePoints,
}) => {
  const { isMobile } = useWindowDimession();

  return (
    <div className="flex flex-col gap-3 ps-3">
      {/* TITLE AND RATING */}
      <CarTtileAndRating title={title} ratePoints={ratePoints} />

      {/* CAR SPECS */}
      <CarSpecs seats={seats} luggageCapacity={luggageCapacity} />

      {/* CONDITIONAL HORIZONTAL LINE ON MOBILE DEVICES */}
      {isMobile === true && (
        <span className="w-full h-[1px] bg-[#F0F0F0]"></span>
      )}

      {/* CAR AMENITIES */}
      <CarAmenities
        amenitiesNameList={amenitiesNameList}
        amenitiesIconList={amenitiesIconList}
      />
    </div>
  );
};

export default CarDetails;
