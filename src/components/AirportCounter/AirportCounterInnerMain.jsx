import React from "react";
import AirportCounter1 from "@/assets/image/AirportCounterImages/AirportCounter1.svg";
import AirportCounter2 from "@/assets/image/AirportCounterImages/AirportCounter2.svg";
import AirportCounter3 from "@/assets/image/AirportCounterImages/AirportCounter3.svg";
import Support from "@/assets/image/AirportCounterImages/Support.svg";
import EasyPayment from "@/assets/image/AirportCounterImages/EasyPayment.svg";
import OnArrivalBooking from "@/assets/image/AirportCounterImages/OnArrivalBooking.svg";
import BaggageCheckCounter from "@/assets/image/AirportCounterImages/BaggageCheckCounter.svg";

const features = [
  {
    icon: Support,
    title: "24x7",
    subtitle: "Support",
    bgColor: "bg-[#FFF8E8]",
  },
  {
    icon: EasyPayment,
    title: "Easy",
    subtitle: "Payments",
    bgColor: "bg-[#E6FFED]",
  },
  {
    icon: OnArrivalBooking,
    title: "On Arrival",
    subtitle: "Booking",
    bgColor: "bg-[#E3EBFF]",
  },
  {
    icon: BaggageCheckCounter,
    title: "20+ Airport",
    subtitle: "Counters",
    bgColor: "bg-[#F6DDFF]",
  },
];

const AirportCounterInnerMain = () => {
  return (
    <div className="md:pt-[60px] md:pb-[12px] pt-[32px] md:px-0 px-[16px] pb-[32px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
        <div className="flex flex-col">
          <div className="flex flex-col gap-[16px]">
            <h2 className="text-[#000088] text-[31px] font-semibold">
              Our Airport Counters - WTicabs
            </h2>
            <p className="text-[#333] text-[16px] mb-[28px]">
              WTicabs has a strong presence with dedicated airport counters
              across the nation, ensuring seamless travel for passengers. Our
              counters are strategically located at major airports, offering
              24/7 assistance, instant cab bookings, and hassle-free airport
              transfers. Whether you need a ride to your hotel, business
              meeting, or home, our professional team is ready to assist. With
              reliable service, well-maintained fleets, and transparent pricing,
              we guarantee a stress-free travel experience. Experience quick
              bookings, priority pickups, and top-notch customer support at
              WTiCabs airport counters nationwide.
            </p>
          </div>

          <div className="grid grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-[12px] mb-[24px] items-center"
              >
                <img
                  className={`p-[12px] md:h-[72px] h-[62px] w-[72px] md:w-[72px] rounded-[50px] ${feature?.bgColor}`}
                  src={feature?.icon.src}
                />
                <p className="md:text-[16px] text-[14px] font-normal">
                  <span className="md:text-[24px] text-[16px] font-bold">
                    {feature?.title}{" "}
                  </span>
                  {feature?.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <img className="mb-[12px]" src={AirportCounter1.src} />
          <div className="grid grid-cols-2 gap-[12px]">
            <img src={AirportCounter2.src}></img>
            <img src={AirportCounter3.src}></img>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirportCounterInnerMain;
