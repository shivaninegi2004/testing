import SingleSeason from "@/app/blogs/explore-by-season/[season]/SingleSeason";

import {capitalizeWords} from "@/utils/commonFunction"
export function generateMetadata({ params }) {
  let { season } = params;
  season = capitalizeWords(decodeURIComponent(season));

  return {
    title: `Blogs - Explore by Season - ${season}`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/blogs/explore-by-season/${season}`,
    },
  };
}

const ExploreSeason = ({ params }) => {
  let { season } = params;
  season = decodeURIComponent(season);
  return (
    <>
      <SingleSeason season={season} />
    </>
  );
};
export default ExploreSeason;
