"use client";
import React from "react";
import Container from "../Container/Container";
import VivekSir from "@/assets/image/AboutImages/VivekSir.svg";
import AshokSir from "@/assets/image/AboutImages/AshokSir.svg";
import HemaBisht from "@/assets/image/AboutImages/HemaBisht.png";
import JanardanPandey from "@/assets/image/AboutImages/JanardanPandey.png";
import AkhileshAggarwal from "@/assets/image/AboutImages/AkhileshAggarwal.png";
import SameepMittal from "@/assets/image/AboutImages/SameepMittal.png";

import ShivaniRastogi from "@/assets/image/AboutImages/ShivaniRastogi.png";
import Marquee from "react-fast-marquee";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

const teamMembers = [
  {
    name: "Ashok Vashist",
    position: "Chief Executive Officer",
    image: AshokSir.src,
  },
  {
    name: "Vivek Laroia",
    position: "Managing Director",
    image: VivekSir.src,
  },
  {
    name: "Hema Bisht",
    position: "Director",
    image: HemaBisht.src,
  },
  {
    name: "Sameep Mittal",
    position: "Chief Financial Officer",
    image: SameepMittal.src,
  },
  {
    name: "Shivani Rastogi",
    position: "Company Secretary",
    image: ShivaniRastogi.src,
  },
  {
    name: "Janardan Prasad Pandey",
    position: "Director",
    image: JanardanPandey.src,
  },
  {
    name: "Akhilesh Agarwal",
    position: "Director",
    image: AkhileshAggarwal.src,
  },
];

const OurTeam = () => {
  return (
    <div className="bg-[#F6F5FA] py-[40px] md:py-[60px] overflow-hidden relative">
      <Container>
        <div className="text-center px-4 md:px-0">
          <h3 className="text-[24px] text-[#7878FF] font-semibold leading-[28px]">
            Our Team
          </h3>
          <h2 className="text-[22px] md:text-[28px] font-bold text-[#333333] mt-[16px] pb-[20px] md:pb-[40px] md:leading-[28px]">
            Meet our Team of Creators and World-class Problem Solvers
          </h2>
        </div>

        {/* Marquee (Desktop Only) */}
        <div className="hidden md:block">
          <Marquee gradient={false} speed={50}>
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="bg-white w-[200px] md:w-[280px] h-[100%] rounded-xl p-[10px] flex flex-col items-center mx-[10px] md:mx-[16px] hover:bg-[#e8edff] overflow-hidden pb-[20px]"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="rounded-lg object-cover bg-[#eeeeee] hover:bg-[#e8edff]"
                />
                <div className="bg-[#fff] p-[16px] w-[260px] text-center rounded-[16px]">
                  <h4 className="text-[16px] md:text-[20px] font-semibold pb-[6px]">
                    {member.name}
                  </h4>
                  <p className="text-[#707070] text-[14px] md:text-[16px]">
                    {member.position}
                  </p>
                </div>
              </div>
            ))}
          </Marquee>
        </div>

        {/* Swiper (Mobile Only) */}
        <div className="block md:hidden bg-[#F6F5FA]">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.5}
            loop={true}
            navigation={true}
            autoplay={{ delay: 2000 }}
            className="px-4"
          >
            {teamMembers.map((member, i) => (
              <SwiperSlide key={i}>
                <div
                  key={i}
                  className="bg-white w-[240px] h-[100%] rounded-xl p-[10px] flex flex-col items-center mx-[16px] hover:bg-[#e8edff] overflow-hidden transform transition duration-300 hover:scale-100 pb-[20px]"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="rounded-lg object-cover bg-[#eeeeee] hover:bg-[#e8edff]"
                  />
                  <div className="bg-[#fff] p-[16px] w-[260px] text-center rounded-[16px]">
                    <h4 className="text-[16px] md:text-[20px] font-semibold pb-[6px]">
                      {member.name}
                    </h4>
                    <p className="text-[#707070] text-[14px]">
                      {member.position}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </div>
  );
};

export default OurTeam;
