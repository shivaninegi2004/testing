import React from "react";
import CustomerTripDetails from "./CustomerTripDetails";
import GuestTripDetails from "./GuestTripDetails";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";

const TripDetails = ({
  sourceTitle,
  destinationTitle,
  isAirportType,
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);

  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;




  return (
    <div>
      {isTravelAgent ? (
        <GuestTripDetails
          sourceTitle={sourceTitle}
          destinationTitle={destinationTitle}
          isAirportType={isAirportType}
        />
      ) : (
        <CustomerTripDetails
          sourceTitle={sourceTitle}
          destinationTitle={destinationTitle}
          isAirportType={isAirportType}
        />
      )}

      {/* <CustomerTripDetails
        sourceTitle={sourceTitle}
        destinationTitle={destinationTitle}
      /> */}

      {/* <GuestTripDetails
        sourceTitle={sourceTitle}
        destinationTitle={destinationTitle}
      /> */}
    </div>
  );
};

export default TripDetails;
