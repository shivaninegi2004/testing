import React from "react";
import ISOsymbol from "@/assets/image/mobilitySolution/ISOsymbol.svg";
const ETSImplementation = () => {
  const data = [
    {
      title: "Requirement Gathering",
      subTitle: `Dedicated engagement with our sales team to understand your needs.`,
    },
    {
      title: "Payments Integration",
      subTitle: `We will support the payment gateways of your choice for easy settlements.`,
    },
    {
      title: "Notifications Integration",
      subTitle: `Fully integrating with popular services for SMS, email and push alerts.`,
    },
    {
      title: "Analytics Integration",
      subTitle: `Built-in analytics engine powered by popular third party services.`,
    },
    {
      title: "Server Setup And Backup",
      subTitle: `Dedicated engagement with our sales team to understand your needs.`,
    },
    {
      title: "Security Compliance Check",
      subTitle: `We will support the payment gateways of your choice for easy settlements.`,
    },
    {
      title: "Support & Maintenance",
      subTitle: `Fully integrating with popular services for SMS, email and push alerts..`,
    },
  ];
  return (
    <div >
      <div className="flex flex-col gap-8">
        <div className="w-[572px] mx-auto">
          <h2 className="text-[32px] text-[#000088] text-center font-semibold">
            Implementation & Launch
          </h2>
          <p className="text-[#333] text-center">
            state-of-the-art corporate transportation system is designed and
            developed to cater to diverse employee transportation requirements.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-4 ">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-[#fff] p-3 rounded-[12px] border border-[#DDDDDD]"  style={{
                boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px"
              }}
            >
              <h4 className="font-semibold text-[#000088]">
                {" "}
                {i + 1}. {item.title}
              </h4>
              <p className="text-[14px] text-[#818181] mt-2">{item.subTitle}</p>
            </div>
          ))}
          <div className="flex gap-2 items-center">
            <img src={ISOsymbol.src} alt="" />
            <p className="text-[12px] font-bold">
              <span className="text-[#000088] font-extrabold">
                ISO 27001:2013
              </span>{" "}Certified 
              <br /> Company in Employee
              <br /> Transportation Sector
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ETSImplementation;
