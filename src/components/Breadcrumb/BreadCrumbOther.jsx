"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const BreadCrumbOther = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/")[1]?.split("-")?.join(" ");

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151] ">
      <Link href="/">Home</Link> {" / "}{" "}
      <Link href={"/workplace-commute"}>B2B</Link> {" / "}{" "}
      <span className="capitalize">{pathArray}</span>
      {/* <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) => (
        <Link href={item} key={i}>
          {item}
        </Link>
      ))} */}
    </div>
  );
};
