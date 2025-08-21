import Image from "next/image";
import theEconomicTimes from "@/assets/UberBlackImages/theEconomicTimes.svg";
import autopro from "@/assets/UberBlackImages/autopro.svg";
import bwd from "@/assets/UberBlackImages/bwd.svg";
import ETauto from "@/assets/UberBlackImages/ETauto.svg";
import motown from "@/assets/UberBlackImages/motown.svg";
import Container from "../Container/Container";
import Link from "next/link";

const logos = [
  {
    src: theEconomicTimes.src,
    alt: "The Economic Times",
    link: "https://economictimes.indiatimes.com/industry/transportation/wti-cabs-becomes-the-largest-uber-black-fleet-operator-in-india/articleshow/122293903.cms?from=mdr",
  },
  {
    src: autopro.src,
    alt: "Autopro",
    link: "https://www.autocarpro.in/news/wti-cabs-becomes-largest-uber-black-fleet-partner-in-india-127384",
  },
  {
    src: bwd.src,
    alt: "BWD",
    link: "https://www.bwdisrupt.com/article/wti-cabs-becomes-largest-uber-black-fleet-partner-in-india-562490",
  },
  {
    src: ETauto.src,
    alt: "ET Auto",
    link: "https://auto.economictimes.indiatimes.com/news/aftermarket/carrum-mobility-expands-fleet-partnership-with-uber-black-in-delhi-ncr-and-mumbai/121881295",
  },
  {
    src: motown.src,
    alt: "Motown",
    link: "https://www.motownindia.com/Bureau/Features-and-Travel/740/WTi-Cabs-becomes-the-largest-Uber-Black-fleet-partner-in-India-Motown-India-Bureau",
  },
];

const TrustedBusinesses = () => {
  return (
    <div className="bg-[#eee] py-10 md:px-0 px-[16px]">
      <Container>
        <div className="bg-white shadow-md rounded-xl py-8 px-4 md:px-12 flex flex-col md:flex-row gap-10">
          {/* Heading */}
          <div className="text-center md:text-left md:w-[130px]">
            <h2 className="text-[20px] md:text-[22px] leading-[26px] font-semibold text-gray-800">
              Our <br /> Media <br /> Coverage
            </h2>
          </div>

          <div className="hidden md:block w-px h-20 bg-gray-300" />

          <div className="flex flex-wrap justify-center md:justify-start items-center gap-8 sm:gap-10 md:gap-16">
            {logos.map((logo, index) => {
              const image = (
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={90}
                  className="object-contain"
                />
              );

              return logo.link ? (
                <Link
                  key={index}
                  href={logo.link}
                  target="_blank"
                  rel="nofollow"
                >
                  {image}
                </Link>
              ) : (
                <div key={index}>{image}</div>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TrustedBusinesses;
