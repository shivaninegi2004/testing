// "use client";
// import React, { useState, useEffect } from "react";
// import { baseUrl } from "@/baseUrl";
// import axiosInstance from "@/lib/axiosInstance";
// const axios = require("axios");
// import { useSelector } from "react-redux";
// import Link from "next/link";

// const LocationQuickLinks = () => {
//   const [locationQuickLinksArr, setLocationQuickLinksArr] = useState([]);
//   const tripCode = useSelector((store) => store.tripReducer.tripCode);
//   const [filteredLink, setFilteredLink] = useState([]);
//   useEffect(() => {
//     let config = {
//       method: "get",
//       maxBodyLength: Infinity,
//       url: `/global/app/v1/serviceAvailability/getServiceAvailabilityOnTripType/${tripCode}`,
//       headers: {
//         Authorization: "Basic aGFyc2g6MTIz",
//       },
//     };
//     axiosInstance
//       .get(
//         `/global/app/v1/serviceAvailability/getServiceAvailabilityOnTripType/${tripCode}`
//       )
//       .then((response) => {
//         // console.log(response.data.result);
//         setLocationQuickLinksArr(response.data.result);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, [tripCode]);
//   useEffect(() => {
//     if (locationQuickLinksArr.length > 0) {
//       const allLinks = locationQuickLinksArr
//         ?.map((item) => item?.links)
//         ?.flat();
//       // console.log(allLinks);
//       setFilteredLink(allLinks);
//     }
//   }, [locationQuickLinksArr]);
//   return (
//     <div className="w-full flex flex-wrap gap-10">
//       {filteredLink?.length > 0 && (
//         <>
//           {locationQuickLinksArr.map((el, i) => {
//             return (
//               <div key={i}>
//                 <h3 className="text-[#0F0A34] text-[18px] font-normal mb-4">
//                   {el.serviceName}
//                 </h3>
//                 <ul>
//                   {el.links.map((item, index) => {
//                     console.log('item', item)
//                     return (
//                       <li
//                         key={index}
//                         className="flex items-center cursor-pointer text-[14px] text-[#6B6B6B] font-normal mb-2"
//                       >
//                         {" "}
//                         <div className="w-[6px] h-[6px] rounded-[50%] bg-[#6B6B6B]"></div>{" "}
//                         <Link href={`airport/${item.slug}`} target="_blank">
//                         <span className="ms-3 text-[14px] text-[#6B6B6B]">
//                           {item.title}
//                         </span>
//                         </Link>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             );
//           })}
//         </>
//       )}
//     </div>
//   );
// };

// export default LocationQuickLinks;

"use client";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/service/axiosInstance";
import { useSelector } from "react-redux";
import Link from "next/link";

const LocationQuickLinks = () => {
  const [locationQuickLinksArr, setLocationQuickLinksArr] = useState([]);
  const tripCode = useSelector((store) => store.tripReducer.tripCode);
  const [filteredLink, setFilteredLink] = useState([]);
  const [tripCategory, setTripCategory] = useState("airport");

  useEffect(() => {
    if (tripCode == 3) {
      setTripCategory("car-rental");
    } else if (tripCode == 2) {
      setTripCategory("airport-cabs");
    } else {
      setTripCategory("outstation-cabs");
    }

    axiosInstance
      .get(
        `/global/app/v1/serviceAvailability/getServiceAvailabilityOnTripType/${tripCode}`
      )
      .then((response) => {
        // console.log(response.data.result);
        setLocationQuickLinksArr(response.data.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [tripCode]);

  useEffect(() => {
    if (locationQuickLinksArr.length > 0) {
      const allLinks = locationQuickLinksArr
        ?.map((item) => item?.links)
        ?.flat();
      setFilteredLink(allLinks);
    }
  }, [locationQuickLinksArr]);
  return (
    <div className="w-full flex flex-wrap gap-10">
      {filteredLink?.length > 0 && (
        <>
          <div className="w-full flex flex-wrap">
            {filteredLink?.map((item, index) => {
              return (
                <React.Fragment key={index}>
                  {item.isActive ? (
                    <div className="w-3/12 pe-1">
                      {item.slug ? (
                        <Link
                          href={`/${item.slug}/${tripCategory}`}
                          className="flex items-center  text-[14px] text-[#6B6B6B] font-normal mb-2"
                        >
                          <span className="w-[6px] h-[6px] rounded-[50%] bg-[#6B6B6B]"></span>{" "}
                          <span className="ms-3 text-[14px] text-[#333333]">
                            {String(item.title).replace("In", "in")}
                          </span>
                        </Link>
                      ) : (
                        <p className="flex items-center  text-[14px] text-[#6B6B6B] font-normal mb-2">
                          <span className="w-[6px] h-[6px] rounded-[50%] bg-[#6B6B6B]"></span>{" "}
                          <span className="ms-3 text-[14px] text-[#333333]">
                            {String(item.title).replace("In", "in")}
                          </span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <></>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default LocationQuickLinks;
