import React from "react";
import useGetIndiaInventory from "../hooks/useGetIndiaInventory";
import Container from "@/components/Container/Container";
import CarInventoryListContainer from "../componentsV2/CarInventoryListContainer/CarInventoryListContainer";
import SearchQueryTitleV2 from "../componentsV2/SearchQueryTitleV2/SearchQueryTitleV2";
import { useSelector } from "react-redux";
import { useParams } from "next/navigation";
import TripMapInfoV2 from "../componentsV2/TripMapInfoV2";
import TrustPilotV2 from "../componentsV2/TrustPilotV2/TrustPilotV2";
import AdvertisementBanner from "../../AdvertisementBanner";
import CancellationStripe from "@/components/pageComponents/selfDrivePage/CancellationStripe/CancellationStripe";
import WhyWtiCabsCards from "@/components/pageComponents/selfDrivePage/WhyWtiCabsCards/WhyWtiCabsCards";
import CarCardSkeletionDesktopV2 from "../componentsV2/CarCardSkeletionV2/CarCardSkeletionDesktopV2";
import NoInventoryFound from "../NoInventoryFound/NoInventoryFound";

// { tripInfoData , isGlobal , userType ,source, destination , carInventoryList , isLoading  }
const IndiaCabBookingInventoryDeskTopV2 = ({
  tripInfoData,
  tripTypeInfo,
  isGlobal,
  userType,
  source,
  destination,
  carInventoryList = [],
  isLoading,
}) => {
  const { tripCode } = tripInfoData || {};

  const isInventroyEmpty = carInventoryList.length === 0;

  return (
    <React.Fragment>
      <div>
        <Container>
          {isLoading ? (
            <CarCardSkeletionDesktopV2 />
          ) : (
            <>
              {isInventroyEmpty ? (
                <NoInventoryFound />
              ) : (
                <div className="grid grid-cols-[70%_auto] gap-6 w-full pt-6">
                  <div className="flex flex-col gap-5 w-full ">
                    {/* INVENTORY LISTING*/}
                    <SearchQueryTitleV2
                      tripCode={tripCode}
                      userType={userType}
                      source={source}
                      destination={destination}
                    />
                    <CarInventoryListContainer
                      list={carInventoryList}
                      tripInfoData={tripInfoData}
                      tripTypeInfo={tripTypeInfo}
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
  );
};

export default IndiaCabBookingInventoryDeskTopV2;
