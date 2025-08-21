import React from "react";
import Container from "@/components/Container/Container";
import FleetProBanner from "./FleetProBanner";
import FleetProBannerImg from "@/assets/image/FleetPro/FleetProBannerImg.svg"
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import FleetProDriver from "@/assets/image/FleetPro/FleetProDriver.svg"
import FleetProService1 from "@/assets/image/FleetPro/FleetProService1.svg"
import FleetProService2 from "@/assets/image/FleetPro/FleetProService2.svg"
import FleetManagement from "./FleetManagement";
import EmpoweringDrivers from "./EmpoweringDrivers";
import WhyBookFleetPro from "./WhyBookFleetPro";
import EffortlessLuxury from "./EffortlessLuxury";
import Contact from "@/section/Contact/Contact";
import googleFeedback from "@/assets/image/ltrImages/googleFeedback.svg";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";

const bgBannerImage = {
    backgroundImage: `url(${FleetProBannerImg.src})`,
  };

  const serviceWeOffer = [
    {
      img: FleetProService1.src,
      title: "Fleet-pro for Corporates",
      desc: "We offer bespoke leasing options for both corporate clients and individuals, providing an all-inclusive,....."
    },
    {
      img: FleetProService2.src,
      title: "Fleet Pro for our Service Partners",
      desc: "We offer bespoke leasing options for both corporate clients and individuals, providing an all-inclusive,....."
    }
  ]
  

const FleetProPage = () => {
  return (
    <div className=" mx-auto bg-[#EDEDF3]">
      <div
        className="w-full h-[540px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] bg-cover"
        style={bgBannerImage}
      >
        <Container>
          <FleetProBanner />
        </Container>
      </div>
      <div className="bg-white">
        <BreadCrumbOther />
      </div>
      <Container>
      <div className="w-full py-16 ">
        <div className="flex gap-4">
          <div name="left" className="w-[50%] flex flex-col gap-3">
            <h2 className="text-[28px] text-[#000088] font-bold">
              Fleet Pro: Your Premier Fleet Management Solution
            </h2>
            <p className="text-[#333333] ">
              Welcome to Fleet Pro, a leading Fleet Management Company offering
              comprehensive Fleet Management Services and Fleet Mobility
              Solutions. Whether you&#39;re a driver looking for flexible
              opportunities or a corporate entity seeking reliable fleet
              management, Fleet Pro has you covered.
            </p>
          </div>
          <div name="right" className="w-[50%] h-full relative" >
              <img
                src={FleetProDriver.src}
                alt="Driver"
                className="rounded-[12px] object-cover w-full h-[280px]"
              />
              <img
                src={googleFeedback.src}
                alt=""
                className="absolute -left-8 -bottom-[20%] h-[100px]"
              />
          </div>
        </div>
      </div>
      </Container>

      <div className="w-full bg-white pt-10 pb-16">
        <h2 className="text-[32px] text-[#000088] font-bold text-center pb-8">
          Services We Offer
        </h2>
        <div className="flex gap-8 px-[4%]">
          {serviceWeOffer.map((item, index) => {
            return (
              <div
                key={index}
                className="shadow-[0px_0px_40px_0px_#00008833] p-3 rounded-[12px] bg-white flex gap-3"
              >
                <img
                  src={item.img}
                  alt="FleetProService"
                  className="p-1 rounded-[12px] object-cover"
                />
                <div className="w-full flex flex-col gap-4">
                  <h3 className="font-bold text-[24px] text-[#000088] leading-[32px]">
                    {item.title}
                  </h3>
                  <p className="text-[#333333] text-[14px]">{item.desc}</p>
                  <button className="w-fit rounded-[12px] text-[14px] text-[#FFFFFF] px-4 py-2 bg-gradient-to-tr from-[#EB840C] to-[#EF5600]">
                    Read More
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Container>
        <FleetManagement />
      </Container>
      <div className="bg-white">
        <EmpoweringDrivers />
      </div>
      <WhyBookFleetPro />
      <Contact />
      <B2BFaqSection tripCode={15} />
      <EffortlessLuxury />
    </div>
  );
};

export default FleetProPage;
