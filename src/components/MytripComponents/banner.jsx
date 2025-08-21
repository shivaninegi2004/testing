// import myTripBannerImg from "@/assets/image/myTripImages/myTripBannerImg.svg";
// import Link from "next/link";

// const banner = () => {
//   const bgBannerImage = {
//     backgroundImage: `url(${myTripBannerImg.src})`,
//   };
//   return (
//     <div className="my-auto flex flex-col justify-center w-full">
//       <div className="w-full h-[560px] pt-[18px] bg-no-repeat bg-cover" style={bgBannerImage}>
//         <div className="flex flex-col justify-center h-full">
//           <div className="text-white px-[60px]">
//             <h1 className="text-[48px] leading-[36px] font-bold mb-[24px]">
//               Toyota Hyryder
//             </h1>
//             <h2 className="text-[36px] leading-[58px] mb-[24px] font-normal w-[604px]">
//               Sustainable Solution For All Your Business Mobility Needs
//             </h2>
//             <Link
//                 href="/"
//                 className="w-fit rounded-[12px] bg-[#fff] text-[#000088] px-[20px] py-[10px] text-[24px] font-semibold"
//               >
//                 Book Ride Now
//               </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default banner;

"use client";
import myTripBannerImg from "@/assets/image/myTripImages/myTripBannerImg.svg";
import Link from "next/link";

const Banner = () => {
  const bgBannerImage = {
    backgroundImage: `url(${myTripBannerImg.src})`,
  };

  return (
    <div className="w-full flex flex-col justify-center my-auto">
      <div
        className="w-full h-[400px] md:h-[500px] lg:h-[560px] pt-4 bg-no-repeat bg-cover bg-center"
        style={bgBannerImage}
      >
        <div className="flex flex-col justify-center h-full px-4 sm:px-8 md:px-16 lg:px-[60px]">
          <div className="text-white max-md:w-[100%] max-md:text-center md:w-[600px]">
            <h1 className="text-[28px] sm:text-[36px] md:text-[48px] leading-tight font-bold mb-4">
              Introducing the Next-Gen Executive Commute!
            </h1>
            <h2 className="text-[18px] sm:text-[24px] md:text-[36px] leading-[20px] sm:leading-[38px] md:leading-[48px] mb-6 font-normal">
              Experience the all-new Toyota HyRyder – where hybrid efficiency
              meets chauffeur-driven luxury.
            </h2>
            <Link
              href="/"
              className="inline-block rounded-[12px] bg-white text-[#000088] px-5 py-2 sm:px-6 sm:py-3 text-[16px] sm:text-[20px] md:text-[24px] font-semibold"
            >
              Book A Test Ride
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
