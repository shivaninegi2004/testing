import React from "react";
import Meet from "@/assets/image/airportServiceImages/meet.svg";
import Female from "@/assets/image/airportServiceImages/female.svg";
import satisfied from "@/assets/image/airportServiceImages/satisfied.svg";
import counters from "@/assets/image/airportServiceImages/counters.svg";
import robust from "@/assets/image/airportServiceImages/robust.svg";
import two47 from "@/assets/image/airportServiceImages/247.svg";
import payment from "@/assets/image/airportServiceImages/payment.svg";
import webApp from "@/assets/image/airportServiceImages/webApp.svg";
import custom from "@/assets/image/airportServiceImages/custom.svg";
import partnership from "@/assets/image/airportServiceImages/partnership.svg";
import tailor from "@/assets/image/airportServiceImages/tailor.svg";
import worldClass from "@/assets/image/airportServiceImages/worldClass.svg";

const WhyChooseAirport = () => {
  const data = [
    { img: Meet.src, title: "Meet & Greet Services at the Airport" },
    { img: Female.src, title: "Enhanced Security for Female Travellers" },
    {
      img: worldClass.src,
      title: "World Class Fleet, Well-Groomed Chauffeurs",
    },
    { img: tailor.src, title: "Tailor Made Services, Crafted for Corporate" },
    {
      img: partnership.src,
      title: "Strategic Partnership with the Travel Companies",
    },
    { img: custom.src, title: "Custom Made Proces" },
    { img: webApp.src, title: "App, Web, SMS, & Calls Based Bookings" },
    { img: payment.src, title: "Easy Payments Options" },
    { img: two47.src, title: "24*7 Availability" },
    {
      img: robust.src,
      title: "Robust Technology Platform for Airport Counter",
    },
    { img: counters.src, title: "Counters at Major Airports" },
    { img: satisfied.src, title: "Over 5,00,000 Satisfied Users" },
  ];
  return (
    <div className="py-16">
      <div className="flex flex-col gap-10">
        <h2 className="text-[#000088] text-[36px] font-semibold text-center">
          Why Choose Airport Transfer Services with WTicabs?
        </h2>
        <div className="w-full rounded-[12px] grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 gap-6 ">
          {data.map((item, i) => {
            return (
              <div
                key={i}
                className="bg-white w-[268px] p-4 rounded-[16px] mx-auto flex flex-col items-center"
              >
                <div className="flex flex-col items-center gap-5 w-[236px]">
                  <div className="w-[236px] h-[148px]  overflow-hidden">
                    <img src={item.img} alt="" />
                  </div>
                  <div>
                    <h4 className="text-[#000088] font-medium text-center px-4 pb-2">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseAirport;
