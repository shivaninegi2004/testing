import React from "react";
import CarImagePart from "./CarImagePart";
import CarDetails from "./CarDetails";
import CarPrice from "./CarPrice";
import { getPercentAmount } from "@/utils/util";
import { makeSearchQueryParamIndiaThirdPage } from "../../helpfunctions";
import { useParams, useRouter } from "next/navigation";

const CarCardsIndiaV2 = ({ item = {}, tripTypeInfo = {} }) => {
  const params = useParams();
  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const { source: sourceFromQuery } = searchQuery || {};

  const route = useRouter();

  const {
    type,
    amenities,
    carTagLine,
    luggageCapacity,
    seats,
    rating,
    fakePercentageOff,
    route_id,
    trip_type,
    fare_details,
    package: package_id,
    carImageUrl,
  } = item || {};

  const { vehicle_icons: iconsList, vehicle: amenitieTextList } =
    amenities.features || {};

  const { base_fare } = fare_details;

  const {
    start_time,
    end_time,
    trip_type_details,
    distance_booked,
    source,
    destination,
    currentTripCode,
  } = tripTypeInfo || {};

  const carImageData = {
    imgUrl: carImageUrl,
    type: type,
  };

  const carDetailData = {
    amenitieTextList: amenitieTextList,
    iconsList: iconsList,
    title: carTagLine,
    seats: seats,
    luggageCapacity: luggageCapacity,
    ratePoints: rating?.ratePoints,
  };

  const carPrice = {
    baseFare: base_fare,
    fakePercentageOff: fakePercentageOff,
    taxAndChargeText: getPercentAmount(base_fare, 5),
  };

  const navigateToThirdPageIndia = () => {
    const query = makeSearchQueryParamIndiaThirdPage({
      searchQuery: searchQuery || {},
      route_id: route_id, // DONE
      trip_type: trip_type, // DONE
      start_time: start_time,
      end_time: end_time,
      distance_booked: distance_booked,
      trip_type_details: trip_type_details,
      source: source,
      package_id: package_id || null,
      destination: destination,
      tripCode: currentTripCode,
    });

    route.push(`/cab-booking-details/${JSON.stringify(query)}`);
  };

  return (
    <div
      className={`grid grid-cols-[25%_50%_25%] w-full px-5 rounded-[12px] shadow-[0px_3px_12px_0px_#0000001F] bg-white py-5`}
    >
      {/* BEST VALUE CAR IMAGE  */}
      <CarImagePart model={carImageData.type} imgUrl={carImageData.imgUrl} />

      {/* CAR DETAILS */}
      <CarDetails
        amenitiesIconList={carDetailData.iconsList}
        amenitiesNameList={carDetailData.amenitieTextList}
        title={carDetailData.title}
        seats={carDetailData.seats}
        luggageCapacity={carDetailData.luggageCapacity}
        ratePoints={carDetailData.ratePoints}
      />

      {/* CAR PRICE */}
      <CarPrice
        fakePercentageOff={carPrice.fakePercentageOff}
        baseFare={carPrice.baseFare}
        taxAndChargeText={carPrice.taxAndChargeText}
        onClick={navigateToThirdPageIndia}
      />
    </div>
  );
};

export default CarCardsIndiaV2;
