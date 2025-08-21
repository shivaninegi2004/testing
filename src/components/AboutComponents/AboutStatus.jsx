import React from "react";

const AboutStatus = () => {
  const objData = [
    {
      title: "10M+",
      subText: "Happy Customers",
    },
    {
      title: "2M+",
      subText: "Successful Rides",
    },
    {
      title: "4.9/5",
      subText: "Average Customer Rating",
    },
    {
      title: "2000+",
      subText: "luxury vehicles",
    },
    {
      title: "25+",
      subText: "Operating in cities",
    },
  ];
  return (
    <div className="flex flex-col sm:flex-row items-center justify-evenly p-5">
      {objData.map((item, i, arr) => (
        <React.Fragment key={i}>
          <div key={i} className="text-center pb-[20px] md:pb-0">
            <h3
              className="text-[#212F62] font-extrabold text-[24px] leading-[40px]"
            >
              {item.title}
            </h3>
            <h4 className="text-[14px] text-[#A4A4A4] leading-[20px]">{item.subText}</h4>
          </div>
          {i != arr.length - 1 && (
            <span className="hidden md:inline text-[#D9B956] text-[40px] font-thin">|</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default AboutStatus;
