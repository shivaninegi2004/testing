import React from "react";
import OurJourneyBg from "@/assets/image/AboutImages/OurJourneyBg.svg";
import Container from "../Container/Container";
import ListedInNSE from "@/assets/image/AboutImages/ListedInNSE.svg";
import NSELogo from "@/assets/image/AboutImages/NSELogo.svg";
import wticabsLogo from "@/assets/image/AboutImages/wticabsLogo.svg";
import payments from "@/assets/image/AboutImages/payments.svg";
import calendar_month from "@/assets/image/AboutImages/calendar_month.svg";
import Growth_icon from "@/assets/image/AboutImages/Growth_icon.svg";

const OurJourney = () => {
  const bgBannerImage = {
    backgroundImage: `url(${OurJourneyBg.src})`,
  };
  return (
    <div className="bg-[#F8F8FC] py-[40px] md:py-16" style={bgBannerImage}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 md:px-0 px-4 w-full gap-10">
          <div className="shadow-[0px_4px_32px_0px_rgba(120,120,255,0.32)] rounded-xl">
            <img
              src={ListedInNSE.src}
              alt="NSE Listing Event"
              className="object-cover w-full h-[295px] rounded-tl-xl rounded-tr-xl"
            />
            <div className="flex flex-wrap justify-center gap-16 md:gap-12 m-4">
              <img
                src={NSELogo.src}
                alt="NSE Logo"
                className="w-24 sm:w-auto"
              />
              <img
                src={wticabsLogo.src}
                alt="WTi Cabs Logo"
                className="w-24 sm:w-auto"
              />
              <img
                src={NSELogo.src}
                alt="NSE Logo"
                className="hidden sm:block"
              />
              <img
                src={wticabsLogo.src}
                alt="WTi Cabs Logo"
                className="hidden sm:block"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex gap-[20px] items-center">
              <h3 className="text-[30px] md:text-[40px] font-bold text-[#333333] flex items-center gap-2 leading-[40px]">
                Listed in NSE
              </h3>
              <img className="pl-[10px] md:pl-0" src={Growth_icon.src} />
            </div>
            <p className="text-[22px] md:text-[24px] font-bold text-[#333333] mt-[14px] md:mt-[24px] leading-[32px]">
              Cherishing a historic moment at the heart of our journey!
            </p>
            <p className="text-[#808080] mt-[14px] md:mt-[24px] text-[14px] leading-[24px] text-justify">
              Founder & CEO Ashok Vashist, Managing Director Vivek Laroia, and
              our visionary Director Hema Bisht illuminate the path forward,
              lighting the candle and ringing the bell at the prestigious NSE
              India, Delhi.
            </p>

            {/* <div className="mt-[32px] md:mt-[42px] flex gap-4">
              <div className="relative w-[274px] h-[78px] bg-white shadow-[0px_3px_16px_0px_rgba(0,0,0,0.12)] rounded-lg p-4 flex items-center gap-4 md:gap-6">
                <img
                  className="w-[30px] h-[30px] md:w-auto md:h-auto"
                  src={calendar_month.src}
                />
                <div>
                  <p className="text-[#333333] text-[16px] pb-[6px] leading-[16px]">
                    Listed on
                  </p>
                  <p className="text-[#333333] font-semibold text-[14px] md:text-[24px]">
                    16 Feb 2024
                  </p>
                </div>
                <div className="absolute bottom-[-6px] left-0 w-full h-[10px] bg-[#7878FF] rounded-b-lg z-0"></div>
              </div>

              <div className="relative w-[274px] h-[78px] bg-white shadow-[0px_3px_16px_0px_rgba(0,0,0,0.12)] rounded-lg p-4 flex items-center gap-4 md:gap-6">
                <img
                  className="w-[30px] h-[30px] md:w-auto md:h-auto"
                  src={payments.src}
                />
                <div>
                  <p className="text-[#333333] text-[16px] pb-[6px] leading-[16px]">
                    Listed at
                  </p>
                  <p className="text-[#333333] font-semibold text-[14px] md:text-[24px]">
                    ₹140 - ₹144
                  </p>
                </div>
                <div className="absolute bottom-[-6px] left-0 w-full h-[10px] bg-[#7878FF] rounded-b-lg z-0"></div>
              </div>
            </div> */}

            <div className="mt-[32px] md:mt-[42px] flex gap-4">
              <div className="w-[274px] h-[78px] bg-white shadow-[0px_3px_16px_0px_rgba(0,0,0,0.12)] bg-white shadow-md rounded-xl p-4 border-b-4 border-[#7878FF] flex items-center gap-3">
                <img
                  className="w-[30px] h-[30px] md:w-auto md:h-auto"
                  src={calendar_month.src}
                />{" "}
                <div>
                  <p className="text-[#333333] text-[16px] pb-[6px] leading-[16px]">
                    Listed on
                  </p>
                  <p className="text-[#333333] font-semibold text-[14px] md:text-[24px]">
                    16 Feb 2024
                  </p>
                </div>
              </div>

              <div className="w-[274px] h-[78px] bg-white shadow-[0px_3px_16px_0px_rgba(0,0,0,0.12)] bg-white shadow-md rounded-xl p-4 border-b-4 border-[#7878FF] flex items-center gap-3">
                <img
                  className="w-[30px] h-[30px] md:w-auto md:h-auto"
                  src={payments.src}
                />{" "}
                <div>
                  <p className="text-[#333333] text-[16px] pb-[6px] leading-[16px]">
                    Listed at
                  </p>
                  <p className="text-[#333333] font-semibold text-[14px] md:text-[24px]">
                    ₹140 - ₹144
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OurJourney;
