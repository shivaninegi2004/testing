import React from "react";
import CarTtileAndRatingGlobal from "./CarTtileAndRatingGlobal/CarTtileAndRatingGlobal";
import CarImagePartGLobal from "./CarImagePartGlobal";
import CountDownBar from "@/components/CountDownBar/CountDownBar";
import CarDetailsGlobal from "./CarDetailsGlobal";

const CarCardDetailGlobal = ({ carDetailCardData }) => {
  const carImageData = carDetailCardData?.carImageData || {};
  const carDetailData = carDetailCardData?.carDetailData || {};
  const isGlobal = carDetailCardData?.carDetailData?.isGlobal || false;

  return (
    <>
      <div className="relative mt-12">
        <CountDownBar />
        <div className="w-full h-full  bg-white flex justify-center mb-10  shadow-[0px_3px_16px_0px_#00000029] p-4  rounded-b-[12px] rounded-tr-[12px] relative z-30">
          <div className={`grid grid-cols-[36%_auto] gap-5`}>
            {/* CAR IMAGW */}
            <CarImagePartGLobal
              imgUrl={carImageData.imgUrl}
              model={carImageData.type}
            />

            <CarDetailsGlobal
              ratePoints={carDetailData.ratePoints}
              title={carDetailData.title}
              passengerCapacity={carDetailData.passengerCapacity}
              cabinLuggageCapacity={carDetailData.cabinLuggageCapacity}
              cabinTooltip={carDetailData.cabinTooltip}
              checkinLuggageCapacity={carDetailData.checkinLuggageCapacity}
              checkinTooltip={carDetailData.checkinTooltip}
              amenitiesNameList={carDetailData.amenitieTextList}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CarCardDetailGlobal;
