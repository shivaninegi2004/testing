"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Container from "../Container/Container";

const MarqueSlider = () => {
 const images = [
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-1.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-2.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-3.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-4.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-5.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-6.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-2.svg",
    "https://www.radiustheme.com/demo/wordpress/themes/finwave/wp-content/uploads/2024/07/brand-3.svg",
  ];

  return (
    <div className="w-full">
      <Container>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={70}
          slidesPerView={5}
          loop={true}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          speed={3000}
          breakpoints={{
            0: { slidesPerView: 1 },
            425: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
          }}
          className="w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={index}
              className={`flex justify-center ${index === images.length - 1 ? '' : 'mr-6'}`}
            >
              <img
                src={image}
                alt={`Brand ${index + 1}`}
                className="w-[152px] h-[36px] grayscale opacity-50 transition-all ease-linear duration-[60ms] hover:grayscale-0 hover:opacity-100"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default MarqueSlider;
