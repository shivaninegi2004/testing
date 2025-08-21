import React from "react";
import SeasonMainPage from "@/app/blogs/explore-by-season/SeasonMainPage";

export const metadata = {
  title: "Blogs - Explore by Season",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: `https://www.wticabs.com/blogs/explore-by-season`,
  },
};
const page = () => {
  return (
    <>
      <SeasonMainPage />
    </>
  );
};

export default page;
