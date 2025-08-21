import {
  getDateFormatToSend,
  getTimeInHHMM,
  splitAndJoinStr,
} from "@/utils/util";
import { convertLocalToUTC } from "./utils";
import { searchEngineMap } from "@/utils/searchEngineMap";

export const makeSearchQueryParam = ({
  source = {},
  destination = {},
  pickUpTime = {},
  tripCode,
  dropTime = {},
  localOffset,
  packageSelected = {},
  stopsArray = [],
  mindate = {},
}) => {


  const query = {
    countryName: source?.country?.toLowerCase(),
    timeOffSet: new Date().getTimezoneOffset(),
    searchTime: getTimeInHHMM(new Date()),
    searchDate: getDateFormatToSend(new Date()),
    offset: localOffset,
    pickupDateAndTime: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
    returnDateAndTime: "",
    tripCode: tripCode.toString(),
    source: {
      sourceTitle: source.primary_text,
      sourcePlaceId: source.place_id,
      sourceCity: source.city,
      sourceState: source.state,
      sourceCountry: source.country,
      sourceType: source.types,
      sourceLat: source.latLong.lat,
      sourceLng: source.latLong.lng,
      terms: source.terms,
    },
    destination: {},
    packageSelected: {
      km: "",
      hours: "",
    },
    stopsArray: [],
    pickUpTime: {
      ...pickUpTime,
      // time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
      timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
    },
    dropTime: {},
    mindate: {
      ...mindate,
      // time: convertLocalToUTC(mindate.time, mindate.timeZone),
      timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
    },
    isGlobal: source.country.toLowerCase() != "india" ? true : false,
  };

  if (tripCode != searchEngineMap.HOURLY_RENTAl) {
    query.destination = {
      // ...destination,
      destinationTitle: destination?.primary_text,
      destinationPlaceId: destination?.place_id,
      destinationCity: destination?.city,
      destinationState: destination?.state,
      destinationCountry: destination?.country,
      destinationType: destination?.types,
      destinationLat: destination?.latLong?.lat,
      destinationLng: destination?.latLong?.lng,
      terms: destination?.terms,
    };
  }

  if (
    tripCode == searchEngineMap.TWO_WAY &&
    Object.keys(dropTime)?.length > 0
  ) {
    query.dropTime = {
      ...dropTime,
      timeZone: splitAndJoinStr(dropTime.timeZone, "/", "_"),
    };
    query.returnDateAndTime = convertLocalToUTC(
      dropTime.time,
      dropTime.timeZone
    );
  }

  if (tripCode == searchEngineMap.HOURLY_RENTAl) {
    query.packageSelected = {
      km: packageSelected?.kilometers,
      hours: packageSelected.hours,
    };
  }

  return query;
};
