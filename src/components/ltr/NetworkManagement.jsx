import React from "react";
import networkManagement from "@/assets/image/ltrImages/networkManagement.svg";

const NetworkManagement = () => {
  return (
    <div className="py-[60px]">
      <>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <img src={networkManagement.src} alt="" />
          </div>
          <div>
            <p className="text-[20px] text-[#333] font-semibold">Case Study</p>
            <h2 className="text-[32px] text-[#000088] font-semibold">
              Enhancing Network Management with WTiCabs&apos; Monthly Rentals
            </h2>
            <div className="flex gap-8 mt-5">
              <div className="bg-[#FFF6DC] p-4 text-[#333333] rounded-[12px] border-b-2 border-r-2 border-[#FFCD43]">
                <h4 className="text-[20px] font-semibold">Client</h4>
                <p className="mt-2 ">A Leading Network Management Company</p>
              </div>
              <div className="bg-[#EBFFDC] p-4 text-[#333333] rounded-[12px]  border-b-2 border-r-2 border-[#5CD300]">
                <h4 className="text-[20px] font-semibold">Service</h4>
                <p className="mt-2 ">
                  Fixed Rentals for 24/7 Engineer Availability
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 mt-10">
          {/* Challenge */}
          <div className="bg-[#FFEDED] px-6 py-8 text-[#333333] rounded-[12px]  border-b-2 border-r-2 border-[#B30000]">
            <div className="flex gap-5">
              <h4 className="text-[20px] font-semibold text-[#B30000] w-[134px] whitespace-nowrap">
                Challenge -
              </h4>
              <p className="text-[#444] w-full">
                The client, a large network management company, faced
                significant challenges in ensuring their engineers were
                available 24/7, especially in remote locations. They needed a
                reliable transportation solution that could provide
                chauffeur-driven cabs at any time, regardless of the urgency or
                location. Managing multiple vendors and ensuring compliance with
                all statutory requirements added to their operational
                complexities.
              </p>
            </div>
          </div>
          {/* Solution */}
          <div className="bg-[#FDFFED] px-6 py-8 text-[#333333] rounded-[12px]  border-b-2 border-r-2 border-[#C59000]">
            <div className="flex gap-5">
              <h4 className="text-[20px] font-semibold text-[#C59000] w-[134px] whitespace-nowrap">
                Solution -
              </h4>
              <div className="text-[#444] w-full">
                <p>
                  WTiCabs stepped in to provide a comprehensive fixed rental
                  solution tailored to the client&apos;s needs.
                </p>
                <p>We offered:</p>
                <ul className="list-disc ml-5 flex flex-col gap-2">
                  <li>
                    Ensured that chauffeur-driven cabs were{" "}
                    <span className="font-semibold">
                      available round-the-clock
                    </span>
                    , even in the{" "}
                    <span className="font-semibold">remotest locations</span>.
                  </li>
                  <li>
                    Simplified operations by providing a{" "}
                    <span className="font-semibold">
                      dedicated point of contact
                    </span>
                    , eliminating the hassle of managing multiple vendors.
                  </li>
                  <li>
                    <span className="font-semibold">
                      Handled all compliances
                    </span>
                    , including chauffeurs, vehicles, HR, and other statutory
                    requirements.
                  </li>
                  <li>
                    Conducted{" "}
                    <span className="font-semibold">training for drivers</span>{" "}
                    from professional institutes, ensuring adherence to the
                    client&apos;s policies.
                  </li>
                  <li>
                    Implemented{" "}
                    <span className="font-semibold">contingency plans</span> for
                    vehicle breakdowns,{" "}
                    <span className="font-semibold">set-up garage</span> for any
                    emergencies.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Results */}
          <div className="bg-[#F1FBFF] px-6 py-8 text-[#333333] rounded-[12px]  border-b-2 border-r-2 border-[#159BD1]">
            <div className="flex gap-5">
              <h4 className="text-[20px] font-semibold text-[#159BD1] w-[134px]  whitespace-nowrap">
                Results -
              </h4>
              <div className="text-[#444] w-full">
                <ul className="list-disc ml-5 flex flex-col gap-2">
                  <li>
                    Improved overall transportation
                    <span className="font-semibold">efficiency by 35%</span>,
                    leading to timely responses to network issues.
                  </li>
                  <li>
                    Ensured{" "}
                    <span className="font-semibold">100% compliance</span> with
                    all statutory requirements, reducing legal risks.
                  </li>
                  <li>
                    Increased satisfaction among engineers with{" "}
                    <span className="font-semibold">
                      reliable and comfortable
                    </span>
                    commute services.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Conclusion */}
          <div className="bg-[#fff] px-6 py-8  text-[#333333] rounded-[12px]  border-b-2 border-r-2 border-[#4CC501]">
            <div className="flex gap-5">
              <h4 className="text-[20px] font-semibold text-[#4CC501] w-[134px]  whitespace-nowrap">
                Conclusion -
              </h4>
              <p className="text-[#444] w-full">
                WTiCabs fixed rental solution provided the client with a
                reliable and efficient transportation service, ensuring their
                engineers were always available when needed.
              </p>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default NetworkManagement;
