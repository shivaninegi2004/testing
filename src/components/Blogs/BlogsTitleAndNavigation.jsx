"use client";
import React from "react";
import Link from "next/link";
import { ExploreByTravel } from '@/components/Blogs/ExploreByTravel';

const BlogsTitleAndNavigation = () => {
  return (
    <div className="w-full bg-[#EDEDF3]">
      <div className="flex justify-between items-center pt-16 pb-2 w-[1200px] mx-auto">
        <div className="text-2xl font-bold text-[#424242]">Blogs</div>
        <div className="flex text-[#5C5C5C] font-medium">
          <div className="px-4  ">
            <Link href="/blogs/india">India</Link>{" "}
          </div>
          |
          <div className="px-4">
            <Link href="/blogs/international">International</Link>
          </div>
          |
          <div className="px-4 ">
            <Link href="/blogs/explore-by-season">Explore by Season</Link>
          </div>
          |
          <div className="px-4">
            <Link href="/blogs/explore-by-travel">Explore by Travel</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogsTitleAndNavigation;
