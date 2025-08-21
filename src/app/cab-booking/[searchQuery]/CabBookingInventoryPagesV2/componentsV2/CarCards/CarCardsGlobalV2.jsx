import React from "react";
import CarImagePart from "./CarImagePart";
import CarPrice from "./CarPrice";
import CarDetailsGlobal from "./CarDetailsGlobal";
import { makeSearchQueryParamGlobalThirdPage } from "../../helpfunctions";
import { useRouter } from "next/navigation";

const CarCardsGlobalV2 = ({ item, tripTypeDetails }) => {
  const route = useRouter();

  const {
    totalFare,
    totalDistance,
    pickupDateTime,
    dropDateTime,
    currentTripCode,
  } = item[0]; // FARE

  const fareBreakdown = item[1]; // FARE BREAK DOWN

  const {
    vehicleImageLink,
    carCategoryName,
    title,
    ratings,
    cabinLuggageCapacity,
    cabinTooltip,
    extras,
    passengerCapacity,
    checkinLuggageCapacity,
    checkinTooltip,
  } = item[2]; // CAR DETAILS

  const carDetails = item[2] || {};

  const carImageData = {
    imgUrl: vehicleImageLink,
    type: carCategoryName,
  };

  const carDetailData = {
    title: title,
    ratePoints: ratings,
    amenitieTextList: extras,
    passengerCapacity: passengerCapacity,
    cabinLuggageCapacity: cabinLuggageCapacity,
    cabinTooltip: cabinTooltip,
    checkinLuggageCapacity: checkinLuggageCapacity,
    checkinTooltip: checkinTooltip,
  };

  const carPrice = {
    fakePercentageOff: 20,
    baseFare: totalFare,
  };

  const navigateToThirdPageGlobal = () => {
    const query = makeSearchQueryParamGlobalThirdPage({
      carDetails: carDetails,
      fareBreakdown: fareBreakdown,
      pickupDateTime: pickupDateTime,
      dropDateTime: dropDateTime,
      totalDistance: totalDistance,
      tripCode: currentTripCode,
      tripTypeDetailsGlobal: tripTypeDetails,
    });

    route.push(`/cab-booking-details/${JSON.stringify(query)}`);
  };

  return (
    <>
      <div
        className={`grid grid-cols-[25%_50%_25%] w-full px-5 rounded-[12px] shadow-[0px_3px_12px_0px_#0000001F] bg-white py-5`}
      >
        {/* BEST VALUE CAR IMAGE  */}
        <CarImagePart model={carImageData.type} imgUrl={carImageData.imgUrl} />

        {/* CAR DETAILS */}
        <CarDetailsGlobal
          amenitiesNameList={carDetailData.amenitieTextList}
          title={carDetailData.title}
          seats={carDetailData.seats}
          ratePoints={carDetailData.ratePoints}
          passengerCapacity={passengerCapacity}
          cabinLuggageCapacity={cabinLuggageCapacity}
          cabinTooltip={cabinTooltip}
          checkinLuggageCapacity={checkinLuggageCapacity}
          checkinTooltip={checkinTooltip}
        />

        {/* CAR PRICE */}
        <CarPrice
          fakePercentageOff={carPrice.fakePercentageOff}
          baseFare={carPrice.baseFare}
          onClick={navigateToThirdPageGlobal}
          // taxAndChargeText={carPrice.taxAndChargeText}
        />
      </div>
    </>
  );
};

export default CarCardsGlobalV2;
