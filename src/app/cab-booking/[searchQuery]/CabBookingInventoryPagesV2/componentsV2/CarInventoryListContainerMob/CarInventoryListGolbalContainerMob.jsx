import React from "react";
import CarCardsGlobalMobV2 from "../CarCards/CarCardsGlobalMobV2";

const CarInventoryListGolbalContainerMob = ({ list, tripTypeDetails = {} }) => {
  console.log(list, "list5");
  return (
    <>
      {Array.isArray(list) &&
        list.map((item, i) => (
          <CarCardsGlobalMobV2
            item={item}
            key={i}
            tripTypeDetails={tripTypeDetails}
          />
        ))}
    </>
  );
};

export default CarInventoryListGolbalContainerMob;
