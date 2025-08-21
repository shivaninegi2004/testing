"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import TechMahindra from "@/assets/image/myTripImages/TechMahindra.svg";
import review_img from "@/assets/image/myTripImages/review_img.svg";
import Image from "next/image";

const TestimonialCard = () => {
  const reviews = [
    {
      img: TechMahindra,
      quote:
        "“Introducing the HyRyder to our employee transportation fleet has aligned perfectly with our sustainability goals. Our teams appreciate the comfort, and our board appreciates the ESG impact.”",
      name: " Sustainability Officer",
      title: "Global Consulting Firm",
      stars: 5,
    },
    {
      img: TechMahindra,
      quote:
        "“The HyRyder pilot helped us reduce fuel costs and improve commute satisfaction. WTiCabs made the entire shift smooth and data-driven.”",
      name: "Head of Admin",
      title: "Leading IT Firm",
      stars: 5,
    },
    {
      img: TechMahindra,
      quote:
        "“WTiCabs’ hybrid mobility program using HyRyder vehicles has modernized our inter-office travel. It’s a smart solution for both operational efficiency and brand image.”",
      name: " Facility Manager",
      title: "BFSI Enterprise",
      stars: 5,
    },
    {
      img: TechMahindra,
      quote:
        "“With HyRyder, we’ve not only optimized our daily travel routes but also made a visible move towards eco-conscious commuting. Our employees have noticed the difference.”",
      name: "Admin Lead",
      title: "Pan-India FMCG Company",
      stars: 5,
    },
    {
      img: TechMahindra,
      quote:
        "“Switching to HyRyder vehicles through WTiCabs allowed us to cut down on monthly fuel expenses and showcase our commitment to green mobility. The transition was effortless.”",
      name: "Procurement Head",
      title: "Large Manufacturing Conglomerate",
      stars: 5,
    },
  ];

  return (
    <section className="pb-[60px] max-md:pb-5">
      <div className="max-w-7xl mx-auto px-[16px] md:px-8">
        {/* Heading and Subheading */}
        <div className="text-center mb-12">
          <h3 className="text-[#7878FF] text-[20px] leading-[20px] font-bold tracking-wide">
            CLIENT REVIEWS
          </h3>

          <h2 className="md:text-[36px] text-[18px] leading-[32px] md:leading-[48px] font-semibold text-[#1A1950] mt-1">
            Reviews that speak volumes
          </h2>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          autoplay={{ delay: 2000 }}
          pagination={{ clickable: true }}
          className="mySwiper !pb-12"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                {/* <Image
                  src={review.img}
                  alt="Client Logo"
                  className="h-[42px] pb-[10px] w-auto"
                  height={42}
                /> */}
                <p className="text-[#616161] mb-4 text-[14px] leading-[20px] font-normal">
                  {review.quote}
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(review.stars)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-[16px] h-[16px] text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="items-center">
                  <div>
                    <p className="text-[#000000] text-[16px] leading-[12px] font-semibold mb-[8px]">
                      {review.name}
                    </p>
                    <p className="text-[#737373] text-[14px] leading-[16px] font-normal">
                      {review.title}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialCard;
