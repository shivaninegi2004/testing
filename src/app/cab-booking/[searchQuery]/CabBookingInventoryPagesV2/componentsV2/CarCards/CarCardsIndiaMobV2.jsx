import React from "react";
import CarImagePart from "./CarImagePart";
import CarDetails from "./CarDetails";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import CarPriceIndiaMob from "./CarPriceIndiaMob";
import { getPercentAmount } from "@/utils/util";
import { useParams, useRouter } from "next/navigation";
import { makeSearchQueryParamIndiaThirdPage } from "../../helpfunctions";

const CarCardsIndiaMobV2 = ({ item, tripTypeInfo = {} }) => {
  const { isMobile } = useWindowDimession();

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
    base_km,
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

  //   CAR IMAGE DATA
  const carImageData = {
    type: type,
    imgUrl: carImageUrl,
  };

  //   CAR DETAIL DATA
  const carDetailData = {
    amenitieTextList: amenitieTextList,
    iconsList: iconsList,
    title: carTagLine,
    seats: seats,
    luggageCapacity: luggageCapacity,
    ratePoints: rating.ratePoints,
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
    <div className="bg-white rounded-[16px] w-full p-4">
      <div className="flex flex-col w-full">
        {/* CAR IMAGE AND DETAILS */}
        <div className="grid grid-cols-[33%_auto]">
          {/* BEST VALUE CAR IMAGE  */}
          <CarImagePart
            model={carImageData.type}
            imgUrl={carImageData.imgUrl}
          />
          {/* CAR DETAILS */}
          <CarDetails
            amenitiesIconList={carDetailData.iconsList}
            amenitiesNameList={carDetailData.amenitieTextList}
            title={carDetailData.title}
            seats={carDetailData.seats}
            luggageCapacity={carDetailData.luggageCapacity}
            ratePoints={carDetailData.ratePoints}
          />
        </div>

        {/* CONDITIONAL HORIZONTAL LINE ON MOBILE DEVICES */}

        {isMobile === true && (
          <span className="w-full h-[1px] bg-[#F0F0F0] my-3"></span>
        )}

        {/* CAR PRICE AND BOOK NOW BTN */}
        <div className="flex justify-between items-end w-full">
          <CarPriceIndiaMob
            fakePercentageOff={carPrice.fakePercentageOff}
            baseFare={carPrice.baseFare}
            taxAndChargeText={carPrice.taxAndChargeText}
            onClick={navigateToThirdPageIndia}
          />
        </div>
      </div>
    </div>
  );
};

export default CarCardsIndiaMobV2;
