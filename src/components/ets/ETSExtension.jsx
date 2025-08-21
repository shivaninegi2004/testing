import React from "react";
import concierge from "@/assets/image/etsImages/concierge.svg";
import reliability from "@/assets/image/etsImages/reliability.svg";
import technology from "@/assets/image/etsImages/technology.svg";
import servicePartner from "@/assets/image/etsImages/servicePartner.svg";
const ETSExtension = () => {
  const premiumEmployee = [
    {
      title: "Full Service Partner",
      description: `WTicabs offer cost-effective Employee transportation solutions for corporates of any size, customized as per the client’s requirements.`,
      img: servicePartner.src,
    },
    {
      title: "Personal Concierge",
      description: `Our dedicated Account Managers along with the service experts are available for you at all times (24*7) on calls, SMS or emails.`,
      img: concierge.src,
    },
    {
      title: "Reliability Guarantee",
      description: `We treat safety and security as part of a responsible business program, so it’s a key pillar to being reliable when it comes to all the process we follow.`,
      img: reliability.src,
    },
    {
      title: "Powered by Technology",
      description: `Out In-house Employee Transportation App for automating end to end transport operations and thus eliminating wastage & pilferage.`,
      img: technology.src,
    },
  ];
  return (
    <div>
      <h2 className="text-center text-[32px] font-semibold text-[#000088]">
        Imagine WTicabs as an extension of your team
      </h2>
      <div className="mt-8 flex gap-7 justify-center">
        {premiumEmployee?.map((item, i) => (
          <div
            key={i}
            className="p-5 rounded-[16px] w-[276px] h-[334px] flex flex-col gap-5 items-center justify-center"
            style={{
              boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px"  }}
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
    </div>
  );
};

export default ETSExtension;
