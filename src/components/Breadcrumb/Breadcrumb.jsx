"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatSentence } from "@/utils/commonFunction";

// function capitalize(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
// }
// function formatSentence(sentence) {
//   const words = sentence?.replace(/-/g, " ").split(" ");
//   return words
//     .map((word, index) => {
//       const lowerCaseWord = word.toLowerCase();
//       if (grammarElements.includes(lowerCaseWord)) {
//         return index === 0 ? capitalize(lowerCaseWord) : lowerCaseWord;
//       }
//       return capitalize(word);
//     })
//     .join(" ");
// }

export const Breadcrumb = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i} className="capitalize">
            {item}
          </Link>
        ) : i == 1 ? (
          <React.Fragment key={i}>
            {/* <span className="capitalize">
              {" / "}
              {country}
            </span> */}
            <Link
              href={"/blogs/category/" + item}
              key={i}
              className="capitalize"
            >
              {" / "}
              {item?.replace(/-/g, " ")}
            </Link>
          </React.Fragment>
        ) : i == 2 ? (
          <Link href={"/blogs/category/" + item} key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </Link>
        ) : (
          <span key={i}>
            {" / "}
            {formatSentence(item)}
          </span>
        )
      )}
    </div>
  );
};
export const BreadcrumbInternational = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i}>
            {item}
          </Link>
        ) : i == 1 ? (
          <Link href={"/blogs/" + item} key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </Link>
        ) : i == 2 ? (
          <Link href={"/blogs/category/" + item} key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </Link>
        ) : (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
      {/* {breadcrumbs && (
        <>
          {" / "}
          <Link href={pathname}>{breadcrumbs}</Link>
        </>
      )} */}
    </div>
  );
};
export const BreadcrumbTag = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i} className="capitalize">
            {item}
          </Link>
        ) : (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
      {/* {breadcrumbs && (
        <>
          {" / "}
          <Link href={pathname}>{breadcrumbs}</Link>
        </>
      )} */}
    </div>
  );
};
export const BreadcrumbSeason = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i} className="capitalize">
            {item}
          </Link>
        ) : i == 1 ? (
          <Link href={"/blogs/explore-by-season/"} key={i}>
            {" / "}
            Explore by Season
          </Link>
        ) : (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
    </div>
  );
};
export const BreadcrumbTravel = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i} className="capitalize">
            {item}
          </Link>
        ) : i == 1 ? (
          <Link href={"/blogs/explore-by-travel/"} key={i}>
            {" / "}
            Explore by Travel
          </Link>
        ) : (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
    </div>
  );
};
export const BreadcrumbPage = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <span key={i} className="capitalize">
            {item}
          </span>
        ) : (
          <span
            key={i}
            className={item.length > 3 ? "capitalize" : "uppercase"}
          >
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
    </div>
  );
};

export const BreadcrumbThings = ({ country }) => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <span key={i} className="capitalize">
            {item?.replace(/-/g, " ")}
          </span>
        ) : (
          <span
            key={i}
            className={item.length > 3 ? "capitalize" : "uppercase"}
          >
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        )
      )}
    </div>
  );
};
export const BreadcrumbAuthor = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  // Remove leading/trailing slashes and split the path into an array
  let pathArray = pathname?.split("/").filter(Boolean);
  // console.log(pathArray);

  // Join the breadcrumbs only if the path contains more than '/blogs'
  let breadcrumbs = pathArray?.length > 1 ? pathArray?.join(" / ") : "";

  return (
    <div className="w-[1200px] m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) =>
        i == 0 ? (
          <Link href={"/" + item} key={i} className="capitalize">
            {item}
          </Link>
        ) : i == 1 ? (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        ) : i == 2 ? (
          <span key={i} className="capitalize">
            {" / "}
            {item?.replace(/-/g, " ")}
          </span>
        ) : (
          <span key={i}>
            {" / "}
            {formatSentence(item)}
          </span>
        )
      )}
    </div>
  );
};
export const BreadcrumbAirportCounter = () => {
  let pathname = usePathname();
  pathname = decodeURIComponent(pathname);

  let pathArray = pathname?.split("/").filter(Boolean);

  return (
    <div className="md:w-[1200px] w-full m-auto py-4 text-[#515151]">
      <Link href="/">Home</Link> {" / "}
      {pathArray?.map((item, i) => {
        let displayText = item.replace(/-/g, " ");
        let linkPath = item === "airport-counter" ? "airport-counters" : item;

        return i === 0 ? (
          <span key={i} className="capitalize">
            {displayText}
          </span>
        ) : i === 1 ? (
          <Link href={"/" + linkPath} key={i} className="capitalize">
            {" / "}
            {displayText}
          </Link>
        ) : (
          <span key={i} className={item.length > 3 ? "capitalize" : "uppercase"}>
            {" / "}
            {displayText}
          </span>
        );
      })}
    </div>
  );
};
