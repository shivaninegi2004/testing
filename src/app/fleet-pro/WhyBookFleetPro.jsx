import React from "react";
import Container from "@/components/Container/Container";
import whyFB1 from "@/assets/image/FleetPro/whyFB1.svg";
import whyFB2 from "@/assets/image/FleetPro/whyFB2.svg";
import whyFB3 from "@/assets/image/FleetPro/whyFB3.svg";
import whyFB4 from "@/assets/image/FleetPro/whyFB4.svg";

const reasons = [
  {
    img: whyFB1.src,
    head: "Full-Service Leasing: ",
    content:
      "Fixed, predictable monthly payments without ongoing costs.",
  },
  {
    img: whyFB2.src,
    head: "Tailored Solutions: ",
    content:
      "Customized leasing plans for both corporates and individuals.",
  },
  {
    img: whyFB3.src,
    head: "Sustainability: ",
    content:
      "Eco-friendly options with a focus on electric vehicles.",
  },
  {
    img: whyFB4.src,
    head: "Comprehensive Support: ",
    content:
      "Full maintenance packages, roadside assistance, and vehicle replacements.",
  },
];

const WhyBookFleetPro = () => {
  return (
    <div className="bg-[#EDEDF3] py-16">
      <Container>
        <div className="w-full ">
          <h2 className="text-[#000088] text-2xl font-bold text-center mb-8">
            Why Choose WTi Fleet PRO?
          </h2>
          <div className="grid grid-cols-4 gap-6">
            {reasons.map((item, index) => (
              <div key={index} className="w-full">
                <img
                  src={item.img}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <p className="text-[#333333] flex text-sm mb-4">
                  <span className="inline"><span className="font-semibold">{item.head}</span>{item?.content}</span>
                </p>
              </div>
            ))}
          </div>  
        </div>
      </Container>
    </div>
  );
};

export default WhyBookFleetPro;
