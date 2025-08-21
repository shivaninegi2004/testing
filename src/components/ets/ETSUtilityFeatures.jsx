import React from "react";
import AppScreenWithHand from "@/assets/image/mobilitySolution/AppScreenWithHand.svg";
import Arrow from "@/assets/image/mobilitySolution/arrow.svg";
import Container from "../Container/Container";

const ETSUtilityFeatures = () => {
  const data = [
    {
      title: "Manager Approval",
      subTitle: `Manager can approve a request via email link`,
    },
    {
      title: "Trip Merging",
      subTitle: `Merge multiple requests to optimize cab allocation or tackle cab unavailability`,
    },
    {
      title: "Vendor Workflow",
      subTitle: `First-accept-first-get flow - First vendor to accept gets the booking.`,
    },
    {
      title: "Trip Acceptance",
      subTitle: `Vendor to accept or reject a trip before cab allocation`,
    },
    {
      title: "Cut-off Configurations",
      subTitle: `Cut-offs for various actions- booking, cancellation, vendor and cab allocation`,
    },
    {
      title: "Access Restrictions",
      subTitle: `Access based on cities, offices can be configured for vendor, transport manager etc.`,
    },
  ];
  return (
    <div className="">
      <div className="relative">
        <img src={Arrow.src} alt="" className="absolute left-36 z-20 -top-20" />
        <img src={AppScreenWithHand.src} alt="" className="absolute z-10" />
      </div>
      <Container>
        <div className="flex items-end justify-end">
          <div className="bg-white w-[926px] h-fit p-8 rounded-[20px]">
            <h2 className="text-[32px] text-[#000088] font-semibold">
              Additional Utility Features
            </h2>
            <p className="text-[#868686] font-medium mt-6 mb-9">
              Our team of highly experienced developers works to build a robust
              application for managing the operations in the quickest time
              possible. Their several years of experience helped us come up with
              the most reliable solution in the industry. We also work on the
              integration of add-ons as per your request for the best quote
              possible.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {data.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#fafafa] p-3 rounded-[12px] border border-[#DDDDDD]"
                  style={{
                    boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                  }}
                >
                  <h4 className="font-semibold">
                    {i + 1}. {item.title}
                  </h4>
                  <p className="text-[12px] text-[#818181] mt-2">
                    {item.subTitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ETSUtilityFeatures;
