import React from "react";
import CitiBank from "@/assets/image/AboutImages/CitiBank.svg";
import HSBC from "@/assets/image/AboutImages/HSBC.svg";
import Binary_Semantics from "@/assets/image/AboutImages/Binary_Semantics.svg";
import Microsoft_img from "@/assets/image/AboutImages/Microsoft_img.svg";
import Container from "../Container/Container";
import Marquee from "react-fast-marquee";
const Company = [
  {
    image: CitiBank.src,
  },
  {
    image: HSBC.src,
  },
  {
    image: Binary_Semantics.src,
  },
  {
    image: Microsoft_img.src,
  },
  {
    image: CitiBank.src,
  },
  {
    image: HSBC.src,
  },
  {
    image: Binary_Semantics.src,
  },
];
const CollabrateCompany = () => {
  return (
    <div className="overflow-hidden bg-white py-[32px] shadow-lg">
      <Container>
        <Marquee gradient={false} speed={50}>
          {Company.map((Company, i) => {
            return (
              <div key={i} className="flex flex-col items-center mx-4 md:mx-6">
                <img src={Company.image} alt="" className=" w-[80px] h-auto md:w-auto md:h-auto" />
              </div>
            );
          })}
        </Marquee>
      </Container>
    </div>
  );
};

export default CollabrateCompany;
