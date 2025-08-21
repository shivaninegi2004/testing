import React from "react";

const LocationText = ({ tripCode, sourceTitle, destinationTitle }) => {

  return (
    <>
      <div className="border-b border-[#EAEAEA] pb-4 w-full mt-6">
        <h3 className="tex-[#000000] text-[16px] font-semibold leading-[20px]">
          Your Transfer
        </h3>
      </div>

      <div className="flex border-b border-[#EAEAEA] pb-3">
        <div
          className={
            tripCode != 3 ? "w-6/12 border-e border-[EAEAEA]" : "w-full"
          }
        >
          <div className="flex flex-col w-full">
            <div className="flex items-center gap-1">
              <span className="inline-block size-[8px] bg-[#00D768] rounded-[50%]"></span>
              <span className="text-[14px] text-[#909090] font-normal">
                From
              </span>
            </div>
            <h3 className="text-[#535353] text-[14px] leading-[16px] font-black">
              {/* IGi Airport Delhi */}

              {sourceTitle}
            </h3>
          </div>
        </div>

        {tripCode != 3 && (
          <div className="w-6/12 ps-2">
            <div className="flex flex-col w-full">
              <div className="flex items-center gap-1">
                <span className="inline-block size-[8px] bg-[#FF0000] rounded-[50%]"></span>
                <span className="text-[14px] text-[#909090] font-normal">
                  To
                </span>
              </div>
              <h3 className="text-[#535353] text-[14px] leading-[16px] font-black">
                {/* Sector 74, Honda chowk Gurug..... */}
                {destinationTitle}
              </h3>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default LocationText;
