import { baseUrl } from "@/baseUrl";
import React from "react";
import AmenitiesItem from "../AmenitiesItem/AmenitiesItem";


const CarAmenities = ({ amenitiesNameList = [], amenitiesIconList = [] ,


  
 }) => {
  return (
    <div className="flex gap-3 flex-wrap mt-4">
      {Array.isArray(amenitiesNameList) &&
        amenitiesNameList.map((item, i) => {
          return (
            <AmenitiesItem
              key={i}
              amenetiesText={item}
              amenitiesIcon={baseUrl.baseUrl + amenitiesIconList[i]}
            />
          );
        })}
      <AmenitiesItem amenetiesText={"CNG"} amenitiesIcon={""} />
    </div>
  );
};

export default CarAmenities;
