import MainPage from "@/app/[slugCity]/uber-black-partner/MainPage";
import { capitalizeWords } from "@/utils/commonFunction";

export function generateMetadata({ params }) {
  let { slugCity } = params;
  return {
    title: `Premium Uber Black Service Provider in  ${capitalizeWords(
      slugCity
    )} - WTi FleetPro`,
    description: `WTi FleetPro is a trusted Uber Black service provider in ${capitalizeWords(
      slugCity
    )}, offering luxury rides, professional chauffeurs, and premium travel experiences.`,
    keywords: `
      uber black service partner in ${slugCity}, uber black service provider in ${slugCity}, uber black premium partner in ${slugCity}, uber black cars provider in ${slugCity}
    `,
    robots: "index, follow",
    language: "English",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/${slugCity}/uber-black-partner`,
    },
    openGraph: {
      locale: "en_US",
      type: "website",
      title: `Premium Uber Black Service Provider & Partner in ${capitalizeWords(
      slugCity
    )}`,
      description: `WTi FleetPro is a trusted Uber Black service provider in ${capitalizeWords(
      slugCity
    )}`,
      url: `https://www.wticabs.com/${slugCity}/uber-black-partner`,
      siteName: "Wise Travel India Limited",
    },
  };
}
const Page = ({ params }) => {
  return (
    <>
      <MainPage params={params} />
    </>
  );
};
export default Page;
