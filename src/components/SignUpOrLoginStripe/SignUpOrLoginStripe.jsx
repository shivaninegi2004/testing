"use client";
import React from "react";
import SignUpOrLoginImg from "../../assets/image/signup_or_login_img.svg";
import EastIcon from "@mui/icons-material/East";
import { openModal, closeModal } from "@/lib/features/slices/loginModalSlice";
import { useDispatch } from "react-redux";

const SignUpOrLoginStripe = () => {
  const dispatch = useDispatch();
  return (
    <div className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] rounded-[12px] w-full py-2 ps-2 pe-9 mb-10 mt-12">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4">
          <img src={SignUpOrLoginImg.src} className="scale-[0.8]" alt="" />
          <div className="flex flex-col justify-center">
            <h4 className="text-[#FFFFFF] text-[24px] font-medium leading-[24px] mb-2">
              Sign up or Login Now
            </h4>
            <span className="text-[#FFFFFF] text-[16px] font-normal leading-[24px]">
              View your traveler information & unlock deals!
            </span>
          </div>
        </div>
        <button className="size-[44px] bg-white rounded-[4px] shadow-[0px_4px_4px_0px_#00000040]">
          <EastIcon
            className="size-full font-semibold text-[#EB840C]"
            onClick={() => dispatch(openModal())}
          />
        </button>
      </div>
    </div>
  );
};

export default SignUpOrLoginStripe;
