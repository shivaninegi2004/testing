import { Skeleton } from "@mui/material";
import React from "react";

const PageSkeletonDesktop = () => {
  return (
    <>
      <div className="w-full flex flex-col border gap-4 border-[#cdcdcd] py-5 px-8 rounded-[12px]">
        <div className="grow">
          <div className="flex flex-col items-center gap-3">
            <Skeleton variant="rectangular" width="240px" height="40px" />
            <Skeleton variant="rectangular" width="280px" height="32px" />
          </div>
        </div>
        <div className="grow mb-6">
          <div className="flex gap-6 w-full">
            <div className="flex flex-col items-center w-full gap-3">
              <Skeleton variant="rectangular" className="w-full" height="240px" />
            </div>
            <div className="flex flex-col items-start w-full  gap-3">
              <Skeleton variant="rectangular" width="240px" height="20px" />
              <Skeleton variant="rectangular" width="240px" height="20px" />
              <Skeleton variant="rectangular" width="240px" height="20px" />
              <Skeleton variant="rectangular" width="240px" height="20px" />
            </div>
          </div>
        </div>
        <div className="grow">
          <div className="flex gap-6 w-full">
            <div className="flex flex-col items-start w-full  gap-3">
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full" height="20px" />
            </div>
            <div className="flex flex-col items-start w-full  gap-3">
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full" height="20px" />
              <Skeleton variant="rectangular" className="w-full"height="20px" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageSkeletonDesktop;
