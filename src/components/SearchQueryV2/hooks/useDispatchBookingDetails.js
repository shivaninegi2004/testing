import {
  addDropTime,
  addFromField,
  addMinDateTime,
  addPackage,
  addPickUpTime,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { searchEngineMap } from "@/utils/searchEngineMap";
import { splitAndJoinStr } from "@/utils/util";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const useDispatchBookingDetails = () => {
  const { searchQuery } = useParams();
  const dispatch = useDispatch();

  const searchQueryAsObject = JSON.parse(decodeURIComponent(searchQuery));

  const {
    tripCode,
    source,
    destination,
    packageSelected,
    pickUpTime,
    dropTime,
    mindate,
  } = searchQueryAsObject;

  const selectedTripCode = tripCode;

  const fromField = {
    primary_text: source?.sourceTitle || "",
    place_id: source?.sourcePlaceId || "",
    city: source?.sourceCity || "",
    state: source?.sourceState || "",
    country: source?.sourceCountry || "",
    types: source?.sourceType || [],
    lat: source?.sourceLat || 1,
    lng: source?.sourceLng,
    terms: source.terms || [],
  };



  const destinationField = {};

  const selectedPickUpTime = {
    time: pickUpTime?.time,
    offset: pickUpTime?.offset,
    timeZone: splitAndJoinStr(pickUpTime?.timeZone, "_", "/") || "",
  };

  const selectedDropTime = {};

  const selectedMindarte = {
    date: mindate?.time,
    time: mindate?.time,
    offset: mindate.offset,
    timeZone: splitAndJoinStr(mindate.timeZone, "_", "/"),
  };
  const selectedPackageField = {};

  useEffect(() => {
    // IF TRIP CODE IS 1 ( ROUND TRIP )

    if (parseInt(tripCode) !== searchEngineMap.HOURLY_RENTAl) {
      // MAKE DESTINATION FIELD VALUE
      destinationField.primary_text = destination?.destinationTitle || "";
      destinationField.place_id = destination?.destinationPlaceId || "";
      destinationField.city = destination?.destinationCity || "";
      destinationField.state = destination?.destinationState || "";
      destinationField.country = destination?.destinationCountry || "";
      destinationField.types = destination?.destinationType || [];
      destinationField.lat = destination?.destinationLat || 1;
      destinationField.lng = destination?.destinationLng || 1;
      destinationField.terms = destination.terms || [];

      // MAKE DROP TIME
      selectedDropTime.time = dropTime?.time;
      selectedDropTime.offset = dropTime?.offset;
      selectedDropTime.timeZone =
        splitAndJoinStr(dropTime?.timeZone, "_", "/") || "";
    }


    // MINDATE TIME
    dispatch(addMinDateTime({ minDateTime: selectedMindarte }));
    // IF TRIP CODE IS 3 ( HOURLY RENTAL )
    if (parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl) {
      selectedPackageField.kilometers = packageSelected.km || "";
      selectedPackageField.hours = packageSelected.hours || "";
      dispatch(addPackage(selectedPackageField));
    }

    // TRIP CODE
    dispatch(
      addTripCode({
        tripCode: tripCode,
      })
    );

    // From Location
    dispatch(addFromField(fromField));

    // PICKUP TIME
    dispatch(addPickUpTime({ pickUpTime: selectedPickUpTime }));

    // DESTINARTION Location
    dispatch(addTofield(destinationField));

    // dROP tIME
    if (parseInt(tripCode) === searchEngineMap.TWO_WAY) {
      dispatch(addDropTime({ dropTime: selectedDropTime }));
    }
  }, []);
};

export default useDispatchBookingDetails;
