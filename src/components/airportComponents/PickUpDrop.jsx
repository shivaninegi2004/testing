import React from "react";
import pickDrop from "@/assets/image/B2bImages/pickDrop.svg";
import Meeting from "@/assets/image/B2bImages/meeting.svg";
import Arrived from "@/assets/image/B2bImages/arrived.svg";
import Airport from "@/assets/image/B2bImages/bookingAirport.svg";
const PickUpDrop = () => {
  const data = [
    {
      img: Airport.src,
      title: `Booking Your Airport Taxi`,
      description: `Get immediate confirmation. You can cancel for free up to 03 hours before your scheduled pick-up time`,
    },
    {
      img: Meeting.src,
      title: `Meet & Greet`,
      description: `Get immediate confirmation. You can cancel for free up to 03 hours before your scheduled pick-up time`,
    },
    {
      img: Arrived.src,
      title: `Your Destination Has Arrived!`,
      description: `We drop you to your destination with utmost convenience & safety - no waiting in line, no figuring out public transport`,
    },
  ];
  return (
    <div className="py-[60px] bg-white">
      <div >
        <h2 className="text-[#000088] text-[28px] font-semibold text-center">
          Corporate Airport Pickup & Drop Services with WTicabs Made Easy
        </h2>
        <div className="w-full rounded-[12px] grid grid-cols-2 max-md:grid-cols-1 gap-7 mt-10">
          <div className="flex flex-col gap-7 ">
            {data.map((item, i) => {
              return (
                <div key={i} className="p-4 border rounded-[12px]">
                  <div className="flex gap-7 items-center ">
                    <p className="bg-[#F6F6FF] h-[84px] w-[84px] flex items-center justify-center rounded-[8px]">
                      <img
                        src={item.img}
                        alt=""
                        className="h-[60px] w-[60px]"
                      />
                    </p>
                    <div>
                      <h4 className="text-[#000088] text-[24px] font-semibold">
                        {item.title}
                      </h4>
                      <p className="text-[14px] text-[#5b5b5b] mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="">
            <img src={pickDrop.src} alt="" className="w-[560px] h-[440px] object-fill" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PickUpDrop;
