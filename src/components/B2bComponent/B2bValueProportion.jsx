import React from "react";
import UserIcon from "@/assets/image/B2bImages/users.svg";
import IndiaIcon from "@/assets/image/B2bImages/india.svg";
import HeadPhone from "@/assets/image/B2bImages/headPhone.svg";
import Employee from "@/assets/image/B2bImages/employee.svg";
import Car from "@/assets/image/B2bImages/car.svg";
import CorporateEmployee from "@/assets/image/B2bImages/corporateEmployee.svg";
const B2bValueProportion = () => {
  const data = [
    {
      text: "Pan-India Presence",
      icon: IndiaIcon.src,
    },
    {
      text: "More than 10000 Fleet",
      icon: Car.src,
    },
    {
      text: "500+ Clients",
      icon: UserIcon.src,
    },
    {
      text: "24*7 Call Support",
      icon: HeadPhone.src,
    },
    {
      text: "1000+ Employees",
      icon: Employee.src,
    },
  ];
  return (
    <div className="py-[60px] rounded-[12px] w-full bg-white flex flex-col gap-10">
      <div className="text-center">
        <h2 className="font-semibold text-[32px] text-[#000088] mb-10">
          Value Proposition
        </h2>
      </div>
      {/* our support and expansion */}
      <div className="flex items-center justify-center gap-[10px]">
        {data?.map((item, i) => (
          <div
            key={i}
            className="w-[224px] h-[124px] border rounded-[12px] border-[#D1D1FF] flex items-center justify-center relative"
          >
            <span className="absolute -top-[50px] bg-white shadow-md rounded-full p-4 h-[80px] w-[80px] flex items-center justify-center z-10 ">
              <img src={item.icon} alt="" className="w-[44px] h-[44px]" />
            </span>{" "}
            <h4 className="text-[#000088] font-semibold text-[20px]">
              {item.text}
            </h4>
          </div>
        ))}
      </div>
      {/* image and content */}
      <div className="grid grid-cols-2 items-center px-5 gap-10">
        <div>
          <img src={CorporateEmployee.src} alt="" />
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-[#000088] text-[24px]">
            Rent {"–"} Ride {"–"} Rejoice
          </h3>
          <p className="text-[#404057] text-justify">
            While we are a young company, we have been growing across the nation
            since 2010. Today WTicabs is one of the largest & fastest growing
            people transportation companies in the country with a commitment to
            exceed our customer&apos;s expectations for the service and overall value
            proposition in people transportation. WTicabs provides integrated
            people transportation with the objective of providing best in class
            quality of service with an unmatched network spanning in 200+ cities
            of India. The operations are carried out with a large fleet of
            on-road and robust technology platforms
          </p>
        </div>
      </div>
    </div>
  );
};

export default B2bValueProportion;
