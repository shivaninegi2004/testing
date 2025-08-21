"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { baseUrl } from "@/baseUrl";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";
import Container from "../Container/Container";

const CountrySection = ({ currentCountry }) => {
  const [allCountry, setAllCountry] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/countryVisit/getCountryVisit`)
      .then((response) => {
        setAllCountry(response.data.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // Filter out the current country
  const filteredCountries = allCountry.filter(
    (item) =>
      item.countryName?.toLowerCase() !== currentCountry?.toLowerCase()
  );

  return (
    <Container>
      <div className="flex flex-col gap-10 mb-[60px]">
        {filteredCountries.length > 0 && (
          <>
            <div>
              <h2 className="font-bold text-[24px] text-[#130B50] bg-none text-center">
                Explore Other Countries
              </h2>
            </div>
            <div className="w-full">
              <Swiper
                slidesPerView={6}
                spaceBetween={12}
                navigation={{
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }}
                autoplay={300}
                pagination={false}
                modules={[Pagination, Autoplay, Navigation]}
                className="mySwiper"
              >
                {filteredCountries.map((item, i) => (
                  <SwiperSlide key={i}>
                    {item.slug ? (
                      <Link href={`/country/${item.countryName.toLowerCase()}`}>
                        <div className="h-[220px] w-[186px] rounded-xl overflow-hidden relative cursor-pointer">
                          <img
                            src={baseUrl.baseUrl + item.src}
                            alt=""
                            className="h-[220px] w-[186px]"
                          />
                          <div className="h-[80px] absolute !cursor-pinter bottom-0 w-full bg-gradient-to-b from-[#1b1b1b37] to-[#1a1a1a55]">
                            <p className="w-[100%] text-center !cursor-pinter absolute bottom-10 left-1/2 -translate-x-1/2 text-white font-semibold text-2xl">
                              {item.countryName}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ) : (
                      <div className="h-[220px] w-[186px] rounded-xl overflow-hidden relative cursor-pointer">
                        <img
                          src={baseUrl.baseUrl + item.src}
                          alt=""
                          className="h-[220px] w-[186px]"
                        />
                        <div className="h-[80px] absolute !cursor-pinter bottom-0 w-full bg-gradient-to-b from-[#1b1b1b37] to-[#1a1a1a55]">
                          <p className="w-[100%] text-center !cursor-pinter absolute bottom-10 left-1/2 -translate-x-1/2 text-white font-semibold text-2xl">
                            {item.countryName}
                          </p>
                        </div>
                      </div>
                    )}
                  </SwiperSlide>
                ))}

                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
              </Swiper>
            </div>
          </>
        )}
      </div>
    </Container>
  );
};

export default CountrySection;
