"use client";
import React, { useState } from "react";
import outdoorEvent from "@/assets/image/eventImages/outdoorEvent.svg";
import meeting from "@/assets/image/eventImages/meeting.svg";
import occasion from "@/assets/image/eventImages/occasion.svg";
import concert from "@/assets/image/eventImages/concert.svg";
import ceremonies from "@/assets/image/eventImages/ceremonies.svg";
import corporate from "@/assets/image/eventImages/corporate.svg";

const EventManagement = () => {
  const [readMore, setReadMore] = useState(-1);
  const onReadMoreClick = (index) => {
    setReadMore(readMore == index ? -1 : index);
  };
  const data = [
    {
      img: outdoorEvent.src,
      title: "Outdoor Events",
      description: `Arrange seamless transport for the players, VIP’s or guests.`,
    },
    {
      img: ceremonies.src,
      title: "Accolade Ceremonies",
      description: `Organize transport for all the celebrities across the country by providing them with exclusive luxury cars.`,
    },
    {
      img: corporate.src,
      title: "Corporate Events",
      description: `Bring in your company’s guests, VIP’s or employees to the venue with event in style and comfort.`,
    },
    {
      img: concert.src,
      title: "Concerts and Shows",
      description: `Let your judges, performers, and special guests skip the chaos with our punctual and professional service approach.`,
    },
    {
      img: occasion.src,
      title: "Special Occasions",
      description: `Our Event Transportation Solution makes special events like weddings, and engagements, cocktails or receptions memorable.`,
    },
    {
      img: meeting.src,
      title: "Meetings & Conferences",
      description: `Arrange the seamless transportation service for imperative national press conferences or meetings.`,
    },
  ];

  return (
    <div>
      <div className="text-center">
        <h2 className="text-[28px]  font-semibold text-[#000088]">
          Powering Event Transportation Solution and Management
        </h2>
        <p className="text-[#585858] text-[20px] mt-2 ">
          Transport your attendees, guests, VIP&apos;s and employees without
          hassle with our Event Transport Management Solution.
        </p>
      </div>
      <div className="mt-10 grid grid-cols-3 gap-y-10 gap-x-8">
        {/*  */}
        {data.map((item, idx) => (
          <div key={idx}>
            <div>
              <img src={item.img} alt="" />
            </div>
            <div className="text-center mt-4">
              <h3 className="text-[#000088] font-semibold text-[20px]">
                {item.title}
              </h3>
              <p className="mt-2 text-[#333]">
                {readMore != idx
                  ? String(item.description).slice(0, 60) + "..."
                  : String(item.description)}
              </p>
              <button
              className="text-[#7878FF] text-[14px] font-normal underline mt-1"
              onClick={() => onReadMoreClick(idx)}
            >
              {readMore == idx ? "Read Less" : "Read more"}
            </button>
            </div>
           
          </div>
        ))}
        {/*  */}
      </div>
    </div>
  );
};

export default EventManagement;
