import React from "react";
import CarPriceIndiaMob from "./CarPriceIndiaMob";
import CarImagePart from "./CarImagePart";
import useWindowDimession from "@/lib/hooks/useWindowDimession";
import CarPriceGlobalMob from "./CarPriceGlobalMob";
import CarDetailsGlobal from "./CarDetailsGlobal";
import { useRouter } from "next/navigation";
import { makeSearchQueryParamGlobalThirdPage } from "../../helpfunctions";

const CarCardsGlobalMobV2 = ({ item, tripTypeDetails }) => {
  const { isMobile } = useWindowDimession();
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
          </div>

          {/* CONDITIONAL HORIZONTAL LINE ON MOBILE DEVICES */}

          {isMobile === true && (
            <span className="w-full h-[1px] bg-[#F0F0F0] my-3"></span>
          )}

          <CarPriceGlobalMob
            fakePercentageOff={carPrice.fakePercentageOff}
            baseFare={carPrice.baseFare}
            onClick={navigateToThirdPageGlobal}
          />
        </div>
      </div>
    </>
  );
};

export default CarCardsGlobalMobV2;
