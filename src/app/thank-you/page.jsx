import React from "react";
import ThankYouImg from "@/assets/image/ThankYouImg.svg";
import DubaiRoundFlag from "@/assets/image/DubaiRoundFlag.svg";
import IndiaRoundFlag from "@/assets/image/IndiaRoundFlag.svg";
import Link from "next/link";

export const metadata = {
  title: "Thank You",
  description:
    "Thank You",
  keywords:
    "Thank You",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  openGraph: {
    locale: "en_US",
    type: "website",
    // title: "Best Corporate Car Rental Services in India | Chauffeur Driven Car Rental",
    // description:
    //   "Looking for the best corporate car rental services in India? Look no further. WTicabs offers a wide selection of chauffeur-driven cars, including economy, luxury, hatchbacks, and more. Find your ideal car rental company for your business needs",
    url: "https://www.wticabs.com/thank-you",
    siteName: "Wise Travel India Pvt. Ltd.",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "thank you",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/thank-you",
  },
};

const page = () => {
  return (
    <div className="w-full h-full bg-[#EDEDF3]">
        <div className="relative">

            <img
                src={ThankYouImg.src}
                alt="thankyou"
                className="w-full h-full object-cover"
            />
            <Link href={"/"}><button className="absolute left-[43.8%] top-[56%] text-white text-center rounded-[12px] px-4 py-3 bg-gradient-to-tr from-[#EB840C] to-[#EF5600]">Back To Homepage</button></Link>
        </div>
      <div className="px-[5.6%] py-16">
        <h1 className="pb-8 text-center font-semibold text-[40px] text-[#000088]">
          Our Office Address
        </h1>
        <div className="flex gap-6 w-full">
          <div className="w-full rounded-[12px] shadow-[0px_3px_20px_0px_#0000001F] bg-white flex">
            <img
              src={IndiaRoundFlag.src}
              alt="IndiaRoundFlag"
              className="w-[40%] p-5"
            />
            <div className="w-[60%] flex flex-col items-start justify-center gap-4 pr-4">
              <div className="text-[#000000] text-[24px] font-bold">India</div>
              <div className="bg-[#7878FF] h-[2px] w-[90%]"></div>
              <div className="text-[#616161] font-medium">
                3rd Floor, D21, Corporate Park, Sector-21, Dwarka, New Delhi -
                110077
              </div>
              <div className="text-[#7878FF] text-[16px] font-bold">
                011-45434500, +91 9250057902
              </div>
            </div>
          </div>
          <div className="w-full rounded-[12px] shadow-[0px_3px_20px_0px_#0000001F] bg-white flex">
            <img
              src={DubaiRoundFlag.src}
              alt="DubaiRoundFlag"
              className="w-[40%] p-5"
            />
            <div className="w-[60%] flex flex-col items-start justify-center gap-4 pr-4">
              <div className="text-[#000000] text-[24px] font-bold">Dubai</div>
              <div className="bg-[#7878FF] h-[2px] w-[90%]"></div>
              <div className="text-[#616161] font-medium">
                Smark 9, Zabeel Business Center Building, 302-3 Dubai, UAE
              </div>
              <div className="text-[#7878FF] text-[16px] font-bold">
                +971 04 4489295, +971 50 2641477
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
