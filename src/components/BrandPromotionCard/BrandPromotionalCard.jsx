import React from "react";
import safe_icon from "../../assets/image/safe_icon.svg";
import stripe_icon from "../../assets/image/stripe_icon.svg";
import msc from "../../assets/image/msc.svg";
import vbv from "../../assets/image/vbv.svg";
import safekey2 from "../../assets/image/safekey2.svg";
import Visa from "../../assets/image/Visa.svg";
import Amex from "../../assets/image/Amex.svg";
import ApplePay from "../../assets/image/ApplePay.svg";
import Bitpay from "../../assets/image/Bitpay.svg";
import DinersClub from "../../assets/image/DinersClub.svg";
import Discover from "../../assets/image/Discover.svg";
import GooglePay from "../../assets/image/GooglePay.svg";
import Maestro from "../../assets/image/Maestro.svg";
import Mastercard from "../../assets/image/Mastercard.svg";
import PayPal from "../../assets/image/PayPal.svg";

const BrandPromotionalCard = () => {
  return (
    <div className="w-full h-full p-7 flex flex-col gap-2 items-center justify-center rounded-[8px] bg-[#FFFFFF] py-[3.5rem]">
      <div className="flex gap-4">
        <img src={safe_icon.src} alt="safe_icon" />
        <div className="text-[32px] font-normal text-[#000000]">
          Guaranteed <span className="font-black">Safe & Secure</span> Checkouts
        </div>
        {/* <img src={stripe_icon.src} alt="stripe_icon" /> */}
      </div>

      <div className="h-[1px] w-[90%] bg-[#D6D6D6] my-4"></div>

      <div className=" flex gap-6 py-4">
        {/* <img src={PayPal.src} alt="vbv" /> */}
        <img src={Mastercard.src} alt="msc" />
        {/* <img src={Maestro.src} alt="safekey2" /> */}
        <img src={GooglePay.src} alt="safekey2" />
        {/* <img src={Discover.src} alt="safekey2" /> */}
        <img src={DinersClub.src} alt="safekey2" />
        {/* <img src={Bitpay.src} alt="safekey2" /> */}
        {/* <img src={ApplePay.src} alt="safekey2" /> */}
        <img src={Amex.src} alt="safekey2" />
        <img src={Visa.src} alt="safekey2" />
      </div>
      <div className="flex gap-[4.5rem] my-2">
        <img src={vbv.src} alt="vbv" />
        <img src={msc.src} alt="msc" />
        <img src={safekey2.src} alt="safekey2" />
      </div>
      
    </div>
  );
};

export default BrandPromotionalCard;
