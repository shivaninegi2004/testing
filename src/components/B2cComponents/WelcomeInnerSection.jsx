import React from "react";
import Container from "../Container/Container";

const WelcomeInnerSection = (props) => {
  const content = props?.content ?? [];

  return (
    <div className="bg-white">
      <Container>
        <div className="py-[60px]">
          {content.map((item, index) => (
            <div key={index}>
              <h2 className="text-3xl font-semibold text-[#000088] text-center mb-[28px]">
                {item?.mainTitle}
              </h2>
              <p className="text-[#717171] text-base mb-5">{item?.mainDesc}</p>
              <h2 className="text-xl font-semibold text-center text-[#000088] mb-[28px]">
                {item?.title}
              </h2>
              <p className="text-[#717171] text-base mb-5">{item?.desc}</p>
            </div>
          ))}
          <div className="text-center">
            <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
              Book Cab Now
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default WelcomeInnerSection;
