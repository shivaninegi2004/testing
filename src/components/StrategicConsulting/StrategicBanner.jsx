import StrategicBannerImg from "@/assets/image/strategicImages/StrategicBanner.svg";
import Link from "next/link";

const StrategicBanner = () => {
  const bgBannerImage = {
    backgroundImage: `url(${StrategicBannerImg.src})`,
  };
  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div
        className="relative w-full h-[532px]  bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] pt-[18px] "
        style={bgBannerImage}
      >
        <div
          className={`absolute inset-0 opacity-70 bg-gradient-to-r from-[#130B50] to-[#2B19B6]`}
        ></div>
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-white z-10">
            <h1 className="text-center text-[40px] font-bold">
              Strategic Consulting &amp; <br></br> Advisory Services
            </h1>
            <h2 className="text-center	text-[20px] mb-7">
              Fleet Leasing, Purchasing & Managing the existing <br></br> fleet
              - Vehicle for every purpose.
            </h2>
            <p className="text-center">
              <Link
                href="/contact-us"
                className="w-fit rounded-[12px] bg-gradient-to-tr from-[#EB840C] to-[#EF5600] text-white px-[20px] py-[10px] text-[24px] font-semibold"
              >
                Get Quote
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicBanner;
