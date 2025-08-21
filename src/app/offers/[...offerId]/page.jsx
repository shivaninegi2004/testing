import React from "react";
import SingleOffer from "./SingleOffer";
import axiosInstance from "@/lib/axiosInstance";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import { capitalizeWords, formatDate } from "@/utils/commonFunction";
export function generateMetadata({ params, searchParams }) {
  const [category, location] = params.offerId;
  const [pickup, drop] = location.split("-");
  const queryParams = new URLSearchParams(searchParams).toString();

  return {
    title: `Offer for Cabs from ${
      pickup.charAt(0).toUpperCase() + pickup.slice(1)
    } to ${drop.charAt(0).toUpperCase() + drop.slice(1)} - WTicabs`,
    description: `Get a best deal and offer on ${
      pickup.charAt(0).toUpperCase() + pickup.slice(1)
    } to ${
      drop.charAt(0).toUpperCase() + drop.slice(1)
    } cabs with WTICabs. Enjoy a comfortable ride and on-time service for a hassle-free journey. Book now!`,
    keywords: `${pickup.charAt(0).toUpperCase() + pickup.slice(1)} to ${
      pickup.charAt(0).toUpperCase() + pickup.slice(1)
    } to ${drop.charAt(0).toUpperCase() + drop.slice(1)} Cabs Offer, ${
      pickup.charAt(0).toUpperCase() + pickup.slice(1)
    } to ${
      drop.charAt(0).toUpperCase() + drop.slice(1)
    } Taxi Offer, Outstation Round Trip Offer, Outstation Offers`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/offers/${category}/${pickup}-${drop}-cabs?${queryParams}`,
    },
    openGraph: {
      title: ` ${pickup.charAt(0).toUpperCase() + pickup.slice(1)} to ${
        drop.charAt(0).toUpperCase() + drop.slice(1)
      } Cabs Offer & Deals - WTicabs`,
      description: `Get exclusive offer on ${
        pickup.charAt(0).toUpperCase() + pickup.slice(1)
      } to ${drop.charAt(0).toUpperCase() + drop.slice(1)} cabs with WTICabs.`,
      keywords: `${pickup} to ${drop} Cabs Offer, ${pickup} to ${drop} Taxi Offer, Outstation Round Trip Offer, Outstation Offers`,
      robots: "index, follow",
      language: "English",
      revisitAfter: "7 days",
      author: "wticabs.com",
      alternates: {
        canonical: `https://www.wticabs.com/offers/${category}/${pickup}-${drop}-cabs?${queryParams}`,
      },
    },
  };
}

const page = async ({ params, searchParams }) => {
  const [category, location] = params.offerId;
  const { data } = await (
    await axiosInstance.get(
      `/global/app/v1/offers/getOneOffer/${searchParams.id}`
    )
  ).data;
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: `${data.title} ${
      data.basicTripType.charAt(0) + data.basicTripType.slice(1).toLowerCase()
    } ${capitalizeWords(
      data.tripType?.toLowerCase().replace(/_/g, " ")
    )} Offer`,
    category: data.tripType,
    description: data.description,
    validFrom: data.validityFrom?.split("T")[0],
    validThrough: data?.validityTo?.split("T")[0],
    url: `https://www.wticabs.com/offers/${category}/${location}?id=${searchParams.id}`,
    availabilityStarts: data.validityFrom?.split("T")[0],
    availabilityEnds: data?.validityTo?.split("T")[0],
    eligibleRegion: {
      "@type": "Place",
      name: data.title,
    },
    itemOffered: {
      "@type": "Service",
      name: "Outstation Cab Service",
      serviceType: "Outstation Cab Booking",
      provider: {
        "@type": "Organization",
        name: "WTicabs",
        url: "https://www.wticabs.com",
        logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "011-45434500, 9250057902",
          contactType: "customer service",
        },
      },
    },
  };

  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <SingleOffer offer={data} />
    </>
  );
};
export default page;

// "use client";
// import React, { useState, useEffect } from "react";
// import Container from "@/components/Container/Container";
// import SingleOfferBanner from "@/assets/image/SingleOfferBanner.svg";
// import { useParams, usePathname, useSearchParams } from "next/navigation";
// import axios from "axios";
// import { baseUrl } from "@/baseUrl";
// import { formatDate } from "@/utils/commonFunction";
// import { useDispatch } from "react-redux";
// import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
// import OfferSlider from "@/components/OfferSlider/OfferSlider";
// import axiosInstance from "@/lib/axiosInstance";
// import Skeleton from "@mui/material/Skeleton";

// const TCData = [
//   "Any grievances or claims related to cab travel must be reported to WTi within 48 hours of the travel time.",
//   "The booking is for cab type SEDAN specific models (Dzire, Etios, or similar) are not guaranteed. SUV bookings include Xylo, Ertiga, or similar models.",
//   "Air conditioning will be turned off in hilly areas for safety.",
//   "Luggage allowance: 1 bag in Hatchback, 2 in Sedan, 3 in SUV. For traveling with pets, an additional cleaning service add-on is required.",
//   "Pickup times may vary by up to 30 minutes due to traffic or unforeseen delays.",
//   "Driver details will be shared up to 1 hour prior to departure.",
//   "WTi is not responsible for missed flights, trains, or buses due to delays caused by traffic or other factors.",
//   "Obtain receipts from the driver for any extra charges; WTi is not responsible for providing invoices for these payments.",
//   "Partial trip payments must be settled in full at the time of pickup.",
//   "Toll tax, state tax, and similar charges are extra for round trips or local rentals, unless otherwise specified.",
//   "The driver will wait a maximum of 45 minutes from the scheduled pickup time. Post this, the trip may be canceled without a refund. Waiting charges apply at ₹100/30 minutes if agreed upon with the driver.",
//   "Point-to-point bookings include only one stop for a meal in one-way or airport transfer bookings.",
//   "CNG refill stops may add an average delay of 30+ minutes due to limited stations and long queues.",
// ];

// const SingleOffer = ({ params }) => {
//   const [offer, setOffer] = useState({});
//   const searchParams = useSearchParams();
//   let offerId = searchParams.get("id");
//   // console.log(offerId)

//   const dispatch = useDispatch();
//   // const { offerId } = useParams();
//   // const offerId = useParams();

//   useEffect(() => {
//     dispatch(showLoader());

//     axiosInstance
//       .get(`/global/app/v1/offers/getOneOffer/${offerId}`)
//       .then((response) => {
//         setOffer(response.data?.data);
//         dispatch(hideLoader());
//         console.log(response.data);
//       })
//       .catch((error) => {
//         dispatch(hideLoader());
//         console.log(error);
//       });
//   }, [offerId]);
//   const [allOffer, setAllOffer] = useState([]);

//   useEffect(() => {
//     axiosInstance
//       .get(`/global/app/v1/offers/getAllOffers`)
//       .then((response) => {
//         setAllOffer(response.data?.data);
//         // console.log(response.data?.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);
//   return (
//     <div className="py-16 mx-auto bg-[#EDEDF3]">
//       <div className="w-full relative overflow-hidden ">
//         {offer.thumbnailImage ? (
//           <img
//             src={baseUrl.baseUrl + offer.thumbnailImage}
//             alt=""
//             className="w-full relative object-cover top-0"
//           />
//         ) : (
//           <Skeleton
//             variant="rectangular"
//             animation="wave"
//             width={1280}
//             height={300}
//           />
//         )}
//       </div>
//       <Container>
//         <div className="font-lato ">
//           <div className="">
//             <div className="overflow-x-auto">
//               <h2 className="text-2xl font-semibold mt-10 mb-5 text-[#000088]">
//                 Offer Details
//               </h2>
//               <table className="min-w-full divide-y divide-gray-200  rounded-xl overflow-hidden">
//                 <thead className="bg-[#7878FF] rounded-xl">
//                   <tr className="text-center">
//                     <th
//                       scope="col"
//                       className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl font-medium text-white tracking-wider"
//                     >
//                       Category
//                     </th>
//                     <th
//                       scope="col"
//                       className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl  font-medium text-white tracking-wider"
//                     >
//                       Coupon Code
//                     </th>
//                     <th
//                       scope="col"
//                       className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl  font-medium text-white tracking-wider"
//                     >
//                       Offer Details
//                     </th>
//                     <th
//                       scope="col"
//                       className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl font-medium text-white tracking-wider"
//                     >
//                       Offer Validity
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   <tr className="text-[#545454] text-center h-[60px] text-base font-semibold whitespace-nowrap">
//                     <td className="border-r-[1px] border-#d6d6d6">
//                       {offer?.tripType}
//                     </td>
//                     <td className="border-r-[1px] border-#d6d6d6">
//                       {offer?.offerCode}
//                     </td>
//                     <td className="border-r-[1px] border-#d6d6d6 py-1">
//                       {offer?.description}
//                     </td>
//                     <td>
//                       {formatDate(offer?.validityFrom)} -{" "}
//                       {formatDate(offer?.validityTo)}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//             {/*  */}
//             <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
//               <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
//                 What do you get?
//               </h2>
//               <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
//                 <li className="py-1 pb-3">
//                   Access to the offer within the specified validity period.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Bookings must be made between the offer’s start and end dates.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Offer usage is only valid within the specified period of
//                   redemption.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Ensure you complete your booking within the stated timeline to
//                   avail of the benefits.
//                 </li>
//               </ul>
//             </div>

//             <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
//               <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
//                 How do you get?
//               </h2>
//               <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
//                 <li className="py-1 pb-3">
//                   Click &quot;Book Now&quot;, and the offer will be
//                   automatically applied at checkout.
//                 </li>
//                 <li className="py-1 pb-3">
//                   You can manually remove the offer if you choose.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Remember: Offers and coupon codes cannot be combined—only one
//                   can be used per booking.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Proceed to payment after ensuring the correct offer is
//                   applied.
//                 </li>
//               </ul>
//             </div>

//             <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
//               <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
//                 Terms & Conditions
//               </h2>
//               <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
//                 {TCData.map((item, i) => (
//                   <li className="py-1 pb-3">{item}</li>
//                 ))}
//                 {/* <li className="py-1 pb-3">
//                   Any grievances or claims related to cab travel must be
//                   reported to WTi within 48 hours of the travel time.
//                 </li>
//                 <li className="py-1 pb-3">
//                   The booking is for cab type SEDAN; specific models (Dzire,
//                   Etios, or similar) are not guaranteed. SUV bookings include
//                   Xylo, Ertiga, or similar models.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Air conditioning will be turned off in hilly areas for safety.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Luggage allowance: 1 bag in Hatchback, 2 in Sedan, 3 in SUV.
//                   For traveling with pets, an additional cleaning service add-on
//                   is required.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Pickup times may vary by up to 30 minutes due to traffic or
//                   unforeseen delays.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Driver details will be shared up to 1 hour prior to departure.
//                 </li>
//                 <li className="py-1 pb-3">
//                   WTi is not responsible for missed flights, trains, or buses
//                   due to delays caused by traffic or other factors.
//                 </li> */}
//                 {/* <li className="py-1 pb-3">
//                   Extra kilometers beyond the trip limit are charged at ₹XXX/km,
//                   payable directly to the driver.
//                 </li> */}
//                 {/* <li className="py-1 pb-3">
//                   Obtain receipts from the driver for any extra charges; WTi is
//                   not responsible for providing invoices for these payments.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Partial trip payments must be settled in full at the time of
//                   pickup.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Toll tax, state tax, and similar charges are extra for round
//                   trips or local rentals, unless otherwise specified.
//                 </li>
//                 <li className="py-1 pb-3">
//                   The driver will wait a maximum of 45 minutes from the
//                   scheduled pickup time. Post this, the trip may be canceled
//                   without a refund. Waiting charges apply at ₹100/30 minutes if
//                   agreed upon with the driver.
//                 </li>
//                 <li className="py-1 pb-3">
//                   Point-to-point bookings include only one stop for a meal in
//                   one-way or airport transfer bookings.
//                 </li>
//                 <li className="py-1 pb-3">
//                   CNG refill stops may add an average delay of 30+ minutes due
//                   to limited stations and long queues.
//                 </li> */}
//               </ul>
//             </div>
//             <div className="pt-[60px]">
//               <OfferSlider allOffer={allOffer} />
//             </div>
//             {/* <div className="py-[60px]">
//               <h2 className="text-[#000088] text-2xl font-semibold">
//                 Also Check More Offers:
//               </h2>
//             </div> */}
//           </div>
//         </div>
//       </Container>
//     </div>
//   );
//   // return <div className="py-16 mx-auto bg-[#EDEDF3]">jhkjvne</div>;
// };

// export default SingleOffer;
