import React from "react";
import TrustB2B from "@/assets/image/TrustB2B.svg";
const B2bBussinessWork = () => {
  return (
    <div className=" h-[540px] my-auto flex flex-col justify-center w-full">
      <div className="grid grid-cols-2 gap-3 justify-between ">
        <div className="flex flex-col gap-2 ">
          <h1 className="text-[36px] font-bold">
            How <span className="text-[#7878FF]">WTi</span> For <br />
            <span className="text-[#7878FF]">Business</span> Works?
          </h1>
          <div>
            {/* step 1 */}
            <div className="flex items-center gap-16 p-2">
              <div className="h-[44px] w-[96px] relative bg-white">
                <div className="text-center h-[50px] w-[96px] absolute z-10 pt-1 border-t border-l border-b border-r-transparent border-[#7878FF]  rounded-tl-lg rounded-bl-lg flex items-center justify-center shadow-[-4px_0_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1),0_0_0_rgba(0,0,0,0)]">
                  Step 3
                </div>
                <span className="h-[39px] w-[40px] absolute z-[11] -right-[16px] top-[5px]  rounded-md rotate-45 border-t border-r border-[#7878FF] shadow-[0_-4px_6px_rgba(0,0,0,0.1),4px_0_6px_rgba(0,0,0,0.1)]"></span>
              </div>
              <div className="border-b border-[#E7E7E7] p-3">
                <p className="text-[20px] text-[#333]">
                  tehis juwvbci iihfkbsikvbsb
                </p>
              </div>
            </div>
            {/*  */}
            <div className="flex items-center gap-16 p-2">
              <div className="h-[44px] w-[96px] relative ">
                <div className="text-center h-[50px] w-[96px] absolute z-10 bg-white pt-1 border-t border-l border-b border-[#FFFFFF]  rounded-tl-lg rounded-bl-lg flex items-center justify-center shadow-[-4px_0_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]">
                  Step 3
                </div>
                <span className="h-[39px] w-[40px] absolute z-0 -right-[16px] top-[5px] rounded-md rotate-45 border-t border-r border-[#FFFFFF] shadow-[0_-4px_6px_rgba(0,0,0,0.1),4px_0_6px_rgba(0,0,0,0.1)]"></span>
              </div>
              <div className="border-b border-[#E7E7E7] p-3">
                <p className="text-[20px] text-[#333]">
                  tehis juwvbci iihfkbsikvbsb
                </p>
              </div>
            </div>
            {/* step 3 */}
            <div className="flex items-center gap-16 p-2">
              <div className="h-[44px] w-[96px] relative ">
                <div className="text-center h-[50px] w-[96px] absolute z-10 bg-white pt-1 border-t border-l border-b border-[#FFFFFF]  rounded-tl-lg rounded-bl-lg flex items-center justify-center shadow-[-4px_0_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]">
                  Step 3
                </div>
                <span className="h-[39px] w-[40px] absolute z-0 -right-[16px] top-[5px] rounded-md rotate-45 border-t border-r border-[#FFFFFF] shadow-[0_-4px_6px_rgba(0,0,0,0.1),4px_0_6px_rgba(0,0,0,0.1)]"></span>
              </div>
              <div className="border-b border-[#E7E7E7] p-3">
                <p className="text-[20px] text-[#333]">
                  tehis juwvbci iihfkbsikvbsb
                </p>
              </div>
            </div>
            {/* step 4 */}
            <div className="flex items-center gap-16 p-2">
              <div className="h-[44px] w-[96px] relative ">
                <div className="text-center h-[50px] w-[96px] absolute z-10 bg-white pt-1 border-t border-l border-b border-tbl-[#FFFFFF]  rounded-tl-lg rounded-bl-lg flex items-center justify-center shadow-[-4px_0_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]">
                  Step 3
                </div>
                <span className="h-[39px] w-[40px] absolute z-0 -right-[16px] top-[5px]  rounded-md rotate-45 border-t border-r border-[#FFFFFF] shadow-[0_-4px_6px_rgba(0,0,0,0.1),4px_0_6px_rgba(0,0,0,0.1)]"></span>
              </div>
              <div className="border-b border-[#E7E7E7] p-3">
                <p className="text-[20px] text-[#333]">
                  tehis juwvbci iihfkbsikvbsb
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className=" flex items-center justify-end w-full">
          <img src={TrustB2B.src} alt="" className="" />
        </div>
      </div>
    </div>
  );
};

export default B2bBussinessWork;
