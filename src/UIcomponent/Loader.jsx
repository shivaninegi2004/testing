"use client";
import React from "react";
import { useSelector } from "react-redux";
export const Loader = () => {
  const isLoading = useSelector((store) => store.loaderReducer?.isLoading);
  // console.log(isLoading)
  return (
    <>
      {isLoading && (
        <div className="flex items-center justify-center h-[100%] w-screen fixed z-[10000000] bg-gray-100 opacity-80">
          <div className="w-16 h-16 border-4 border-t-blue-700 border-gray-300 rounded-full animate-spin"></div>
        </div>
      )}
    </>
  );
};
