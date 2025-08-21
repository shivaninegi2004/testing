import React from "react";
import CarTtileAndRating from "../CarDetails/CarTtileAndRating";
import CarAmenitiesGlobal from "./CarAmenitiesGlobal";
import CarSpecsGlobal from "./CarSpecsGlobal";

//  passengerCapacity={passengerCapacity}
//           cabinLuggageCapacity={cabinLuggageCapacity}
//           cabinTooltip={cabinTooltip}
//           checkinLuggageCapacity={checkinLuggageCapacity}
//           checkinTooltip={checkinTooltip}

const CarDetailsGlobal = ({
  title,
  ratePoints,
  amenitiesNameList,
  passengerCapacity,
  cabinLuggageCapacity,
  cabinTooltip,
  checkinLuggageCapacity,
  checkinTooltip,
}) => {

  return (
    <>
      <div className="flex flex-col gap-3 ps-3">
        {/* TITLE AND RATING */}
        <CarTtileAndRating title={title} ratePoints={ratePoints} />

        <CarSpecsGlobal
          passengerCapacity={passengerCapacity}
          cabinLuggageCapacity={cabinLuggageCapacity}
          cabinTooltip={cabinTooltip}
          checkinLuggageCapacity={checkinLuggageCapacity}
          checkinTooltip={checkinTooltip}
        />

        {/* AMENITIES */}
        <CarAmenitiesGlobal amenitiesNameList={amenitiesNameList} />
      </div>
    </>
  );
};

export default CarDetailsGlobal;
