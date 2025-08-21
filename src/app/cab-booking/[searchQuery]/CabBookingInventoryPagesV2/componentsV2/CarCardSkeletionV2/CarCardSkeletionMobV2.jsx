import { Skeleton } from "@mui/material";
import React from "react";

const CarCardSkeletionMobV2 = () => {
  return (
    <>
      {[1, 2, 3, 4].map((_, i) => {
        return (
          <>
            <div className="flex flex-col gap-2 p-3 pt-6 rounded-[12px] bg-white">
              <div className="flex gap-2">
                <Skeleton variant="rounded" width={120} height={80} />
                <div className="flex flex-col gap-3 w-full">
                  <Skeleton variant="rounded" width={160} height={40} />
                  <Skeleton variant="rounded" width={120} height={20} />
                </div>
              </div>
              <div className="flex justify-between w-full">
                <Skeleton variant="rounded" width={120} height={32} />
                <div className="flex flex-col gap-1">
                  <Skeleton variant="rounded" width={60} height={10} />
                  <Skeleton variant="rounded" width={80} height={20} />
                </div>
              </div>
            </div>
          </>
        );
      })}
    </>
  );
};

export default CarCardSkeletionMobV2;
