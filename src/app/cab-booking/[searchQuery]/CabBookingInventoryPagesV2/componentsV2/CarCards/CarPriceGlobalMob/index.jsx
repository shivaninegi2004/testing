import React from "react";
import BookNowBtn from "../CarPrice/BookNowBtn";
import BaseFareText from "../CarPrice/BaseFareText";

const CarPriceGlobalMob = ({
  fakePercentageOff,
  baseFare,
  onClick = () => {},
}) => {
  return (
    <>
      <div className="grid grid-cols-[auto_auto] w-full items-end">
        <BookNowBtn onClick={onClick} />
        <div className="flex flex-col items-end w-full">
          <BaseFareText
            fakePercentageOff={fakePercentageOff}
            baseFare={baseFare}
          />
        </div>
      </div>
    </>
  );
};

export default CarPriceGlobalMob;
