import AuthorPage from "@/app/blogs/author/[author]/AuthorPage";
import { capitalizeWords } from "@/utils/commonFunction";
export function generateMetadata({ params }) {
  let { author } = params;
  author = decodeURIComponent(author);

  return {
    title: `Blogs - Author - ${capitalizeWords(author.replace("-", " "))}`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/blogs/author/${author}`,
    },
  };
}

const page = () => {
  return (
    // <>
    //   <BlogsTitleAndNavigation />
    //   <div className="h-[500px] w-full relative">
    //     <img
    //       src={link}
    //       className="z-0 object-cover h-full w-full brightness-[40%]"
    //       alt=""
    //     />
    //     <p className="text-[48px] text-white absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 ">
    //       Author - {author}
    //     </p>
    //   </div>
    //   <div className="bg-[#EDEDF3]">
    //     <Breadcrumb />
    //   </div>
    //   <div className="mt-12 mb-12 w-[1200px] m-auto flex flex-col gap-14 ">
    //     <div>
    //       <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
    //         {author}
    //       </h1>
    //     </div>
    //     <div className=" flex flex-wrap gap-8">
    //       {allAuthorBlog.map((item, i) => (
    //         <React.Fragment key={i}>
    //           <RecentBlogCard item={item} />
    //         </React.Fragment>
    //       ))}
    //     </div>
    //     {/* Pagination */}
    //     <div className="flex items-center justify-center">
    //       <Stack>
    //         <Pagination
    //           count={totalPage}
    //           page={page}
    //           onChange={handleChange}
    //           sx={{
    //             "& .Mui-selected": {
    //               backgroundColor: "white",
    //               borderRadius: "4px",
    //               color: "black", // To make sure the text is visible on a white background
    //             },
    //             "& .MuiPaginationItem-root": {
    //               backgroundColor: "white",
    //             },
    //           }}
    //         />
    //       </Stack>
    //     </div>
    //   </div>
    //   <ExploreBySeasons />
    // </>
    <>
      <AuthorPage />
    </>
  );
};

export default page;
