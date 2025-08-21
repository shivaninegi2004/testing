import React from "react";
import Corporate1 from "@/assets/image/B2bImages/Corporate1.svg";
import Corporate2 from "@/assets/image/B2bImages/Corporate2.svg";
import Corporate3 from "@/assets/image/B2bImages/Corporate3.svg";
import Corporate4 from "@/assets/image/B2bImages/Corporate4.svg";
import Corporate5 from "@/assets/image/B2bImages/Corporate5.svg";

const Culture = () => {
  const cultureImages = [
    {
      img: Corporate1.src,
    },
    {
      img: Corporate2.src,
    },
    {
      img: Corporate3.src,
    },
    {
      img: Corporate4.src,
    },
    {
      img: Corporate5.src,
    },
  ];
  return (
    <div className="w-full py-[40px] md:py-[60px] flex flex-col gap-6 md:gap-10 px-4 md:px-0">
      <div className="flex items-center justify-center">
        <div className="text-center w-[1000px]">
          <h2 className="text-[#000088] font-semibold md:text-[44px] md:leading-[44px] text-[30px] leading-[30px]">Our Culture</h2>
          <p className="text-[#333] mt-6 text-center md:text-[16px] text-[14px] md:leading-[24px] leading-[20px]">
            At WTicabs, we have fostered a culture that encourages innovation
            and creativity. Our leadership team is very clear that the success
            of our company is directly proportional to the success of each and
            every employee.<br /> That’s why we take great efforts to maintain a work
            environment that empowers its team members to move forward
            professionally by taking ownership and learning from every project
            they work on. Coming to work and building amazing transport
            solutions, delivering quality service and client satisfaction should
            be fun and based on our journey till date, we think that we are
            heading in the right direction.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center w-full">
        {cultureImages.map((item, i) => (
          <img key={i} src={item.img} alt="" className="md:w-[252px] md:h-[260px] w-[100%] h-auto" />
        ))}
      </div>
    </div>
  );
};

export default Culture;
