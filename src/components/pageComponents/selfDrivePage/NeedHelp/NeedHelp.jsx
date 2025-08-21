import React from "react";
import { MdOutlineMessage, MdLiveHelp } from "react-icons/md";
// import { MdLiveHelp } from "react-icons/md";
import { LuPhoneCall } from "react-icons/lu";
import Link from "next/link";

const NeedHelp = () => {
  const phoneNumber = "9250057902"; // Replace with the desired phone number
  const message = "Hello, I would like to inquire about your services!"; // Optional pre-filled message

  const whatsAppChatHandler = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber.replace(
      "+",
      ""
    )}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="w-full bg-white rounded-[12px] px-6 py-8 shadow-[0px_3px_20px_0px_#7373731F]">
      <div className="flex flex-col items-center gap-5 w-full">
        <div className="border-b border-[#EAEAEA] pb-3 w-full">
          <h3 className="tex-[#000000] text-[20px] text-center  font-semibold leading-[20px]">
            Need Help ?
          </h3>
        </div>
        <div className="flex flex-col gap-6 w-full">
          <div className="flex items-center gap-3 w-full cursor-pointer">
            <div className="bg-[#7878FF] rounded-[4px] p-2">
              <MdOutlineMessage className="text-[#fff] text-[24px]" />
              {/* ICON */}
            </div>
            <div className="flex flex-col " onClick={whatsAppChatHandler}>
              <h3 className="text-[#474747] text-[16px] leading-[20px] font-bold">
                Start a chat
              </h3>
              <span className="text-[#585858] text-[14px] leading-[20px] font-normal">
                We are always online
              </span>
            </div>
          </div>
          <Link href="/faq">
            <div className="flex items-center gap-3 w-full">
              <div className="bg-[#7878FF] rounded-[4px] p-2">
                <MdLiveHelp className="text-[#fff] text-[24px]" />
                {/* ICON */}
              </div>

              <div className="flex flex-col">
                <h3 className="text-[#474747] text-[16px] leading-[20px] font-bold">
                  Help Centre
                </h3>
                <span className="text-[#585858] text-[14px] leading-[20px] font-normal">
                  We are always online
                </span>
              </div>
            </div>
          </Link>
          <Link href={`tel:${phoneNumber}`}>
            <div className="flex items-center gap-3 w-full">
              <div className="bg-[#7878FF] rounded-[4px] p-2">
                <LuPhoneCall className="text-[#fff] text-[24px]" />
                {/* ICON */}
              </div>

              <div className="flex flex-col">
                <h3 className="text-[#474747] text-[16px] leading-[20px] font-bold">
                  Call Us
                </h3>
                <span className="text-[#585858] text-[14px] leading-[20px] font-normal">
                  We are always online
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NeedHelp;
