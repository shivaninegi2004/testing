"use client";
import myTripBannerImg from "@/assets/image/myTripImages/myTripBannerImg.svg";
import { useParams } from "next/navigation";
import { capitalizeWords } from "@/utils/commonFunction";

const Banner = () => {
  const { slugCity } = useParams();
  const formattedSlugCity = capitalizeWords(slugCity);

  const bgBannerImage = {
    backgroundImage: `url(${myTripBannerImg.src})`,
  };

  return (
    <div className="w-full flex flex-col justify-center my-auto">
      <div
        className="relative w-full md:h-[532px] h-[300px] pt-[18px] bg-cover"
        style={bgBannerImage}
      >
        <div className="absolute inset-0 opacity-70 bg-gradient-to-r bg-black brightness-[40%]"></div>
        <div className="flex flex-col justify-center h-full px-4 sm:px-8 md:px-16 lg:px-[60px]">
          <div className="text-white z-10 max-md:w-[100%] max-md:text-center md:w-[670px]">
            <h1 className="text-[20px] sm:text-[24px] md:text-[36px] leading-tight font-bold mb-4">
              Uber Black Service Provider in {formattedSlugCity}
            </h1>
            <h2 className="text-[18px] sm:text-[22px] md:text-[32px] leading-[20px] sm:leading-[38px] md:leading-[48px] mb-6 font-normal">
              Leading Uber Black Service Provider in {formattedSlugCity} – Luxury, Comfort & Professionalism
            </h2>
            <button
              onClick={() => {
                document
                  .getElementById("scroll-target")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="inline-block rounded-[12px] bg-white text-[#000088] px-5 py-2 sm:px-6 sm:py-3 text-[14px] sm:text-[18px] md:text-[20px] font-semibold"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
