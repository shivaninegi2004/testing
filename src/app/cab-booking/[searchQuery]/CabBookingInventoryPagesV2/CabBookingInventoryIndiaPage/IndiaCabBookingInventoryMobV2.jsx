import React from "react";
import CarCardSkeletionMobV2 from "../componentsV2/CarCardSkeletionV2/CarCardSkeletionMobV2";
import CarInventoryListContainerMob from "../componentsV2/CarInventoryListContainerMob/CarInventoryListContainerMob";
import NoInventoryFound from "../NoInventoryFound/NoInventoryFound";

const IndiaCabBookingInventoryMobV2 = ({
  carInventoryList,
  isLoading,
  tripTypeInfo = {},
}) => {
  const isInventroyEmpty = carInventoryList.length === 0;
  return (
    <React.Fragment>
      <div className="flex flex-col gap-4 w-full py-6 px-3">
        {isLoading ? (
          <CarCardSkeletionMobV2 />
        ) : (
          <>
            {isInventroyEmpty ? (
              <NoInventoryFound />
            ) : (
              <CarInventoryListContainerMob
                list={carInventoryList}
                tripTypeInfo={tripTypeInfo}
              />
            )}
          </>
        )}
      </div>
    </React.Fragment>
  );
};

export default IndiaCabBookingInventoryMobV2;
