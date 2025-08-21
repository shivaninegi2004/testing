import React from "react";
import Container from "@/components/Container/Container";
import { baseUrl } from "@/baseUrl";

const AirportTaxiServices = (props) => {
  const contentOne = props?.contentOne || {};
  const content = contentOne?.content || [];

  return (
    <div>
      <Container>
        <div className="py-16">
          <div className="grid grid-cols-2 gap-14">
            <div className="flex flex-col gap-5">
              {content.map((content, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <h1 className="text-[#000088] text-[20px] font-bold">
                    {content?.title}
                  </h1>
                  <p className="text-[#333] text-[16px]">{content?.desc}</p>
                </div>
              ))}
            </div>
            <div className=" relative">
              <img
                src={baseUrl.baseUrl + contentOne?.img}
                className="h-full w-full object-cover rounded-[12px]"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AirportTaxiServices;
