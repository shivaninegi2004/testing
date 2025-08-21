import React from "react";
import CarCardsGlobalV2 from "../CarCards/CarCardsGlobalV2";


const CarInventoryListGlobalContainer = ({ list, tripTypeDetails = {} }) => {
  return (
    <>
      {Array.isArray(list) &&
        list.map((item, i) => {
          return (
            <CarCardsGlobalV2
              item={item}
              key={i}
              tripTypeDetails={tripTypeDetails}
            />
          );
        })}
    </>
  );
};

export default CarInventoryListGlobalContainer;
