import React from "react";
import B2BBanner from "@/assets/image/b2bBanner.svg";
import Container from "@/components/Container/Container";
import Reward from "@/assets/image/B2bImages/reward.svg";
import Innovative from "@/assets/image/B2bImages/innovative.svg";
import UsersIcon from "@/assets/image/B2bImages/usersIcon.svg";
const B2bWhatSet = () => {
  const bgBannerImage = {
    backgroundImage: `url(${B2BBanner.src})`,
  };
  const whatSet = [
    {
      title: "Driven by Experience & Excellence",
      icons: Reward.src,
    },
    {
      title: "Focused and Passionate Team",
      icons: UsersIcon.src,
    },
    {
      title: "Innovation and Creativity",
      icons: Innovative.src,
    },
  ];
  return (
    <div style={bgBannerImage} className="h-[296px] w-full p-10 ">
      <div>
        <h3 className="text-[#fff] text-[36px] font-semibold text-center">
          What Set&apos;s Us Apart
        </h3>
        <div className="grid grid-cols-3 gap-[42px] mt-10 mx-auto">
          {whatSet?.map((item, i) => (
            <div
              key={i}
              className="relative rounded-[12px] w-[352px] h-[112px]  flex items-center justify-end border border-[#E0E0F5] bg-white/10  backdrop-blur-[4] text-[#fff]"
            >
              <span className="rounded-[12px]  h-[72px] w-[72px] flex items-center justify-center border border-[#E0E0F5]  bg-white/10  backdrop-blur-[4]   absolute -left-[20px] z-10">
                <img src={item.icons} alt="" />
              </span>
              <h4 className="text-[24px] font-medium  w-[225px] mr-10">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default B2bWhatSet;
