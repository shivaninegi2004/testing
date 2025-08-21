import React from "react";
import CarCardsIndiaMobV2 from "../CarCards/CarCardsIndiaMobV2";

const CarInventoryListContainerMob = ({ list = [], tripTypeInfo }) => {
  return (
    <>
      {Array.isArray(list) &&
        list.map((item, i) => (
          <CarCardsIndiaMobV2 item={item} key={i} tripTypeInfo={tripTypeInfo} />
        ))}
    </>
  );
};

export default CarInventoryListContainerMob;
