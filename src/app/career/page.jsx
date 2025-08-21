import React from "react";
import CareerBanner from "@/components/CareerComponents/Others/CareerBanner";
import GreatePlaceToWork from "@/components/CareerComponents/Others/GreatePlaceToWork";
import JoinOurTeam from "@/components/CareerComponents/JoinUs/JoinOurTeam";
import RealStories from "@/components/CareerComponents/Others/RealStories";
import WhatGoesAtWti from "@/components/CareerComponents/Others/WhatGoesAtWti";
const page = () => {
  return (
    <div>
      
      <CareerBanner />
      <GreatePlaceToWork />
      <JoinOurTeam />
      <RealStories />
      <WhatGoesAtWti />
    </div>
  );
};

export default page;
