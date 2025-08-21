import MainPage from "@/app/[slugCity]/airport-counter/MainPage";
import { capitalizeWords } from "@/utils/commonFunction";

export function generateMetadata({ params }) {
  let { slugCity } = params;
  return {
    title: `Cabs/Taxi Services at ${capitalizeWords(
      slugCity
    )} Airport - WTicabs`,
    description: `Book reliable and affordable cabs at our ${capitalizeWords(
      slugCity
    )} airport taxi counter. Enjoy hassle-free rides, affordable rates, and 24/7 availability for a seamless travel experience. Book now!`,
    keywords: `
      ${slugCity} airport taxi,
      ${slugCity} airport cabs,
      taxi at ${slugCity} airport,
      cabs at ${slugCity} airport,
      airport taxi counter in ${slugCity},
      airport cabs counter in ${slugCity},
      ${slugCity} airport pickup and drop,
    `,
    robots: "index, follow",
    language: "English",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/${slugCity}/airport-counter`,
    },
    openGraph: {
      locale: "en_US",
      type: "website",
      title: `Cabs/Taxis Services at ${slugCity} Airport - WTicabs`,
      description: `Check out our exclusive airport counter at ${slugCity} airport for pickup and drop service.`,
      url: `https://www.wticabs.com/${slugCity}/airport-counter`,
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
