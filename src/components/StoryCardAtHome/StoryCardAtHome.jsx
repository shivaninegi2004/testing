import React from "react";
import Story1Img from "../../assets/image/story1_img.svg";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";
const StoryCardAtHome = (props) => {
  const { item } = props;

  return (
    <Link href={`/blog/${String(item.countryName).toLowerCase()}/${item.categories}/${item.slugs}`}>
      <div
        className="flex flex-col w-full h-[314px] cursor-pointer"
      // onClick={() => router.push(`/blogs/${item.categories}/${item.slugs}`)}
      >
        <div className="overflow-hidden rounded-[20px] h-[210px]">
          <img
            src={baseUrl.baseUrl + item.image}
            alt=""
            className="h-[210px] object-cover"
          />
        </div>
        <div className="">
          <h3 className="mt-2 mb-1 font-semibold text-[16px] text-[#373737]">
            {item.title}
          </h3>
          <div className="pe-3 two-line-truncate">
            <p className="text-[14px] font-medium leading-[24px] text-[#373737]">
              {item.metadesc}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default StoryCardAtHome;
