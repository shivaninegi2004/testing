import React from "react";
import NotFoundImg from '@/assets/image/404.svg';

const NotFound = () => {
  return (
    <div className="w-full h-full pt-[70px]">
      <img
        src={NotFoundImg.src}
        alt="404 not found"
        className="object cover w-full h-full"
      />
    </div>
  );
};

export default NotFound;
