'use client'
import React from "react";
import Image from "next/image";
import locationImg from "@/assets/charDhamImages/locationImg.svg";
import GangotriImg from "@/assets/charDhamImages/GangotriImg.svg";
import YamunotriImg from "@/assets/charDhamImages/YamunotriImg.svg";
import KedarnathImg from "@/assets/charDhamImages/KedarnathImg.svg";
import BadrinathImg from "@/assets/charDhamImages/BadrinathImg.svg";
import Container from "../Container/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const CharDhamYatraDetails = () => {
  const itinerarySteps = [
    {
      title: "Delhi to Haridwar",
      distance: "Approx. 220 kms",
      distanceInfo: "(Covered by road in 5-6 hrs)",
      description:
        "The CharDham Yatra commences from Delhi, the capital city of India. Pilgrims make their way to Haridwar, the gateway to the Chardham circuit.",
    },
    {
      title: "Haridwar to Yamunotri",
      distance: "Approx. 230 kms",
      description:
        "After reaching the base point, Janakichatti, there is a 6 km trek to reach the Yamunotri temple.",
    },
    {
      title: "Yamunotri to Gangotri",
      distance: "Approx. 240 kms",
      distanceInfo: "(Covered by road)",
      description:
        "The temple of Gangotri is situated in the town of Uttarkashi.",
    },
    {
      title: "Gangotri to Kedarnath",
      distance: "Approx. 250 kms",
      description:
        "To reach the Kedarnath temple, pilgrims have to trek for approximately 16 kms from Gaurikund, the base point.",
    },
  ];

  const charDhamInfo = [
    {
      name: "YAMUNOTRI",
      image: YamunotriImg,
      description:
        "Yamunotri, the source of the sacred Yamuna River, is surrounded by stunning mountains. It is a key Char Dham site & has a serene environment.",
    },
    {
      name: "GANGOTRI",
      image: GangotriImg,
      description:
        "Gangotri is the origin of the Ganges River and home to the Gangotri Temple. It’s surrounded by scenic beauty enhancing its spiritual significance.",
    },
    {
      name: "KEDARNATH",
      image: KedarnathImg,
      description:
        "Kedarnath, at 3,583 meters, hosts one of the twelve Jyotirlingas of Lord Shiva. Its remote Himalayan location adds to its spiritual appeal, drawing many pilgrims each year.",
    },
    {
      name: "BADRINATH",
      image: BadrinathImg,
      description:
        "Badrinath, dedicated to Lord Vishnu, is located at 3,300 meters in the Chamoli district. It is a key site in both the Char Dham and Chota Char Dham pilgrimages.",
    },
  ];
  return (
    <Container>
      <div className="px-4 md:px-10 py-10">
        {/* Itinerary */}
        <h2 className="md:text-[30px] text-[24px] font-bold text-center text-[#154780] mb-[14px] leading-[34px]">
          Itinerary Details for the Char Dham Yatra
        </h2>
        <h3 className="text-center md:text-[20px] text-[16px] text-black-600 mb-[30px] leading-[24px]">
          Yamunotri is the starting point of the pilgrimage, and from there, the
          route leads to Gangotri, followed by Kedarnath and Badrinath.
        </h3>
        {/* <div className="grid md:grid-cols-4 gap-4"> */}
        <div>
          <Swiper
            breakpoints={{
              320: {
                slidesPerView: 1.3,
                spaceBetween: 5,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
          >
            {itinerarySteps.map((step, index) => (
              <SwiperSlide key={index}>
                <div
                  key={index}
                  className="bg-[#EAF6FE] rounded-[10px] shadow-sm md:h-[370px] h-[330px]"
                >
                  <h3 className="md:text-[28px] text-[20px] rounded-t-[10px] rounded-b-[0px] leading-[32px] font-medium text-[#fff] bg-[#000088] pl-[30px] pr-[60px] py-[20px]">
                    {step.title}
                  </h3>
                  <div className="px-[30px] py-[20px]">
                    <div className="flex gap-[10px]">
                      <Image src={locationImg}></Image>
                      <p>Distance</p>
                    </div>
                    <h4 className="md:text-[22px] text-[18px] font-semibold text-[#154781] mt-1">
                      {step.distance}
                    </h4>
                    <h4 className="md:text-[16px] text-[14px] text-[#2F2F2F] leading-[20px]">
                      {step.distanceInfo}
                    </h4>
                    <p className="md:text-[18px] text-[16px] text-[#2F2F2F] mt-[10px] leading-[22px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Know More Section */}
        <h2 className="md:text-[30px] text-[24px] font-bold text-center text-[#154780] leading-[34px] mt-[60px] mb-[30px]">
          Know More About Char Dham:
        </h2>
        {/* <div className="grid md:grid-cols-4 gap-6"> */}
        <div>
          <Swiper
            breakpoints={{
              320: {
                slidesPerView: 1.3,
                spaceBetween: 5,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
          >
            {charDhamInfo.map((dham, index) => (
              <SwiperSlide key={index}>
                <div
                  key={index}
                  className="text-center bg-[#EFEFFF] rounded-[10px]"
                >
                  <Image
                    src={dham.image}
                    alt={dham.name}
                    className="w-full mx-auto object-cover"
                  />
                  <div className="px-[20px] py-[20px]">
                    <h3 className="md:text-[24px] text-[18px] leading-[28px] font-semibold text-[#000088]">
                      {dham.name}
                    </h3>
                    <p className="md:text-[16px] text-[14px] text-[#2F2F2F] mt-[10px] leading-[20px]">
                      {dham.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </Container>
  );
};

export default CharDhamYatraDetails;
