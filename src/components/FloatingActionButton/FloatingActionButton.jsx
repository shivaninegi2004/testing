"use client"
import React from "react";
import { RiWhatsappFill } from "react-icons/ri";

const FloatingActionButton = () => {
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
    <div className="fixed right-4 z-50 bottom-4 flex">
      <button className="bg-white rounded-full p-2 shadow-lg" onClick={whatsAppChatHandler}>
        <RiWhatsappFill className="text-[28px] text-[#19ec27]"/>
      </button>
    </div>
  );
};

export default FloatingActionButton;
