import MainPage from "@/app/airport-counters/MainPage";

export const metadata = {
  title: "Airport Cabs/Taxi Counters in India - WTicabs",
  description:
    "Book reliable airport cabs at our taxi counters across India. Enjoy hassle-free rides, affordable rates, and 24/7 availability for a seamless travel experience. Book now!",
  keywords: `
      airport taxi counter,
      airport cabs counter,
      airport taxi counter in india,
      airport cabs counter in india,
  `,
  robots: "index, follow",
  language: "English",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-counters",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Airport Cabs/Taxis Counters in India - WTicabs",
    description:
      "Our exclusive airport counter across Pan India for cab service.",
    url: "https://www.wticabs.com/airport-counters",
    siteName: "Wise Travel India Limited",
  },
};

const Page = () => {
  return (
    <>
      <MainPage />
    </>
  );
};
export default Page;
