import React from "react";
import { IoMdArrowBack } from "react-icons/io";

const Button = ({ onClick = () => {}, children }) => {
  return (
    <button onClick={onClick} className="text-[#333333] text-[24px] my-5 p-4">
      {/* <IoMdArrowBack /> */}
      {children}
    </button>
  );
};

export default Button;
