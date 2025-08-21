import React from "react";
import Testimonials_img from "@/assets/image/AboutImages/Testimonials_img.svg";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import WorldMap from "@/assets/image/B2bImages/worldMap.svg";
const ClientTestimonialsCard = () => {
  const worldMapImage = {
    backgroundImage: `url(${WorldMap.src})`,
  };
  return (
    <div className="grid grid-cols-2 items-center w-full gap-10  py-16 ">
      {/* image */}
      <div className="w-[519px] h-[303px] relative ">
        <img
          src={Testimonials_img.src}
          alt=""
          className="w-[501px] h-[285px] rounded-[16px] z-10 absolute top-0 left-0"
        />
        <div className="w-[380px] h-[273px] block bg-[#7878ff]  rounded-[16px]  absolute right-6 -bottom-[1px]" />
      </div>
      {/* Right side */}
      <div style={worldMapImage} className="object-cover">
        <div>
          <h2 className="text-[24px] text-[#7878FF] font-semibold">
            Client Testimonials
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-[40px] font-bold ">
            What Our clients Say About Us
          </h1>
          {/* About services */}
          <div>
            <p>
              After implementing our services, employee commute times were
              reduced by 20%, and punctuality improved by 30%. The company
              reported increased satisfaction among staff, and transportation
              logistics became more streamlined and cost-efficient.
            </p>
          </div>
          {/* Author name */}
          <div className="flex gap-3 mt-4  items-center">
            <div>
              <span className=" rounded-full ">
                <AccountCircleOutlinedIcon
                  sx={{ fontSize: "40px", color: "gray" }}
                />
              </span>
            </div>

            <div className="">
              <p className="text-[#000] font-medium ">Sarthak tyagi</p>
              <p className="text-[#797979] ">ASND Technology</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientTestimonialsCard;
