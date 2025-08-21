import React from "react";
import CarTtileAndRatingGlobal from "../CarTtileAndRatingGlobal/CarTtileAndRatingGlobal";
import CarSpecsGlobal from "../CarSpecsGlobal/CarSpecsGlobal";
import CarAmenitiesGlobal from "../CarAmenitiesGlobal/CarAmenitiesGlobal";

const CarDetailsGlobal = ({
  title,
  ratePoints,
  passengerCapacity,
  cabinLuggageCapacity,
  cabinTooltip,
  checkinLuggageCapacity,
  checkinTooltip,
  amenitiesNameList,
}) => {
  return (
    <div className="">
      {/* TITLE AND RATING */}
      <CarTtileAndRatingGlobal title={title} ratePoints={ratePoints} />

      <CarSpecsGlobal
        passengerCapacity={passengerCapacity}
        cabinLuggageCapacity={cabinLuggageCapacity}
        cabinTooltip={cabinTooltip}
        checkinLuggageCapacity={checkinLuggageCapacity}
        checkinTooltip={checkinTooltip}
      />

      <CarAmenitiesGlobal amenitiesNameList={amenitiesNameList} />
    </div>
  );
};

export default CarDetailsGlobal;
