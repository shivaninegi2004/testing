import React from "react";
import Eye from "@/assets/image/B2bImages/eye.svg";
import Mission from "@/assets/image/B2bImages/mission.svg";
const MVG = () => {
  const data = [
    {
      img: Mission.src,
      title: "Our Mission",
      description: `WTi will consistently deliver the highest quality of services to its clients using the best technology. WTi is committed to supporting responsible, sustainable, and profitable growth by providing innovative services to its clients, offering great career opportunities to its employees, and creating value for all stakeholders.`,
    },
    {
      img: Eye.src,
      title: "Our Vision",
      description: `To be the largest and the most respected player in “business to business” segment servicing the personnel ground transportation needs of our clients.`,
    },
  ];
  return (
    <div className="py-[60px] flex flex-col gap-10">
      <div className=" flex flex-col items-center">
        <div className="text-center w-[770px]">
          <h3 className="font-semibold text-[48px] text-[#000088]">
            Empowering Your Success,
          </h3>
          <h3 className="font-semibold text-[48px] text-[#7878FF] ">
            Our Mission, Vision and Goal
          </h3>
          <p className="font-semibold  text-[#808080] mt-5">
            Our mission is to provide safe, reliable, and affordable cab
            services that offer a seamless and comfortable travel experience. We
            envision becoming a leading name in the industry, recognized for
            exceptional customer service, innovative technology, and
            eco-friendly travel solutions. Our goal is to ensure every journey
            is punctual, stress-free, and enjoyable while continuously expanding
            our reach and enhancing customer satisfaction.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-10">
        {data.map((item, i) => (
          <div
            className="w-[580px] h-[290px] bg-white rounded-[16px] px-[28px] py-[24px] flex flex-col gap-5"
            key={i}
          >
            <p>
              <img src={item.img} alt="" className="h-[60px] w-[60px]" />
            </p>
            <h4 className="text-[#7878FF] text-[24px] font-semibold">
              {item.title}
            </h4>
            <p className="text-[14px] text-[#545454] font-medium">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default MVG;
