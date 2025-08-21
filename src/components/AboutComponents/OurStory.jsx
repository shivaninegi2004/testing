import React from "react";

const OurStory = () => {
  return (
    <div className="md:py-[60px] py-[40px] flex flex-col gap-10">
      <div className=" flex flex-col items-center text-center">
        <div className="max-w-[870px]  px-4 sm:px-0">
          <h3 className="font-semibold text-[30px] md:text-[40px] text-[#333333] leading-[30px] md:leading-[40px] pb-[12px]">
            Watch Our Story!
          </h3>
          <h3 className="font-semibold text-[22px] md:text-[40px] text-[#7878FF] leading-[22px] md:leading-[40px]">
            Experience the WTI Cabs Journey
          </h3>
          <p className="font-medium  text-[14px] md:text-[16px] text-[#808080] mt-4 md:mt-5 leading-[20px] md:leading-[24px] pb-[32px] md:pb-[40px]">
            At WTI Cabs, we’re more than just a mobility service – we’re a
            community driven by excellence, reliability, and innovation. Watch
            our story to see how we empower drivers, enhance passenger
            experiences, and shape the future of urban mobility.
          </p>
        </div>
        <div>
          <iframe
            className="rounded-[12px] object-cover md:w-[640px] w-[370px] h-[405px]"
            src="https://www.youtube.com/embed/3BQTRNFTy64?si=b5ubWdTlO_CU29Ff"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScriframeeen
          ></iframe>
        </div>
      </div>
    </div>
  );
};
export default OurStory;
