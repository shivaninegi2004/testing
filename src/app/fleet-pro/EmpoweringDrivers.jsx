import React from "react";
import ep1 from "@/assets/image/FleetPro/ep1.svg";
import ep2 from "@/assets/image/FleetPro/ep2.svg";
import ep3 from "@/assets/image/FleetPro/ep3.svg";
import benefitsIcon from "@/assets/image/FleetPro/benefits-icon.svg";
import tax_icon from "@/assets/image/FleetPro/tax_icon.svg";
import hand_rupee_icon from "@/assets/image/FleetPro/hand_rupee_icon.svg";
import car_repair from "@/assets/image/FleetPro/car_repair.svg";
import { MdSupportAgent } from "react-icons/md";
import Container from "@/components/Container/Container";

const epArray = [
  {
    img: ep1.src,
    desc: "Maximize your earnings with competitive rates and flexible rental structures.",
  },
  {
    img: ep2.src,
    desc: "Enjoy affordable start-up costs with minimal booking amounts and low refundable deposits.",
  },
  {
    img: ep3.src,
    desc: "Flexible timing options to suit your schedule, whether driving in the morning, evening, or night.",
  },
];
const EmpoweringDrivers = () => {
  return (
    <Container>
      <div className="w-full flex flex-col items-center justify-center gap-3 py-12">
        <h3 className="w-fit text-[#000088] text-[20px] text-center font-bold bg-[#EEEEFF] rounded-[12px] px-3 py-2">
          Fleet PRO for Drivers
        </h3>
        <h2 className="text-[36px] text-[#000088] font-medium">
          Empowering Individual Drivers
        </h2>
        <div className="w-full flex gap-4 mt-2 py-2">
          {epArray.map((item, index) => {
            return (
              <div className="w-full h-full flex flex-col gap-4" key={index}>
                <img
                  src={item.img}
                  alt="ofm"
                  className="w-[380px] h-[180px] object-cover"
                />
                <h4 className="text-[#333333]">{item.desc}</h4>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex px-8 py-10 bg-[#FAF9FF] rounded-[12px] w-full">
          <div className="w-[32%] flex flex-col items-center justify-center gap-2 pr-[6%]">
            <img
              src={benefitsIcon.src}
              alt="benefitsIcon"
              className="w-[98px] h-[80px]"
            />
            <h2 className="text-[24px] font-bold text-[#000088]">
              KEY Benefits
            </h2>
          </div>
          <div className="w-[68%] flex flex-col gap-6">
            <div className="w-full flex justify-between">
              <div className="flex gap-6 w-1/2">
                <div className="bg-[#FFE7DB] p-2 rounded-[12px] w-fit h-fit">
                  <img
                    src={hand_rupee_icon.src}
                    alt="icons"
                    className=" size-[28px]"
                  />
                </div>
                <h4 className="text-[#000000]">
                  Comprehensive maintenance and insurance coverage.
                </h4>
              </div>
              <div className="flex gap-6 w-1/2">
                <div className="bg-[#D5EBFC] p-2 rounded-[12px] w-fit h-fit">
                  <img
                    src={car_repair.src}
                    alt="icons"
                    className=" size-[28px]"
                  />
                </div>
                <h4 className="text-[#000000]">
                  Paid leave and holidays after several months.
                </h4>
              </div>
            </div>
            <div className="w-full h-[1px] bg-[#D3D3D4]"></div>
            <div className="flex w-full justify-between">
              <div className="flex gap-6 w-1/2">
                <div className="bg-[#FFF2DC] p-2 rounded-[12px] w-fit h-fit">
                  <MdSupportAgent className="text-[#DCA100] size-[28px]" />
                </div>
                <h4 className="text-[#000000]">
                  Referral bonuses for additional earnings.
                </h4>
              </div>
              <div className="flex gap-6 w-1/2">
                <div className="bg-[#D9FFEF] p-2 rounded-[12px] w-fit h-fit">
                  <img
                    src={tax_icon.src}
                    alt="icons"
                    className=" size-[28px]"
                  />
                </div>
                <h4 className="text-[#000000]">
                  Easy and transparent exit process.
                </h4>
              </div>
            </div>
          </div>
        </div>
          <button className="w-fit rounded-[12px] text-[14px] text-[#FFFFFF] px-4 py-2 bg-gradient-to-tr from-[#EB840C] to-[#EF5600]">Learn More</button>
      </div>
    </Container>
  );
};

export default EmpoweringDrivers;
