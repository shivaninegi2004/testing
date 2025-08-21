import React from "react";
import concierge from "@/assets/image/etsImages/concierge.svg";
import reliability from "@/assets/image/etsImages/reliability.svg";
import technology from "@/assets/image/etsImages/technology.svg";
import servicePartner from "@/assets/image/etsImages/servicePartner.svg";
const ETSSupport = () => {
  const support = [
    {
      title: "Optimization",
      description: `Our team will consistently work on bettering the software by regularly checking for optimizable features.`,
      img: servicePartner.src,
    },
    {
      title: "Updates",
      description: `We keep the application up-to-date with the latest market standards.`,
      img: concierge.src,
    },
    {
      title: "Relentless Care",
      description: `Our exceptional team will continually maintain your software to prevent it from becoming fraught with slow speeds.`,
      img: reliability.src,
    },
    {
      title: "Bug Elimination",
      description: `Our team of developers frequently scans your software’s code to isolate & remove any detected bugs. The bugs will be erased without affecting the software.`,
      img: technology.src,
    },
  ];
  return (
    <div className="py-[60px]">
      <div className="w-[738px] mx-auto text-center">
        <h2 className="text-center text-[32px] font-semibold text-[#000088]">
          Our Post Launch services & Support services
        </h2>
        <p className="mt-4">
          Even after deploying commutr at your organisation, we stay by uout
          side to provide you with unparalled technical support. The following
          are a few of the post-launch services we offer for our clone apps.
        </p>
      </div>

      <div className="mt-8 flex gap-7 justify-center">
        {support?.map((item, i) => (
          <div
            key={i}
            className="p-5 rounded-[16px] w-[276px] h-[334px] flex flex-col gap-5 items-center justify-center bg-white"
            style={{
              boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px"
            }}
          >
            <img src={item.img} alt="" className="h-[80px] w-[80px]" />
            <div className="flex flex-col gap-3">
              <h3 className="text-[20px] font-semibold text-[#000088] text-center">
                {item.title}
              </h3>
              <p className="text-[#787878] text-center">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div>
        <p className="text-[20px] mt-10 mx-auto bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-white w-fit px-3 py-1 rounded-[12px]">
          <span>Schedule A Demo</span>
        </p>
      </div>
    </div>
  );
};

export default ETSSupport;
