import React from "react";
export const ChooseUsCard = ({item}) => {
  return (
    <div className="flex flex-col gap-4 p-5 hover:bg-[#7878ff] w-[270px] h-[250px]  rounded-[12px] group transition-transform transform hover:scale-105">
      <img
        src={item.img}
        alt=""
        className="h-[56px] w-[56px] transition duration-200 group-hover:brightness-0 group-hover:invert"
      />
      <h4 className="text-xl text-[#7878FF] font-bold group-hover:text-white">
       {item?.title}
      </h4>
      <p className="text-[#444] group-hover:text-white">
      {item?.description}
      </p>
    </div>
  );
};
