"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const SubBreadCrumb = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname
    ?.split("/")[1]
    ?.split("-")
    ?.join(" ")
    ?.replace(/in/g, "/");
  let x = pathname?.split("/")[1].indexOf("in");

  const location = pathname
    ?.split("/")[1]
    ?.slice(x + 3)
    ?.split("-");

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151] ">
      <Link href="/">Home</Link> {" / "}{" "}
      <Link href={"/workplace-commute"}>B2B</Link> {" / "}{" "}
      <Link
        href={`/${pathname?.split("/")[1]?.slice(0, x - 1)}`}
        className="capitalize"
      >
        {pathname
          ?.split("/")[1]
          ?.slice(0, x - 1)
          ?.replace(/-/g, " ")}
      </Link>
      {" / "}
      <span className="capitalize">
        {location[0]}{' '}
        {location.length == 2 && <span className="uppercase">{location[1]} </span>}
        {/* {pathname
          ?.split("/")[1]
          .slice(x + 3)
          ?.split("-")} */}
      </span>
      {/* <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) => (
        <Link href={item} key={i}>
          {item}
        </Link>
      ))} */}
    </div>
  );
};
