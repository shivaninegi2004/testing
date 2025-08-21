import React from "react";
import CarCardSkeletionMobV2 from "../componentsV2/CarCardSkeletionV2/CarCardSkeletionMobV2";
import CarInventoryListGolbalContainerMob from "../componentsV2/CarInventoryListContainerMob/CarInventoryListGolbalContainerMob";
import NoInventoryFound from "../NoInventoryFound/NoInventoryFound";

const GlobalCabBookingInventoryMobV2 = ({
  carInventoryList,
  isLoading,
  tripTypeDetails = {},
}) => {
  const isInventroyEmpty = carInventoryList.length === 0;
  return (
    <>
      <React.Fragment>
        <div className="flex flex-col gap-4 w-full py-6 px-3">
          {isLoading ? (
            <CarCardSkeletionMobV2 />
          ) : (
            <>
              {isInventroyEmpty ? (
                <NoInventoryFound />
              ) : (
                <CarInventoryListGolbalContainerMob
                  list={carInventoryList}
                  tripTypeDetails={tripTypeDetails}
                />
              )}
            </>
          )}
        </div>
      </React.Fragment>
    </>
  );
};

export default GlobalCabBookingInventoryMobV2;
