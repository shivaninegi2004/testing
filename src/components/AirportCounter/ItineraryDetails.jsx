import React from "react";

const ItineraryDetails = ({ itineraries, Maintitle }) => {
  return (
    <div className="md:px-0 px-[16px]">
      <h2 className="text-center text-[#000088] md:text-[32px] text-[26px] font-semibold pb-[32px]">{Maintitle}</h2>
      <div className="grid md:grid-cols-3 gap-6 md:pb-[60px]">
        {itineraries.map((itinerary, index) => (
          <div
            key={index}
            className="gap-4 flex bg-[#fff] rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={itinerary.img}
              alt={itinerary.title}
              className="w-[40%] h-[100%] object-cover rounded-tl-[10px] rounded-tr-none rounded-bl-[10px]"
            />
            <div className="py-[10px]">
              <h2 className="text-[18px] font-semibold mb-[8px] leading-[24px]">{itinerary.title}</h2>
              <p className="pb-[4px] text-[12px] text-[#7f7f7f]">
                <span className="text-[#333333]">Opening Hours:</span> {itinerary.openingHours}
              </p>
              <p className="pb-[4px] text-[12px]  text-[#7f7f7f] leading-[20px]">
                <span className="text-[#333333]">Entry Fees:</span> {itinerary.entryFees}
              </p>
              <p className="pb-[4px] text-[12px]  text-[#7f7f7f] leading-[20px]">
                <span className="text-[#333333]">Best Time to Visit:</span> {itinerary.bestTime}
              </p>
              <p className="pb-[4px] text-[12px]  text-[#7f7f7f] leading-[20px]">
                <span className="text-[#333333]">Opening Days:</span> {itinerary.openingDays}
              </p>
              <p className="pb-[4px] text-[12px]  text-[#7f7f7f] leading-[20px]">
                <span className="text-[#333333]">Cordinates:</span> {itinerary.cordinates}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItineraryDetails;
