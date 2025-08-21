import TravelMainPage from "./TravelMainPage";

export function generateMetadata({ params }) {
  let { travel } = params;
  travel = decodeURIComponent(travel);

  return {
    title: `Blogs - Explore by Travel`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/blogs/explore-by-travel`,
    },
  };
}
const page = () => {
  return (
    <>
      <TravelMainPage />
    </>
  );
};
export default page;
