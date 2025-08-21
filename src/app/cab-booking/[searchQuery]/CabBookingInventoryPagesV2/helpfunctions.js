import { searchEngineMap } from "@/utils/searchEngineMap";

// 3rd PAGE URL FOR INDIA
export const makeSearchQueryParamIndiaThirdPage = ({
  searchQuery,
  route_id,
  trip_type,
  start_time,
  end_time,
  distance_booked,
  trip_type_details,
  source,
  package_id,
  destination,
  tripCode,
}) => {
  console.log(
    {
      searchQuery,
      route_id,
      trip_type,
      start_time,
      end_time,
      distance_booked,
      trip_type_details,
      source,
      package_id,
      destination,
      tripCode,
    },
    "searchQuery17"
  );

  const query = {
    isGlobal : searchQuery.countryName.toLowerCase() == "india" ? false : true ,
    country: searchQuery.countryName,
    routeInventoryId: route_id,
    vehicleId: searchQuery.countryName.toLowerCase() == "india" && null, // null for india or ""
    trip_type: trip_type,
    pickUpDateTime: start_time, // in utc
    dropDateTime: end_time, //in utc
    totalKilometers: distance_booked,
    trip_type_details: trip_type_details,
    package_id: package_id,
    source: source,
    destination: destination,
    tripCode: tripCode,
  };

  if (parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl) {
    query.totalKilometers = package_id.split("_")[1] || 0;
  }

  return query;
};

// 3rd PAGE URL FOR GLOBAL
export const makeSearchQueryParamGlobalThirdPage = ({
  carDetails,
  fareBreakdown,
  pickupDateTime,
  dropDateTime,
  totalDistance,
  tripCode,
  tripTypeDetailsGlobal,
}) => {
  const query = {
    isGlobal: true,
    country: carDetails.countryName,
    routeInventoryId: fareBreakdown._id,
    vehicleId: carDetails._id, // null for india or ""
    trip_type: "",
    pickUpDateTime: pickupDateTime, // in utc
    dropDateTime: dropDateTime, //in utc
    totalKilometers: totalDistance,
    trip_type_details: {},
    package_id: "",
    source: {},
    destination: {},
    tripCode: tripCode,
    tripTypeDetails: tripTypeDetailsGlobal,
  };

  

  return query;
};
