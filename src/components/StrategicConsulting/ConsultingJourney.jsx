import React from "react";
import Container from "../Container/Container";
import StrategicBanner_last from "@/assets/image/strategicImages/StrategicBanner_last.svg";

const ConsultingJourney = () => {
  return (
    <div>
      <Container>
        <div className="grid grid-cols-2 gap-8 py-[60px]">
          <div>
            <h2 className="text-[#000088] text-[32px] font-semibold pb-[22px]">
              Start Your Consulting Journey with WTiCabs
            </h2>
            <p className="text-[#333333] text-[16px] font-semibold">
              At WTiCabs, we are dedicated to delivering strategic consulting
              and advisory services that help businesses optimize their mobility
              solutions. Here&apos;s how we initiate our consulting process:
            </p>
          </div>
          <div>
            <img src={StrategicBanner_last.src}></img>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ConsultingJourney;
