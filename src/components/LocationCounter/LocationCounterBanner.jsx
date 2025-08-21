import AirportCounterBannerImg from "@/assets/image/AirportCounterImages/AirportCounterBanner.svg";

const LocationCounterBanner = ({ title, para}) => {
  const bgBannerImage = {
    backgroundImage: `url(${AirportCounterBannerImg.src})`,
  };

  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div className="w-full h-[440px] pt-[18px] " style={bgBannerImage}>
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-white z-10 md:w-[60%] w-[80%]">
            <h1 className="text-center md:text-[40px] text-[32px] font-bold mb-[16px]">
             {title}
            </h1>
            <h2 className="text-center md:text-[20px] text-[16px] mb-[24px] font-medium">
              {para}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationCounterBanner;
