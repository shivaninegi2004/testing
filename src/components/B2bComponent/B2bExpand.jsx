import React from "react";

const B2bExpand = () => {
  return (
    <div className="pt-10 pb-16 w-full">
      <div className="text-center">
        <h2 className="font-semibold text-[32px] text-[#000088]">
          Expansive Nationwide and Global Presence
        </h2>
        <h3 className="text-[24px] font-medium text-[#333]">
          We pride ourselves on being a truly national and global partner in
          mobility:
        </h3>
      </div>

      <div className="text-[#757575] grid grid-cols-3 gap-[32px] mt-10">
        <div className="w-[378px] h-[152px] bg-[#fff] rounded-[12px] py-[32px] px-[20px] text-[20px]  border-l-2 border-b-2 border-l-blue-600 border-b-blue-600">
          <p>
            Operating across{" "}
            <span className="text-[#7878FF] font-bold text-[24px]">Tier 1</span>{" "}
            and{" "}
            <span className="text-[#7878FF] font-bold text-[24px]">Tier 2</span>{" "}
            locations to ensure accessibility in remote and emerging regions.
          </p>
        </div>
        <div className="w-[378px] h-[152px] bg-[#fff] rounded-[12px] py-[32px] px-[20px]  text-[20px]  border-l-2 border-b-2 border-l-blue-600 border-b-blue-600">
          <p>
            Supporting seamless travel with{" "}
            <span className="text-[#7878FF] font-bold text-[24px]">
              17+ airport counters
            </span>{" "}
            across key locations.
          </p>
        </div>{" "}
        <div className="w-[378px] h-[152px] bg-[#fff] rounded-[12px] py-[32px] px-[20px] text-[20px]  border-l-2 border-b-2 border-l-blue-600 border-b-blue-600">
          <p>
            A presence in every{" "}
            <span className="text-[#7878FF] font-bold text-[24px]">
              {" "}
              corner of India
            </span>{" "}
            and now expanding our footprint globally, with registration in
            London.
          </p>
        </div>
      </div>
    </div>
  );
};

export default B2bExpand;
