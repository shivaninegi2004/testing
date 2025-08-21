import React from "react";
import VIP from "@/assets/image/iconsImage/vip.svg";
import liveTrack from "@/assets/image/iconsImage/liveTrack.svg";
import updating from "@/assets/image/iconsImage/updating.svg";
import secure from "@/assets/image/iconsImage/secure.svg";
import booking from "@/assets/image/iconsImage/booking.svg";
import request from "@/assets/image/iconsImage/request.svg";
import alert from "@/assets/image/iconsImage/alert.svg";
import realTime from "@/assets/image/iconsImage/realTime.svg";

const KeyFeature = () => {
  const data = [
    {
      img: VIP.src,
      title: "VIP Booking",
      desc: `Book luxury cars for your most awaited and VIP guests.`,
    },
    {
      img: realTime.src,
      title: "Real-time Updates",
      desc: `Get real-time updates about the minute modifications.`,
    },
    {
      img: liveTrack.src,
      title: "Live Tracking",
      desc: `Live updates to all the users.`,
    },
    {
      img: updating.src,
      title: "Updating Last Minute Changes",
      desc: `Update last minute changes from the users, as per convenience to make the ride comfortable.`,
    },
    {
      img: booking.src,
      title: "User Friendly App",
      desc: `Gives employees the comfort of home to office cabs with WTicabs employee transport service.`,
    },
    {
      img: secure.src,
      title: "Security and Compliance",
      desc: `Being 100% compliant is our utmost priority which is delivered par excellence in our event transportation management solution.`,
    },
  ];

  return (
    <div>
      <h2 className="text-center text-[#000088] font-bold text-[32px]">
        Key Features
      </h2>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {data.map((item, i) => (
          <div key={i} className="bg-white px-6 py-7 rounded-[12px]" style={{boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px"}}>
            <img src={item.img} alt="" />
            <h3 className="text-[#000088] text-[20px] font-semibold mt-3 mb-1">{item.title}</h3>
            <p className="text-[#333]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyFeature;
