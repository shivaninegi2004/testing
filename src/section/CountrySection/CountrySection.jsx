import Container from "@/components/Container/Container";
import CountryComponent from "@/components/CountryComponent/CountryComponent";
import React from "react";

const CountrySection = () => {
  return (
    <div className="py-14">
      <Container>
        <div className="rounded-[8px]">
          <CountryComponent />
        </div>
      </Container>
    </div>
  );
};

export default CountrySection;
