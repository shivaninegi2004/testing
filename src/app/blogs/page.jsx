import React from "react";
import BlogMainPage from "./BlogMainPage";
export const metadata = {
  title: "Explore Our Blogs - WTicabs",
  description: `Discover expert insights, tips, and updates about WTI Cabs, your trusted car rental service. Explore blogs on travel, convenience, and the best car rental experiences for your journeys.`,
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: `https://www.wticabs.com/blogs`,
  },
};
const page = () => {
  return (
    <>
      <BlogMainPage />
    </>
  );
};
export default page;

// -----------------

// "use client";
// import React, { useEffect } from "react";

// // import ArrowRightIcon from "@mui/icons-material/ArrowRight";
// // import Link from "next/link";
// import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
// import RecentBlog from "@/components/Blogs/RecentBlog";
// import FeaturedBlog from "@/components/Blogs/FeaturedBlog";
// import BlogCategory from "@/components/Blogs/BlogCategory";
// import BlogTags from "@/components/Blogs/BlogTags";
// import { CountryWiseBlog } from "@/components/Blogs/CountryWiseBlog";
// import { InternationalBlogs } from "@/components/Blogs/InternationalBlog";
// import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
// import ExploreByTravels from "@/components/Blogs/ExploreByTravel";
// import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
// import OfferBanner from "@/assets/image/OfferBanner.svg";
// import { useDispatch } from "react-redux";
// import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

// const BlogMainPage = () => {
//   const dispatch = useDispatch();
//   useEffect(() => {
//     dispatch(showLoader());
//     const timer = setTimeout(() => {
//       dispatch(hideLoader());
//     }, 1000);
//     return () => clearTimeout(timer);
//   }, []);
//   return (
//     <>
//       <BlogsTitleAndNavigation />
//       {/* slider image */}
//       <div className=" h-[500px]">
//         <FeaturedBlog />
//       </div>
//       {/* BreadCrumd */}
//       <div className="bg-[#EDEDF3]">
//         <Breadcrumb />
//       </div>
//       {/* Recent Blog */}
//       <div className="mt-12 mb-12 w-[1200px] m-auto">
//         <RecentBlog />
//       </div>
//       {/* Country International Blog and Sidebar */}
//       <div className="bg-[#EDEDF3] pt-16 pb-10">
//         <div className=" flex justify-between w-[1200px] m-auto">
//           <div className="w-[64%]">
//             <CountryWiseBlog />

//             {/* Banner */}
//             <div className="w-full h-[188px] bg-white my-10">
//               <img src={OfferBanner.src} alt="" />
//             </div>

//             {/* International Blog */}
//             <InternationalBlogs />
//           </div>
//           {/* ------------------------- SIDE BAR (Category and Tags) ----------------------------- */}
//           <div className="w-[34%]">
//             <BlogCategory />
//             <BlogTags />
//           </div>
//         </div>
//       </div>
//       <ExploreByTravels />
//       <ExploreBySeasons />
//     </>
//   );
// };

// export default BlogMainPage;
