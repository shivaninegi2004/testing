import React from "react";
import CarCardsIndiaV2 from "../CarCards/CarCardsIndiaV2";

const CarInventoryListContainer = ({ list = [], tripTypeInfo = {} }) => {
  return (
    <>
      {Array.isArray(list) &&
        list.map((item, i) => (
          <CarCardsIndiaV2 item={item} key={i} tripTypeInfo={tripTypeInfo} />
        ))}
    </>
  );
};

export default CarInventoryListContainer;
