import React from 'react'
import PSCM_driver from "@/assets/image/EV/PSCM_driver.svg"
import refreshing_car from "@/assets/image/EV/refreshing-car.svg"
import openAI_icon from "@/assets/image/EV/openAI_icon.svg"
import co2_icon from "@/assets/image/EV/co2_icon.svg"
import growing_plant_icon from "@/assets/image/EV/growing_plant_icon.svg"
import paperless_logo from "@/assets/image/EV/paperless_logo.svg"
import charger_charging_station_icon from "@/assets/image/EV/charger_charging_station_icon.svg"

const arr = [
  {
    img: refreshing_car,
    text: "Bringing frugalities in the commute",
  },
  {
    img: charger_charging_station_icon,
    text: "Facilitation to client for charging station",
  },
  {
    img: paperless_logo,
    text: "Adapt Paperless working culture",
  },
  {
    img: growing_plant_icon,
    text: "Planting one tree in the name of each transport user across the country",
  },
  {
    img: co2_icon,
    text: "Reducing Carbon Footprint by deploying an environmentally -friendly fleet",
  },
  {
    img: openAI_icon,
    text: "Technological driven operations with minimum human interventions",
  }
];

const PSCM = ({title, content, bottomDesc}) => {
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 ">
        <div name="left" className="w-full">
          <img
            src={PSCM_driver.src}
            alt="PSCM_driver"
            className="rounded-[12px]"
          />
        </div>
        <div name="right" className="flex flex-col gap-4 py-4">
          <h2 className="text-[32px] text-[#333333] font-bold" dangerouslySetInnerHTML={{ __html: title }}
          ></h2>
          {content.map((item, i) => {
            return <p key={i}>{item.desc}</p>;
          })}
        </div>
      </div>
      <p className="text-[#333333] font-normal">
        {bottomDesc}
      </p>
      <div className="w-full flex flex-wrap justify-between gap-4 pt-4 pb-16">
        {arr.map((item, i) => {
          return (
            <div
              key={i}
              className="relative w-[378px] h-full mt-12 bg-[#FFFFFF] pr-[2px] rounded-[12px]"
            >
              <img
                src={item.img.src}
                alt="refreshing_car"
                className="absolute left-3 top-[-2.5rem] bg-[#FFFFFF] shadow-[2px_5px_12px_0px_#00000029] rounded-full p-5"
              />
              <h4 className="w-full text-[16px] font-normal h-full pt-4 pr-1 pb-6 pl-[94px] leading-[24px]">
                {item.text}
              </h4>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PSCM