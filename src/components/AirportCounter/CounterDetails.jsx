import React from "react";
import ContactIcon from "@/assets/image/AirportCounterImages/ContactIcon.svg";
import EmailIcon from "@/assets/image/AirportCounterImages/EmailIcon.svg";
import LocationIcon from "@/assets/image/AirportCounterImages/LocationIcon.svg";

const CounterDetails = ({
  slug, contactNumber, email, location, imagePath,}) => {
  const formattedSlug = slug ? slug.charAt(0).toUpperCase() + slug.slice(1): "";

  return (
    <div className="bg-white shadow-lg rounded-lg p-[16px] mx-[16px] md:mx-0 md:p-10 lg:p-[32px] flex flex-col lg:flex-row my-10 md:my-14 lg:my-[60px] items-center lg:h-[320px]">
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <h3 className="text-[#000088] text-[20px] md:text-[22px] lg:text-[24px] font-semibold mb-4 md:mb-6">
          {formattedSlug} Counter Details
        </h3>
        <img
          src={imagePath}
          className="w-full h-auto max-h-[200px] md:max-h-[250px] lg:max-h-none rounded-lg"
        />
      </div>

      <div className="hidden lg:block w-[1px] bg-gray-300 h-[17rem] mx-6"></div>

      <div className="md:w-1/2 w-full text-[#333333] md:mt-0 mt-[32px]">
        <h2 className="text-[#000] text-[24px] font-bold mb-[10px]">
          We are here for you!
        </h2>
        <p className="text-[14px] mb-[16px]">
          for more info or enquiry about our products project, and pricing
          please feel free to get in touch with us.
        </p>

        <div className=" text-[#666] text-[16px] font-normal">
          <div className="flex items-center border-b pb-2 mb-[4px] mt-[0px]">
            <img className="w-[50px]" src={ContactIcon.src} />
            <p>
              <span>{contactNumber}</span>
            </p>
          </div>

          <div className="flex items-center border-b pb-2 mb-[4px] mt-[0px]">
            <img className="w-[50px]" src={EmailIcon.src} />
            <p>
              <span>{email}</span>
            </p>
          </div>

          <div className="flex items-center m-[0px]">
            <img className="w-[50px]" src={LocationIcon.src} />
            <p>
              <span>{location}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterDetails;
