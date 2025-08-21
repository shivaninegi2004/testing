import React from "react";
import CarTtileAndRating from "./CarTtileAndRating/CarTtileAndRating";
import CarSpecs from "./CarSpecs/CarSpecs";
import CarAmenities from "./CarAmenities/CarAmenities";
import CarAmenitiesGlobal from "./CarAmenitiesGlobal/CarAmenitiesGlobal";

const CarDetails = ({
  amenitiesNameList,
  amenitiesIconList,
  title,
  ratePoints,
  seats,
  luggageCapacity,
}) => {
  return (
    <div className="">
      {/* TITLE AND RATING */}
      <CarTtileAndRating title={title} ratePoints={ratePoints} />

      {/* CAR SPECS */}
      <CarSpecs seats={seats} luggageCapacity={luggageCapacity} />

      {/* CAR AMENITIES  FOR INDIA*/}
      <CarAmenities
        amenitiesNameList={amenitiesNameList}
        amenitiesIconList={amenitiesIconList}
     
      />
    </div>
  );
};

export default CarDetails;
