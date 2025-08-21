import Container from "@/components/Container/Container";
import React from "react";
import EastIcon from "@mui/icons-material/East";
import WhatIncludes from "@/components/WhatIncludes/WhatIncludes";
import DriverCabsDetails from "../../components/DriverCabDetails/DriverCabsDetails";
import ChooseExtra from "@/components/ChooseExtra/ChooseExtra";
import SignUpOrLoginStripe from "../../components/SignUpOrLoginStripe/SignUpOrLoginStripe";
import VehicleCard from "../../components/VehicleCard/VehicleCard";
import TripDetailForm from "../../components/TripDetailForm/TripDetailForm";
import BrandPromotionalCard from "../../components/BrandPromotionCard/BrandPromotionalCard";
import PaymentCardTripReview from "@/components/PaymentCardTripReview/PaymentCardTripReview";
import CountDownBar from "@/components/CountDownBar/CountDownBar";
import StepperBar from "@/components/StepperBar/StepperBar";
import PaymentCardModify from "./PaymentCardModify";

const TripReview = () => {

  return (
    <div className="mt-14 bg-[#EDEDF3]">
        {/* <div className="bg-white w-full h-[5rem] mt-[70px] flex px-[4.6rem]">
          <StepperBar />
        </div> */}
      <section>
        <Container>
          <div className="grid grid-cols-[8fr_4fr] pt-8 pb-2 gap-8">
            <div id="leftSectionWithExtras" className="flex flex-col ">
              <p className="bg-[#FFF1E6] rounded-[12px] text-[14px] text-[#4D4D4D] font-medium mb-8 px-[12px] py-3 leading-12"><span className="font-semibold">Please note: </span> Modifying your booking may result in a change to the total rental amount based on availability, selected vehicle, rental duration, or other adjustments. The final amount will be recalculated and reflected at the time of modification.&quot;</p>
              <div className="relative">
                {/* <CountDownBar /> */}
                <div className="z-20 relative">
                  <VehicleCard />
                </div>
              </div>
              <WhatIncludes />
              {/* <DriverCabsDetails /> */}
              <ChooseExtra />
            </div>
            <div name="rightSection">
             <PaymentCardModify />
            </div>
          </div>
          <div className="w-[100%] pb-10">
            <BrandPromotionalCard />
          </div>
        </Container>
      </section>
    </div>
  );
};

export default TripReview;
