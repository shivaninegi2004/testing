import React, { useState } from "react";
import TrustPilotV2 from "../componentsV2/TrustPilotV2/TrustPilotV2";
import AdvertisementBanner from "../../AdvertisementBanner";
import Container from "@/components/Container/Container";
import SearchQueryTitleV2 from "../componentsV2/SearchQueryTitleV2/SearchQueryTitleV2";
import CancellationStripe from "@/components/pageComponents/selfDrivePage/CancellationStripe/CancellationStripe";
import WhyWtiCabsCards from "@/components/pageComponents/selfDrivePage/WhyWtiCabsCards/WhyWtiCabsCards";
import CarCardSkeletionDesktopV2 from "../componentsV2/CarCardSkeletionV2/CarCardSkeletionDesktopV2";
import CarInventoryListContainer from "../componentsV2/CarInventoryListContainer/CarInventoryListContainer";
import CarInventoryListGlobalContainer from "../componentsV2/CarInventoryListContainer/CarInventoryListGlobalContainer";
import FilterGlocalInventory from "./FilterGlocalInventory";
import TripMapInfoV2 from "../componentsV2/TripMapInfoV2";
import NoInventoryFound from "../NoInventoryFound/NoInventoryFound";

const GlobalCabBookingInventoryDeskTopV2 = ({
  tripCode,
  tripTypeDetails,
  userType,
  source,
  destination,
  isLoading,
  tripInfoData,
  isGlobal,
  carInventoryList,
  filterCategoryList,
  filterCategoryMap,
}) => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const setSelectedFilterHandler = (val) => {
    setSelectedFilter(val);
  };

  const fitleredCarInventoryList = carInventoryList.filter(
    (item) =>
      selectedFilter === "all" ||
      item[2].filterCategory.toLowerCase() === selectedFilter.toLowerCase()
  );

  return (
    <>
      <React.Fragment>
        <div>
          <Container>
            {isLoading ? (
              <CarCardSkeletionDesktopV2 />
            ) : (
              <>
                {fitleredCarInventoryList.length == 0 ? (
                  <>
                    <NoInventoryFound />
                  </>
                ) : (
                  <div className="grid grid-cols-[70%_auto] gap-6 w-full pt-6">
                    <div className="flex flex-col gap-5 w-full ">
                      {/* Tabs */}

                      <FilterGlocalInventory
                        filterCategoryList={filterCategoryList}
                        filterCategoryMap={filterCategoryMap}
                        selectedFilter={selectedFilter}
                        onClick={setSelectedFilterHandler}
                      />

                      {/* INVENTORY LISTING*/}
                      <SearchQueryTitleV2
                        tripCode={tripCode}
                        userType={userType}
                        source={source}
                        destination={destination}
                      />
                      <CarInventoryListGlobalContainer
                        // list={carInventoryList}
                        list={fitleredCarInventoryList}
                        tripTypeDetails={tripTypeDetails}
                      />

                      <div className="flex flex-col">
                        <CancellationStripe />
                      </div>
                      <div className="flex flex-col bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-[12px] p-5">
                        <WhyWtiCabsCards tripCode={tripCode} />
                      </div>
                    </div>

                    {/* INFORMATION LIKE SEARCH QUERY  */}

                    <div className="flex flex-col gap-8 w-full">
                      <TripMapInfoV2
                        tripCode={tripInfoData.tripCode}
                        sourceTitle={tripInfoData.sourceTitle}
                        destinationTitle={tripInfoData.destinationTitle}
                        sourceLatLong={tripInfoData.sourceLatLong}
                        destinationLatLong={tripInfoData.destinationLatLong}
                        totalKmsTextVal={tripInfoData.totalKmsTextVal}
                        travelDuration={tripInfoData.travelDuration}
                        pickupDate={tripInfoData.pickupDate}
                      />
                      <TrustPilotV2 />

                      <AdvertisementBanner isGlobal={isGlobal} />
                    </div>
                  </div>
                )}
              </>
            )}
          </Container>
        </div>
      </React.Fragment>
    </>
  );
};

export default GlobalCabBookingInventoryDeskTopV2;
