"use client"; // only if you're using the app router

import Image from "next/image";
import carImage from "@/assets/image/myTripImages/hyryder.svg"; // replace with your image
import paymentImg from "@/assets/image/myTripImages/payments.svg"; // replace with your image

const ToyotaHyryder = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-center md:px-[40px] px-[0px] py-[60px] max-md:py-5 bg-white gap-10 max-md:gap-5">
      {/* Left: Car & Tag */}
      <div className="w-full max-w-lg">
        <div className="w-[278px] h-[56px] text-[32px] max-md:text-[24px] leading-[20px] mb-[30px] max-md:mb-3 p-[15px_14px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-white font-semibold [clip-path:polygon(0%_0%,90%_0%,100%_100%,0%_100%)] shadow-md">
          Toyota Hyryder
        </div>
        <Image
          src={carImage}
          alt="Toyota Hyryder"
          className="w-full object-contain"
        />
      </div>

      {/* Right: Text and Features */}
      <div className="max-w-xl text-center lg:text-left">
        <p className="text-[20px] leading-[20px] text-[#7878FF] font-semibold mb-2">
          Why Choose Hyryder
        </p>
        <h2 className="text-[36px] max-md:text-[24px] leading-[40px] font-semibold mb-[28px] text-[#242424]">
          We offer the best experience with our rental deals
        </h2>

        <div className="space-y-5 md:w-[370px] w-[100%] max-md:p-4">
          {[
            {
              title: "Best Price Guaranteed",
              desc: "Best Price Guaranteed – Shop with Confidence!",
            },
            {
              title: "Experienced Driver",
              desc: "Professional Driver with Years of Road Expertise.",
            },
            {
              title: "24x7 Car Delivery",
              desc: "24/7 Vehicle Delivery – Fast, Flexible, and Always Available!",
            },
            {
              title: "24x7 Call Support",
              desc: "24/7 Call Assistance – Anytime, Anywhere, Instant Help!",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start  gap-4">
              <div className="bg-[#fff] shadow-lg p-[15px] rounded-[12px]">
                <Image
                  src={paymentImg}
                  className="w-[24px] h-[24px] object-contain"
                />
              </div>
              <div className="text-left">
                <p className="font-semibold mb-[4px] text-[16px] leading-[20px] text-[#242424]">
                  {item.title}
                </p>
                <p className="text-[14px] max-md:text-[12px] leading-[18px] font-normal text-[#868686]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToyotaHyryder;
