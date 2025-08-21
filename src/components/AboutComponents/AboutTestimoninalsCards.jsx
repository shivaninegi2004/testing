"use client";
import React from "react";
import Testimonials_img from "@/assets/image/AboutImages/Testimonials_img.svg";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import WorldMap from "@/assets/image/B2bImages/worldMap.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const testimonials = [
  {
    text: "After implementing our services, employee commute times were reduced by 20%, and punctuality improved by 30%. The company reported increased satisfaction among staff, and transportation logistics became more streamlined and cost-efficient.",
    author: "Sarthak Tyagi",
    company: "ASND Technology",
  },
  {
    text: "After implementing our services, employee commute times were reduced by 20%, and punctuality improved by 30%. The company reported increased satisfaction among staff, and transportation logistics became more streamlined and cost-efficient.",
    author: "Sarthak Tyagi",
    company: "ASND Technology",
  },
  {
    text: "After implementing our services, employee commute times were reduced by 20%, and punctuality improved by 30%. The company reported increased satisfaction among staff, and transportation logistics became more streamlined and cost-efficient.",
    author: "Sarthak Tyagi",
    company: "ASND Technology",
  },
];

const AboutTestimoninalsCards = () => {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 md:px-0 px-4 items-center w-full gap-6 md:gap-10 py-[40px] md:py-16">
      <div>
        <img src={Testimonials_img.src} alt="Client Testimonial" />
      </div>

      <div
        style={{ backgroundImage: `url(${WorldMap.src})` }}
        className="object-cover"
      >
        <h2 className="text-[24px] text-[#7878FF] font-semibold">
          Client Testimonials
        </h2>
        <div>
          <Swiper
            slidesPerView={1}
            autoplay={{ delay: 2000 }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              enabled: true,
            }}
            breakpoints={{
              640: {
                pagination: {
                  enabled: true,
                },
              },
              0: {
                pagination: {
                  enabled: false,
                },
              },
            }}
            modules={[Pagination, Autoplay]}
            className="mySwiper pt-[100px]"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col gap-2 md:gap-6">
                  <h1 className="text-[30px] md:text-[40px] font-bold">
                    What Our Clients Say About Us
                  </h1>
                  <p>{testimonial.text}</p>
                  <div className="flex gap-3 mt-4 items-center">
                    <AccountCircleOutlinedIcon
                      sx={{ fontSize: "40px", color: "gray" }}
                    />
                    <div>
                      <p className="text-[#000] font-medium">
                        {testimonial.author}
                      </p>
                      <p className="text-[#797979]">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default AboutTestimoninalsCards;
