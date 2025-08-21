import React from "react";

const ProcessFlow = () => {
  return (
    <div className="pt-[60px]">
      <h2 className="text-[#000088] text-[32px] font-semibold text-center">
        Process Flow - Spot Rentals
      </h2>
      <div className="rounded-[20px] w-full h-[460px] bg-red-500 mt-6">
        <iframe
          src="https://www.youtube.com/embed/NWyjde5jSWE"
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-[20px]"
        />
      </div>
    </div>
  );
};

export default ProcessFlow;
