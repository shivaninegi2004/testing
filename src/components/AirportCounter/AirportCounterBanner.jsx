import AirportCounterBannerImg from "@/assets/image/AirportCounterImages/AirportCounterBanner.svg";

const AirportCounterBanner = () => {
  const bgBannerImage = {
    backgroundImage: `url(${AirportCounterBannerImg.src})`,
  };
  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div className="w-full h-[440px] pt-[18px] " style={bgBannerImage}>
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-white md:w-[65%] w-[80%] mx-auto">
            <h1 className="text-center text-[40px] font-bold mb-[16px]">
              Our Airport Counters
            </h1>
            <h2 className="text-center text-[20px] mb-[24px] font-medium">
              Our airport counters are available across major airports,
              providing 24/7 assistance, instant cab bookings, and seamless
              airport transfers for a hassle-free travel experience.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirportCounterBanner;
