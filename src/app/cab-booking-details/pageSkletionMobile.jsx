import React from "react";
import { Skeleton } from "@mui/material";

const PageSkletionMobile = () => {
  return (
    <div className="w-full p-4 relative">
      <div className="flex flex-col w-full gap-8">
        <div className="vehicle-card-skeleton bg-white p-4">
          <div className="flex w-full">
            {/* Vehicle Image  */}
            <div className="">
              <Skeleton
                variant="rounded"
                sx={{ height: "180px" }}
                className="w-[200px]"
              />
              <div className="flex flex-col gap-2 mt-3">
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
              </div>
            </div>
            {/* Vehicle Details */}
            <div className="w-full ms-3">
              <Skeleton variant="rounded" sx={{ height: "40px" }} />
              <div className="flex gap-3">
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
              </div>
              <div className="flex flex-col gap-3">
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
                <Skeleton variant="rounded" sx={{ height: "40px" }} />
              </div>
            </div>
          </div>
        </div>

        {/* inclusion and exclusion skeleton */}

        <InclusionAndExclusionMobileSkeleton />

        {/* Choose Extras skeeleton */}
        <ChooseExtrasSkeleton />
        <div className="flex justify-between items-center w-full p-4 left-0 fixed bottom-0 bg-white ">
          <div className="">
            <Skeleton
              variant="rounded"
              sx={{ height: "80px" }}
              className="w-[120px]"
            />
          </div>
          <div className="">
            <Skeleton
              variant="rounded"
              sx={{ height: "80px" }}
              className="w-[160px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageSkletionMobile;

const InclusionAndExclusionMobileSkeleton = () => {
  return (
    <>
      <div className="flex flex-col gap-8 w-full bg-white p-4">
        <div className="flex flex-col gap-2">
          <Skeleton variant="rounded" sx={{ height: "40px" }} />
          <div className="flex flex-col gap-2">
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "280px" }}
            />
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "360px" }}
            />
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "380px" }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton variant="rounded" sx={{ height: "40px" }} />
          <div className="flex flex-col gap-2">
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "280px" }}
            />
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "360px" }}
            />
            <Skeleton
              variant="rounded"
              sx={{ height: "28px", width: "380px" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

const ChooseExtrasSkeleton = () => {
  return (
    <div className="flex flex-col gap-2 bg-white p-4">
      {/* <Skeleton variant="rounded" sx={{ height: "40px" }} /> */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <Skeleton variant="rounded" sx={{ height: "60px", width: "280px" }} />
          <Skeleton variant="rounded" sx={{ height: "60px", width: "280px" }} />
        </div>
        <div className="flex justify-between items-center">
          <Skeleton variant="rounded" sx={{ height: "60px", width: "280px" }} />
          <Skeleton variant="rounded" sx={{ height: "60px", width: "280px" }} />
        </div>
      </div>
    </div>
  );
};
