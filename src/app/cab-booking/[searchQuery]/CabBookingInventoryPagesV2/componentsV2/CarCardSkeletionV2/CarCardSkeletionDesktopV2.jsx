import { Skeleton } from "@mui/material";
import React from "react";

const CarCardSkeletionDesktopV2 = () => {
  return (
    <>
      <div className="flex w-[70%] h-[160px] border border-[#c7c7c7] p-4 rounded-[8px] mt-12">
        <div className="w-[25%] h-full">
          <Skeleton
            variant="rounded"
            sx={{ height: "100%" }}
            className="size-full"
          />
        </div>
        <div className="w-[50%] justify-end flex flex-col px-2  h-full">
          <Skeleton className="" variant="text" height={40} />
          <Skeleton className="" variant="text" height={40} />
          <Skeleton className="" variant="text" height={20} />
          <Skeleton className="mt-6" variant="text" height={20} />
        </div>
        <div className="w-[25%]  h-full">
          <Skeleton className="" variant="text" height={40} />
          <Skeleton className="" variant="text" height={20} />

          <button className="w-[180px]">
            <Skeleton
              sx={{ borderRadius: "24px" }}
              className="w-full mt-4"
              height={56}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default CarCardSkeletionDesktopV2;
