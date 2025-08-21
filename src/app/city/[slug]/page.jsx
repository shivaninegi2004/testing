import React from "react";
import Container from "@/components/Container/Container";
import CityBanner from "@/components/CityComponents/CityBanner";
import { BreadcrumbPage } from "@/components/Breadcrumb/Breadcrumb";
import CityOffer from "@/components/CityComponents/CityOffer";
import RideMoreSaveMore from "@/assets/image/RideMoreSaveMore.svg";
import CityThingsToDo from "@/components/CityComponents/CityThingsToDo";
import CityDeals from "@/components/CityComponents/CityDeals";
import CityPopularRoute from "@/components/CityComponents/CityPopularRoute";

export const metadata = {
  title: "city page",
};

const page = ({ params }) => {
  let slug = params.slug;
  slug = decodeURIComponent(slug);
  return (
    <div>
      <CityBanner slug={slug} />
      <div className="bg-[#fff]">
        <BreadcrumbPage />
      </div>
      <CityOffer slug={slug} />
      <Container>
        <img src={RideMoreSaveMore.src} />
      </Container>
      <CityThingsToDo slug={slug} />
      <CityDeals slug={slug} />
      <CityPopularRoute slug={slug} />
    </div>
  );
};

export default page;
