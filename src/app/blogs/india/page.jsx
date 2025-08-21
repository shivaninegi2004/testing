import React from "react";
import MainIndiaPage from "@/app/blogs/india/MainIndiaPage";
export const metadata = {
  title: "Blogs - India",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: `https://www.wticabs.com/blogs/india`,
  },
};

const page = () => {
  return (
    <>
      <MainIndiaPage />
    </>
  );
};

export default page;
