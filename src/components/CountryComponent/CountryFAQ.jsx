"use client";
import React, { useState, useEffect } from 'react'
import { FaqCard } from "@/components/FaqSection/FaqCard";

const CountryFAQ = () => {
    // Calculate the middle index to divide the array
    const middleIndex = Math.ceil(faqArray.length / 2);

    // Divide the array into two parts
    const firstPart = faqArray.slice(0, middleIndex);
    const secondPart = faqArray.slice(middleIndex);
    return (
        <div className="flex flex-col gap-5">
            <div>
                <h1 className="font-bold text-[24px] text-[#7878FF]">{categoryName} <span className="border border-b-4 w-16 h-1 inline-block rounded-xl border-b-[#7878FF] ml-5"></span></h1>
            </div>
            <div className="grid grid-cols-2 gap-8 items-start p-0">
                <div className="grid grid-cols-1 gap-4">
                    {firstPart?.map((ele, i) => {
                        return (
                            <div key={i} className="p-0">
                                <FaqCard ele={ele} />
                            </div>
                        );
                    })}
                </div>
                <div className="grid grid-cols-1 gap-4">
                    {secondPart?.map((ele, i) => {
                        return (
                            <div key={i}>
                                <FaqCard ele={ele} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default CountryFAQ