import React from "react";
import Container from "../Container/Container";
import Hatchback from "@/assets/image/AirportCounterImages/Hatchback.svg";
import Sedan from "@/assets/image/AirportCounterImages/Sedan.svg";
import SUV from "@/assets/image/AirportCounterImages/SUV.svg";
import MUV from "@/assets/image/AirportCounterImages/MUV.svg";

const MeetOurFleets = () => {
  const data = [
    {
      img: Hatchback,
      title: "Hatchback",
      type: "Hyundai I10 or similar",
    },
    {
      img: Sedan,
      title: "Sedan",
      type: "Hyundai Verna, Swift Dzire Or Similar",
    },
    {
      img: SUV,
      title: "SUV",
      type: "Hyundai Verna, Swift Dzire Or Similar",
    },
    {
      img: MUV,
      title: "MUV",
      type: "Toyota Innova Crysta",
    },
  ];
  return (
    <Container>
      <div className="md:py-[60px] py-[32px]">
        <h2 className="text-center text-[#000088] text-[32px] font-semibold pb-[32px]">
          Meet Our Fleets
        </h2>
        <div className="grid md:grid-cols-4 grid-cols-1 gap-6 md:px-0 px-[16px]">
          {data.map((item, index) => (
            <div key={index}>
              <img
                src={item?.img.src}
                className="w-full h-40 object-cover rounded-tl-[12px] rounded-tr-[12px] mb-[30px]"
              />
              <h3 className="text-[#000088] text-center text-[20px] font-semibold mb-[16px]">
                {item?.title}
              </h3>
              <p className="text-[#505050] text-center text-[16px] font-semibold px-[35px]">
                {item?.type}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default MeetOurFleets;
