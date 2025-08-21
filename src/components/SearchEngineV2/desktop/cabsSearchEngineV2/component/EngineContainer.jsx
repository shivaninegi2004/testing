import React from "react";

const EngineContainer = ({children}) => {
  return (
    <>
      <div className={`w-[1200px] mx-auto`}>{children}</div>
    </>
  );
};

export default EngineContainer;
