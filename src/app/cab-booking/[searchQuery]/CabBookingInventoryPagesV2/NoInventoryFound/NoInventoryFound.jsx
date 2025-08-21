import { useRouter } from "next/navigation";
import React from "react";

const NoInventoryFound = () => {
  const navigate = useRouter();
  return (
    <>
      <div className="w-full py-16">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center py-8">
            <h3 className="text-[20px] text-[#252525] font-semibold">
              No cabs available on this route
            </h3>
            <button
              className="primary_gradient_color py-2 px-8 rounded-[30px] text-[#fff] font-medium mt-3"
              onClick={() => navigate.push("/")}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NoInventoryFound;
