import React from "react";
import Container from "@/components/Container/Container";
import ThingsToDoHeroImg from "@/assets/image/ThingsToDoHeroImg.svg"

const ThingsToDoHeroSection = () => {
const backgroundImage = `url(${ThingsToDoHeroImg.src})`;

  return (
    <div
      className={`w-[100%] h-[484px] relative flex items-center  py-[18px] bg-cover `}
      style={{backgroundImage}}
    >
      <Container>
        <div className="flex justify-center items-center h-full w-full my-20">
            <h1 className="text-center text-white text-[60px]  font-extrabold px-4 py-3 leading-10">
             Things to do in Dubai
            </h1>
        </div>
      </Container>
    </div>
  );
};

export default ThingsToDoHeroSection;
