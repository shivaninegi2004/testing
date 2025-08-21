import React from "react";
import CategoryPage from "./CategoryPage";
import { capitalizeWords } from "@/utils/commonFunction";
export async function generateMetadata({ params }) {
  const { category } = params;
  // You can use `slug` to create a dynamic title
  return {
    title: `Category - ${capitalizeWords(decodeURIComponent(category))}`,
    description: `Explore WTi's ${decodeURIComponent(
      category
    )} blogs with tips, updates, and guides for a seamless car rental experience.`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/blogs/category/${category}`,
    },
  };
}
const page = () => {
  return (
    <>
      <CategoryPage />
    </>
  );
};
export default page;

// ----------------------------- old code without SEO

// "use client";
// import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
// import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
// import React, { useState, useEffect } from "react";
// import { useParams } from "next/navigation";
// import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
// import axios from "axios";
// import { baseUrl } from "@/baseUrl";
// import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
// import { Pagination, Stack } from "@mui/material";
// import { Loader } from "@/UIcomponent/Loader";
// import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
// import { useDispatch } from "react-redux";
// import axiosInstance from "@/lib/axiosInstance";

// let link =
//   "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-980x653.jpg";

// const CategoryPage = () => {
//   let { category } = useParams();
//   category = decodeURIComponent(category);
//   const [allCategoryBlog, setAllCategoryBlog] = useState([]);
//   const [totalPage, setTotalPage] = useState(0);
//   const [page, setPage] = useState(1);
//   const dispatch = useDispatch();
//   const handleChange = (event, value) => {
//     setPage(value);
//   };

//   useEffect(() => {
//     // router.get("/getBlogsByCategoryPaginated/:category",getBlogsByCategoryPaginated);

//     let config = {
//       method: "get",
//       maxBodyLength: Infinity,
//       url: `${baseUrl}/global/app/v1/blogs/getBlogsByCategoryPaginated/${category}`,
//       headers: {
//         Authorization: "Basic aGFyc2g6MTIz",
//       },
//     };
//     dispatch(showLoader());
//     axiosInstance
//       .get(`/global/app/v1/blogs/getBlogsByCategoryPaginated/${category}`)
//       .then((response) => {
//         setAllCategoryBlog(response.data.blogs);
//         dispatch(hideLoader());
//         setTotalPage(response.data.totalPages);
//         // console.log(response.data.blogs);
//       })
//       .catch((error) => {
//         console.log(error);
//         dispatch(hideLoader());
//       });
//   }, [category]);

//   return (
//     <>

//       <BlogsTitleAndNavigation />
//       <div className="h-[500px] w-full relative">
//         <img
//           src={link}
//           className="z-0 object-cover h-full w-full brightness-[40%]"
//           alt=""
//         />
//         <p className="text-[48px] text-white absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 ">
//           Category - {category}
//         </p>
//       </div>
//       <div className="bg-[#EDEDF3]">
//         <Breadcrumb />
//       </div>
//       <div className="mt-12 mb-12 w-[1200px] m-auto flex flex-col gap-14 ">
//         <div>
//           <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
//             {category}
//           </h1>
//         </div>
//         <div className=" flex flex-wrap gap-8">
//           {allCategoryBlog.map((item, i) => (
//             <React.Fragment key={i}>
//               <RecentBlogCard item={item} />
//             </React.Fragment>
//           ))}
//         </div>
//         {/* Pagination */}
//         <div className="flex items-center justify-center">
//           <Stack>
//             <Pagination
//               count={totalPage}
//               page={page}
//               onChange={handleChange}
//               sx={{
//                 "& .Mui-selected": {
//                   backgroundColor: "white",
//                   borderRadius: "4px",
//                   color: "black", // To make sure the text is visible on a white background
//                 },
//                 "& .MuiPaginationItem-root": {
//                   backgroundColor: "white",
//                 },
//               }}
//             />
//           </Stack>
//         </div>
//       </div>
//       <ExploreBySeasons />
//     </>
//   );
// };

// export default CategoryPage;
