import CityPage from "@/app/[slugCity]/car-rental/CityPage";
import axiosInstance from "@/lib/axiosInstance";
import { capitalizeWords } from "@/utils/commonFunction";

export async function generateMetadata({ params }) {
  let { slugCity } = params;
  const slug = `hourly-rental-in-${slugCity}`;
  slugCity = capitalizeWords(slugCity);

  const { canonicalurl, metakeyword, metatitle, metadesc } = await (
    await (
      await axiosInstance.get(
        `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${slug}`
      )
    ).data
  ).result;
  return {
    title: `${metatitle}`,
    description: `${metadesc}`,
    keywords: `${metakeyword}`,
    robots: `index, follow`,
    language: `English`,
    revisitAfter: `7 days`,
    author: `wticabs.com`,
    alternates: {
      canonical: `${canonicalurl}`,
    },
    openGraph: {
      title: `${metatitle}`,
      description: `${metadesc}`,
      keywords: `${metakeyword}`,
      robots: `index, follow`,
      language: `English`,
      revisitAfter: `7 days`,
      author: `wticabs.com`,
      alternates: {
        canonical: `${canonicalurl}`,
      },
    },
  };
}
const Page = () => {
  return (
    <>
      <CityPage />
    </>
  );
};
export default Page;
// "use client";
// import axiosInstance from "@/lib/axiosInstance";
// import React, { useState, useEffect } from "react";
// import Container from "@/components/Container/Container";
// import B2cAirportCabs from "@/components/Airport/B2cAirportCabs";
// import AirportTaxiServices from "@/components/B2cComponents/AirportTaxiServices";
// import WhyBookAirportCabs from "@/components/B2cComponents/WhyBookAirportCabs";
// import B2cServiceAirport from "@/components/B2cComponents/B2cServiceAirport";
// import WelcomeSection from "@/components/B2cComponents/WelcomeSection";
// import PlacesToVisit from "@/components/B2cComponents/PlacesToVisit";
// import { useParams } from "next/navigation";
// import FAQSectionOnTripType from "@/section/FAQSection/FAQSectionOnTripType";
// import CabServicesHourlyRental from "@/components/B2cComponents/CabServicesHourlyRental";
// import { useDispatch } from "react-redux";
// import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

// const Page = () => {
//   const [banner, setBanner] = useState({});
//   const [contentOne, setcontentOne] = useState({});
//   const [contentTwo, setcontentTwo] = useState({});
//   const [contentThree, setcontentThree] = useState({});
//   const { slugCity } = useParams();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(showLoader());
//     const slug = `hourly-rental-in-${slugCity}`;

//     axiosInstance
//       .get(
//         `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${slug}`
//       )

//       .then((response) => {
//         // console.log("-----------------", response.data.result);
//         dispatch(hideLoader());
//         setBanner(response.data?.result.banner);
//         setcontentOne(response.data?.result.contentOne);
//         setcontentTwo(response.data?.result.contentTwo);
//         setcontentThree(response.data?.result.contentThree);
//       })
//       .catch((err) => {
//         console.log(err.response);
//         dispatch(hideLoader());
//       });
//   }, [slugCity]);

//   return (
//     <div className="mx-auto bg-[#EDEDF3]">
//       <B2cAirportCabs banner={banner} />
//       <AirportTaxiServices contentOne={contentOne} />
//       <WhyBookAirportCabs city={slugCity} tripType={"LOCAL_RENTAL"} />
//       <Container>
//         <B2cServiceAirport />
//       </Container>
//       <WelcomeSection contentTwo={contentTwo} />
//       <PlacesToVisit contentThree={contentThree} />
//       <div className="bg-[#f7f7fb]">
//         <FAQSectionOnTripType tripCode={3} />
//       </div>
//       <CabServicesHourlyRental city={slugCity} />
//     </div>
//   );
// };

// export default Page;
