import React from "react";

const BestAirport = ({text}) => {
  return (
    <div className="py-16">
      <div>
        <h2 className="text-[#000088] text-[36px] font-semibold text-center">
          {text}
        </h2>
      </div>
      <div className="mt-6 px-8 text-center">
        <p className="font-medium text-[#464646]">
          As a leader in the car rental industry, we understand that a client
          needs the best in terms of services that save both time and money
          without compromising on comfort and safety. We provide custom business
          solutions that are intended to fulfill the complete Corporate Cab
          booking requirements of our valued customers. Our Specially designed
          Airport Transfers are intended to address all the issues of safety,
          reliability, comfort, time as well savings so that your employee /
          guest / VIP’s can travel worry-free
        </p>
      </div>
    </div>
  );
};

export default BestAirport;
