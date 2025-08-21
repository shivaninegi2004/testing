import React from "react";
import MainPage from "./MainPage";
import axiosInstance from "@/lib/axiosInstance";

export async function generateMetadata({ params }) {
  let { slug } = params;

  try {
    const response = await axiosInstance.get(
      `/global/app/v1/thingsToDo/getThingsAndPlacesToDoContent/${slug}`
    );

    const { metatitle, metakeyword, tags, metadesc, canonicalurl } =
      response.data?.result[0];
    return {
      title: metatitle,
      description: metadesc,
      keywords: metakeyword,
      robots: "index, follow",
      language: "English",
      revisitAfter: "7 days",
      author: "wticabs.com",
      alternates: {
        canonical: canonicalurl,
      },
      openGraph: {
        title: metatitle,
        description: metadesc,
        robots: "index, follow",
        language: "English",
        revisitAfter: "7 days",
        author: "wticabs.com",
        alternates: {
          canonical: canonicalurl,
        },
      },
    };
  } catch (error) {
    console.error(error);
    return {
      title: "Blog not found",
      description: "The requested blog could not be found.",
    };
  }
}

const page = ({ params }) => {
  let { slug } = params;
  // console.log(slug);
  return (
    <div>
      <MainPage slug={slug} />
    </div>
  );
};
export default page;

// "use client";
// import React, { useState, useEffect } from "react";
// import ThingsToDoBanner from "@/section/ThingsToDo/ThingsToDoBanner";
// import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
// import TableOfContent from "@/section/ThingsToDo/TableOfContent";
// import ThingsToDo from "@/section/ThingsToDo/ThingsToDo";
// import axiosInstance from "@/lib/axiosInstance";

// import { useDispatch } from "react-redux";
// import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
// //  dispatch(showLoader());
// //   dispatch(hideLoader());

// export const metadata = {
//   title: "",
//   description:
//     "",
//   keywords:
//     "",
//   robots: "",
//   language: "",
//   revisitAfter: "",
//   author: "wticabs.com",
//   alternates: {
//     canonical: "",
//   },
//   openGraph: {
//     locale: "en_US",
//     type: "website",
//     title: "",
//     description: "",
//     url: "",
//     siteName: "Wise Travel India Limited",
//     images: [
//       {
//         url: "", // Add the actual image URL here if available
//         alt: "Airport Transfer Services | Airport Transportation",
//       },
//     ],
//   },
// };

// const Page = ({ params }) => {
//   const { slug } = params;
//   console.log(slug);
//   const [thingData, setThingData] = useState([]);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(showLoader());
//     axiosInstance
//       .get(`/global/app/v1/thingsToDo/getThingsAndPlacesToDoContent/${slug}`)
//       .then((response) => {
//         dispatch(hideLoader());
//         setThingData(response.data.result);
//       })
//       .catch((err) => {
//         console.log(err.response);
//         dispatch(hideLoader());
//       });
//   }, [slug]);

//   return (
//     <div className="mx-auto bg-[#fff]">
//       {thingData.length > 0 && (
//         <>
//           <ThingsToDoBanner data={thingData[0]} />
//           <div className="bg-[#EDEDF3]">
//           <BreadCrumbOther />
//           </div>
//           <TableOfContent data={thingData[0]} />
//           <ThingsToDo />
//         </>
//       )}
//     </div>
//   );
// };

// export default Page;
