import React from "react";

const DriverCabsDetails = () => {
  return (
    <div className="w-full py-6 px-4 bg-white rounded-[8px] shadow-[0px_3px_16px_0px_#00000029] mb-10">
      <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-4">
        Driver and Cab Details
      </h3>
      <p className="text-[#707070] text-[16px] font-medium leading-[20px]">
        Cab operator will be assigned on booking completion. Cab and driver
        details will be shared up to 30 mins prior to departure.
      </p>
      <div className="bg-[#ECECFF] p-3 w-full rounded-[8px] mt-3">
        <h4 className="text-[#434343] text-[16px] font-medium leading-[20px] mb-4">
          Some points to note for CNG vehicles before your travel:
        </h4>
        <ul className="flex flex-col gap-2">
          <li className="flex items-baseline">
            <span className="size-[6px] bg-[#434343] inline-block me-1 rounded-[50%] -mt-[4px]"></span>
            <span className="text-[#434343] text-[14px] font-normal leading-[18px]">
              On longer journeys refill breaks are required which typically last
              30+ minutes because of fewer stations and longer queues.
            </span>
          </li>
          <li className="flex items-start">
            <span className="size-[6px] bg-[#434343] inline-block me-1 rounded-[50%] -mt-[4px]"></span>
            <span className="text-[#434343] text-[14px] font-normal leading-[18px]">
              Diesel cabs have stronger ACs as compared to CNG vehicles.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DriverCabsDetails;
