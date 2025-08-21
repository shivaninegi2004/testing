import React from "react";
import Container from "@/components/Container/Container";
import { baseUrl } from "@/baseUrl";

const    AirportTaxiServices = (props) => {
  const contentOne = props?.contentOne || {};
  const content = contentOne?.content || [];

  return (
    <div>
      <Container>
        <div className="pt-[60px] pb-[90px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
            <div className="flex flex-col gap-5">
              {content.map((content, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <h2 className="text-[#000088] text-[24px] font-bold">
                    {content?.title}
                  </h2>
                  <p className="text-[#333] text-[16px]">{content?.desc}</p>
                </div>
              ))}
            </div>
            <div className="relative">
              <img
                src={baseUrl.baseUrl + contentOne?.img}
                className="h-full w-full object-cover rounded-[12px]"
              />
              <div className="text-sm inline-flex items-center justify-center text-[#fff] font-black rounded-xl relative py-1 px-3 z-10 w-[280px]">
                <div className="text-[#fff] absolute -bottom-5 -left-5 rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[25px]">
                  <div className="absolute top-[-7%] left-[3%] w-[100%] h-[100%] bg-[#EB840C] rounded-xl opacity-40 z-[-1] transform  transition-all ease-out"></div>
                  <p className="text-[40px] font-[900] mb-[20px]">
                    {contentOne?.experience}+
                  </p>
                  <span className="text-[24px] sm:text-[24px] font-[600]">
                    Years Experience
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AirportTaxiServices;
