import React from "react";

const OperationalSolution = () => {
  const data = [
    {
      title: "Scheduling",
      subTitle: `Self / SPOC Rostering I Automated Sync I Single Sign on`,
    },
    {
      title: "Routing",
      subTitle: `Geo-Code Based Routing I Learning Based Routing I Fair Vendor Allocation I Escort Optimization`,
    },
    {
      title: "E-Trip Sheet",
      subTitle: `Paperless Operations I Navigation Support I No Show Workflow I Number masked Calling`,
    },
    {
      title: "Tracking",
      subTitle: `Delay Prediction I Live Tracking I Vendor Tracking portal`,
    },
    {
      title: "Security",
      subTitle: `Centralized Security Command Centre I SOS Feature I Geo fence I Other Customised alerts`,
    },
    {
      title: "Billing",
      subTitle: `Automated Billing I Maker - Checker Workflow I Cost Centre Bill back I Vendor Access`,
    },
    {
      title: "Reporting",
      subTitle: `Self / SPOC Rostering I Automated Sync I Single Sign on`,
    },
    {
      title: "Compliance",
      subTitle: `Indemnification for self-transport I Blacklisting Of Drivers I Vehicle & Driver Compliance I Automated alerts`,
    },
    {
      title: "Mobile App",
      subTitle: `Safe Reach Confirmation I Trip Feedback I Scheduling I SOS Alarm I Tracking`,
    },
  ];
  return (
    <div className="py-[60px]">
      <div>
        <h2 className="text-[36px] text-[#000088] text-center font-semibold -mb-4">
          Operational Solution
        </h2>
        <div className="grid grid-cols-3 gap-8 mt-10">
          {/*  */}
          {data.map((item, i) => {
            return (
              <div key={i} className="bg-white rounded-[12px] p-4 hover:scale-105 transition-all"  style={{
                boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px"
              }}>
                <h3 className="text-[#000088] text-[20px] font-semibold">
                  {item.title}
                </h3>
                <p className="text-[#333333] mt-1">{item.subTitle}</p>
              </div>
            );
          })}
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default OperationalSolution;
