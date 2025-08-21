import React, { useState } from "react";
import ChooseExtraCardMobile from "./ChooseExtraCardMobile";

const ChooseExtraMobile = (props) => {
  const extra = props.extra || [];

  const [selected, setSelected] = useState([]);
  return (
    <>
      <div className="w-full mb-10">
        <h3 className="mb-4 px-3 text-[#000000] text-[24px] font-semibold leading-[28px]">
          Choose Extra
        </h3>
        <div className="grid grid-cols-1 gap-0 w-full">
          {extra.map((item, index) => {
            return (
              <ChooseExtraCardMobile
                item={item}
                key={index}
                selected={selected}
                setSelected={setSelected}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ChooseExtraMobile;
