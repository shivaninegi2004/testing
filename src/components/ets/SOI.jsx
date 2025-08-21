import React from "react";
import Convenice from "@/assets/image/etsImages/convenice.svg";
import Reliability2 from "@/assets/image/etsImages/reliability2.svg";
import Reward from "@/assets/image/etsImages/reward.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import CheckIcon from "@mui/icons-material/Check";
const SOI = () => {
  const data = [
    {
      img: Reward.src,
      title: "Quality",
      description: `Trained Chauffeurs I Young, well-maintained fleet I Amenities for user comfort I Real-time crisis management.`,
    },
    {
      img: Reliability2.src,
      title: "Reliability",
      description: `Financial Strength I Tech-enabled for transparency I Custom-made pricing structures I CSR activities.`,
    },
    {
      img: Convenice.src,
      title: "Convenience",
      description: `Professional Transition team I Booking through 24X7 call-center, website or App I Mobility Command Center for live monitoring.`,
    },
  ];
  return (
    <div className="py-[60px]">
      <div className="flex flex-col gap-10">
        <div className=" flex flex-col items-center">
          <div className="text-center">
            <h2 className="font-semibold text-[32px] text-[#000088]">
              Compliance We Follow
            </h2>
            <h3 className="text-[24px] font-semibold text-[#222]">
              SAFETY <span className="text-[#C5C5C5] inline-block bg-[#C5C5C5] w-[2px] h-[20px]"></span> INTEGRITY <span className="text-[#C5C5C5] inline-block h-[20px] w-[2px] bg-[#C5C5C5]"></span> OUTCOME
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-10 mt-14">
          {data.map((item, i) => (
            <div
              key={i}
              className="w-[378px] h-[276px]  rounded-[12px]  bg-white flex items-center justify-center relative p-5"
            >
              <span className="absolute -top-[72px] bg-white shadow-md rounded-full p-4 h-[152px] w-[152px] flex items-center justify-center z-10 ">
                <img src={item.img} alt="" className="w-[72px] h-[72px]" />
              </span>{" "}
              <div className="text-center pt-[88px]">
                <h3 className="text-[32px] text-[#7878FF] font-medium">
                  {item.title}
                </h3>
                <p className="text-[#6D6D6D] font-medium ">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* second part */}
      <div className="mt-10 flex items-center">
        <img src={DriverImage.src} alt="" className="w-[624px] h-[320px]" />

        <div className="bg-white w-[584px] h-[240px] p-8 rounded-[16px] relative flex justify-center -ml-10">
          <h2 className="text-white text-[24px] bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] rounded-[12px] px-4 py-2 absolute -top-6">
            We Oblige
          </h2>
          <div className="w-full flex items-center justify-between gap-3">
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium  text-[18px]">Vehicle Compliance</h4>
              </div>
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium  text-[18px]">Chauffeur Management</h4>
              </div>
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium  text-[18px]">HR Compliance</h4>
              </div>
            </div>
            <div className="bg-[#DBDBDB] w-[1px] h-[70%]"></div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium  text-[18px]">Women Safety</h4>
              </div>
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium  text-[18px]">Safety & Security</h4>
              </div>
              <div className="flex gap-3">
                <span>
                  <CheckIcon className="text-[#00CE18]" />
                </span>
                <h4 className="font-medium text-[18px]">Supply Chain Management</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOI;
