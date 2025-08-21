import React from "react";
import SingleTravel from "@/app/blogs/explore-by-travel/[travel]/SingleTravel";
import {capitalizeWords} from "@/utils/commonFunction"
export function generateMetadata({ params }) {
  let { travel } = params;
  travel = capitalizeWords(decodeURIComponent(travel));

  return {
    title: `Blogs - Explore by Travel - ${travel}`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/blogs/explore-by-travel/${travel}`,
    },
  };
}
const page = ({ params }) => {
  let { travel } = params;
  travel = decodeURIComponent(travel);
  return (
    <div>
      <SingleTravel travel={travel} />
    </div>
  );
};

export default page;
