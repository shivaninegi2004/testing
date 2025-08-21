"use client";
import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import CorporateTestimonialsCard from "./CorporateTestimonialsCard";
import IBM from "@/assets/image/B2bImages/IBM.svg";
import ISAN from "@/assets/image/B2bImages/ISAN.svg";
import FirstSource from "@/assets/image/B2bImages/FirstSource.svg";
import BP from "@/assets/image/B2bImages/BP.svg";
import MaxLife from "@/assets/image/B2bImages/MaxLife.svg";
import Vodafone from "@/assets/image/B2bImages/Vodafone.svg";

const CorporateTestimonials = () => {
  const corporateData = [
    {
      title: `IBM`,
      description: `I really want to appreciate all of your contribution in 2022 to make our ‘Return To Office’ activities successful. As a supplier partner you have been right there to support most of our business requirement that too when there was acute vehicle shortage in the industry.`,
      img: IBM.src,
    },
    {
      title: `ISGN Solutions`,
      description: `I would like to thank the Transport Team for assisting and catering multiple requests from L&D.`,
      img: ISAN.src,
    },
    {
      title: `Firstsource`,
      description: `Appreciate the transport team for doing a wonderful job for helping me sort out the cab delays while drop where they followed the case quite supportively.`,
      img: FirstSource.src,
    },
    {
      title: "British Petroleum",
      description: `I wanted to share some feedback from my team on the transport facility. I appreciate we had a few back hiccups when we started but I feel with your support, we are providing a very good facility overall to our employees. Most of the employees are either very happy or happy with the service.`,
      img: BP.src,
    },
    {
      title: `Vodafone`,
      description: `We have found the team to be technical sound in terms of their domain knowledge and Professionals.`,
      img: Vodafone.src,
    },
    {
      title: `Max Life Insurance`,
      description: `Aaveg is a single key for all locks. We had been facing a lot of issues with multiple service providers. However, having Aaveg in place, we were able to deliver better results.`,
      img: MaxLife.src,
    },

    {
      title: `IBM`,
      description: `I want to express my deepest gratitude for your unwavering commitment to customer satisfaction. Thank you once again for all that you have done for us. Your hard work and dedication have not gone unnoticed, and we are truly grateful for the excellent service you have provided.`,
      img: IBM.src,
    },
    {
      title: `UBS`,
      description: `I Know this is all effort the way whole management was done. Congrats to the team for such appreciation from client for wonderful services. Keep it up!`,
      img: IBM.src,
    },
    {
      title: `IBM`,
      description: `Thank you for your timely support during the unrest situation in NCR last week. Really appreciate the commitment that was displayed by your team to provide the required fleet and ensured employee safety during such a critical time.`,
      img: IBM.src,
    },
    {
      title: `Ciena`,
      description: `We would like to express our sincere appreciation for your service Which was provided for the Ciena All hands. Thank you for all the efforts and for making it a well-managed event. Please extend our thanks to other team members who supported us during this program.`,
      img: IBM.src,
    },
    {
      title: `CapitaLand`,
      description: `The vehicle you arranged were in excellent condition and  the drivers were professional. They were always punctual and ensured that my travel needs were always met. I am grateful for the time and effort you invested in ensuring that my trip was a success, being with me at Airport. Thank you once again for your outstanding service.`,
      img: IBM.src,
    },
    {
      title: `IBM`,
      description: `I would like to share my feedback on the support we have received from Madhavi Sharma (WTi) & team.
It is a pleasure to have WTi with us during the continuous business need in our way. We would like to continue the journey in our coming ways forward.`,
      img: IBM.src,
    },
    {
      title: `JLL`,
      description: `I Know this is all effort the way whole management was done. Congrats to the team for such appreciation from client for wonderful services. Keep it up!`,
      img: IBM.src,
    },
  ];
  return (
    <div className="py-[60px] w-full ">
      <div className="text-center">
        <h2 className="font-semibold text-[24px] text-[#7878FF]">
          Corporate Testimonials
        </h2>
        <h3 className="text-[28px] font-semibold text-[#333]">
          What Our Business Users Say About Us
        </h3>
      </div>
      <div className="w-full mt-10 max-md:px-4">
        <Swiper
          // slidesPerView={4}
          spaceBetween={20}
          loop={true}
          // navigation={true}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          // pagination={{
          //   clickable: true,
          // }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          {corporateData?.map((item, index) => {
            return (
              <SwiperSlide key={index} className="mt-16">
                <CorporateTestimonialsCard item={item} />
              </SwiperSlide>
            );
          })}

          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </Swiper>
      </div>
      {/* <div className="flex items-center gap-9 mt-[80px]">
        {[1, 1, 1, 1].map((_, i) => (
          <TestimonialsCard />
        ))}
      </div> */}
    </div>
  );
};

export default CorporateTestimonials;
