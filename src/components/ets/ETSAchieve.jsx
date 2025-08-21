import React from "react";
import Check from "@/assets/image/mobilitySolution/Check.svg";
const ETSAchieve = () => {
  const data = [
    "100% Customizable Solution",
    "Launched On Both Android & IOS Platform",
    "Flexible And Cost-effective",
    "Trinity Of Apps : Driver, Admin, & Rider",
    "Dedicated Admin Panel",
    "Fully Functional Dispatcher Panel",
  ];
  return (
    <div className="py-[60px]">
      <div className="w-[908px] mx-auto text-center">
        <h2 className="text-center text-[32px] font-semibold text-[#000088]">
          Achieve the Best with Commutr
        </h2>
        <p className="mt-4 text-[#777]">
          Commutr is a Employee Transportation SAAS based end to end enterprise
          tool to manage and control the staff transportation operations for the
          large corporate. It is a seamless integration of all the activities
          form selecting a right vendor to app based scheduling, billing and
          payments.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-[30px] mt-12">
        {data.map((item, i) => {
          return (
            <div
              key={i}
              className="bg-white flex items-center gap-5 px-6 py-3 rounded-[12px] hover:scale-110 transition-all"
              style={{
                boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
              }}
            >
              <img src={Check.src} alt="" className="w-[52px] h-[52px] " />

              <h4 className="text-[#474747] text-[20px]">{item}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ETSAchieve;
