import React from "react";
import CarImagePart from "./CarImagePart";
import CarDetails from "./CarDetails";
import CountDownBar from "@/components/CountDownBar/CountDownBar";

const CarCardDetail = ({ carDetailCardData }) => {
  const carImageData = carDetailCardData?.carImageData || {};
  const carDetailData = carDetailCardData?.carDetailData || {};
  const isGlobal = carDetailCardData?.carDetailData?.isGlobal || false;

  console.log(carImageData, "carImageData11");

  // FOR GLOBAL ==============

  return (
    <div className="relative mt-12">
      <CountDownBar />
      <div className="w-full h-full  bg-white flex justify-center mb-10  shadow-[0px_3px_16px_0px_#00000029] p-4  rounded-b-[12px] rounded-tr-[12px] relative z-30">
        <div className={`grid grid-cols-[36%_auto] gap-5`}>
          {/* CAR IMAGW */}
          <CarImagePart
            imgUrl={carImageData.imgUrl}
            model={carImageData.type}
          />
          {/* CAR DETAILS */}

          <CarDetails
            amenitiesNameList={carDetailData.amenitieTextList}
            amenitiesIconList={carDetailData.iconsList}
            seats={carDetailData.seats}
            luggageCapacity={carDetailData.luggageCapacity}
            ratePoints={carDetailData.ratePoints}
            title={carDetailData.title}
          />
        </div>
      </div>
    </div>
  );
};

export default CarCardDetail;
