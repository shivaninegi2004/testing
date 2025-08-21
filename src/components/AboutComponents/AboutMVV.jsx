import React from "react";
import Eye from "@/assets/image/B2bImages/eye.svg";
import Mission from "@/assets/image/B2bImages/mission.svg";
import Values from "@/assets/image/B2bImages/Our_Values.svg";
const AboutMVV = () => {
  const data = [
    {
      img: Mission.src,
      title: "Our Mission",
      description: `WTi delivers top-quality services with innovation, sustainability, and growth, creating value for clients, employees, and stakeholders.`,
    },
    {
      img: Eye.src,
      title: "Our Vision",
      description: `To be the largest and the most respected player in “business to business” segment servicing the personnel ground transportation needs of our clients.`,
    },
    {
      img: Values.src,
      title: "Our Values",
      description: `WTi upholds innovation, sustainability, excellence, and customer-centricity, ensuring growth and value for all stakeholders.`,
    },
  ];
  return (
    <div className="py-[32px] md:py-[60px] flex flex-col gap-10">
      <div className=" flex flex-col items-center text-center">
        <div className="max-w-[770px] px-4 md:px-0">
          <h3 className="font-semibold text-[30px] md:text-[40px] text-[#333333] leading-[30px] md:leading-[40px] pb-[8px] md:pb-[12px]">
            Empowering Your Success,
          </h3>
          <h3 className="font-semibold text-[22px] md:text-[40px] text-[#7878FF] leading-[40px]">
            Our Mission, Vision and Values
          </h3>
          <p className="font-medium text-[14px] md:text-[16px] text-[#808080] mt-2 md:mt-5 leading-[20px] md:leading-[24px]">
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
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white rounded-[16px] border border-[#EEEEEE] shadow-[0_0_12px_0_#C7C7C740] mx-4 md:mx-0">
        {data.map((item, i, arr) => (
          <React.Fragment key={i}>
            <div className="p-[32px] flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <p>
                  <img src={item.img} alt="" className="h-[60px] w-[60px]" />
                </p>
                <h4 className="text-[#646464] text-[24px] font-semibold leading-[24px]">
                  {item.title}
                </h4>
              </div>
              <p className="text-[14px] text-[#545454] font-medium leading-[20px]">
                {item.description}
              </p>
            </div>
            <hr className="md:hidden w-[80%] border-b md:border-b-0 md:border-r-0 last:border-0 border-[#E9E9E9]"></hr>
            {i != arr.length - 1 && (
              <span className="hidden md:inline h-[160px] border border-[#E9E9E9]"></span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
export default AboutMVV;
