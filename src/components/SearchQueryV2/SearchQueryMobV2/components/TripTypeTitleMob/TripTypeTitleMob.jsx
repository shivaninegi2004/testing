import React from "react";

const TripTypeTitleMob = ({ tripCode }) => {
  return (
    <>
      <div className="flex justify-center w-full">
        <h2 className="text-[#000] text-[20px] leading-[24px] font-semibold">
          {/* Airport Cabs */}

          {parseInt(tripCode) == 0 || parseInt(tripCode) == 1
            ? "Outstation Cabs"
            : parseInt(tripCode) == 2
            ? "Airport Cabs"
            : parseInt(tripCode) == 3
            ? "Hourly Rental"
            : ""}
        </h2>
      </div>
    </>
  );
};

export default TripTypeTitleMob;
