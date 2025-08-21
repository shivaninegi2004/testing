import React from "react";
import Link from "next/link";
import Amritsar_Airport_Counter from "@/assets/image/AirportCounterImages/Amritsar_Airport_Counter.svg";
import Banglore_Airport_Counter from "@/assets/image/AirportCounterImages/Banglore_Airport_Counter.svg";
import Chennai_Airport_Counter from "@/assets/image/AirportCounterImages/Chennai_Airport_Counter.svg";
import Gaya_Airport_Counter from "@/assets/image/AirportCounterImages/Gaya_Airport_Counter.svg";
import Guwahati_Airport_Counter from "@/assets/image/AirportCounterImages/Guwahati_Airport_Counter.svg";
import Gwalior_Airport_Counter from "@/assets/image/AirportCounterImages/Gwalior_Airport_Counter.svg";
import Jaipur_Airport_Counter from "@/assets/image/AirportCounterImages/Jaipur_Airport_Counter.svg";
import Jabalpur_Airport_Counter from "@/assets/image/AirportCounterImages/Jabalpur_Airport_Counter.svg";
import PortBlair_Airport_Counter from "@/assets/image/AirportCounterImages/PortBlair_Airport_Counter.svg";
import Rajahmudry_Airport_Counter from "@/assets/image/AirportCounterImages/Rajahmudry_Airport_Counter.svg";
import Vanaras_Airport_Counter from "@/assets/image/AirportCounterImages/Vanaras_Airport_Counter.svg";
import Madurai_Airport_Counter from "@/assets/image/AirportCounterImages/Madurai_Airport_Counter.svg";
import Bhopal_Airport_Counter from "@/assets/image/AirportCounterImages/Bhopal_Airport_Counter.svg";

const OurAirportCounters = () => {
  const data = [
    {
      title: "Amritsar Airport Counter",
      img: Amritsar_Airport_Counter.src,
      slug: "amritsar",
      contact: "91+9289675415",
      email: "amritsarapt@wti.co.in",
      counter: 2,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Bangalore Airport Counter",
      img: Banglore_Airport_Counter.src,
      slug: "bangalore",
      contact: "91+7292069084",
      email: "airportblr@wti.co.in",
      counter: 3,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Bhopal Airport Counter",
      img: Bhopal_Airport_Counter.src,
      slug: "bhopal",
      contact: "91+9711632640",
      email: "bhopalapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Chennai Airport Counter",
      img: Chennai_Airport_Counter.src,
      slug: "chennai",
      contact: "91+9266159355",
      email: "chennaiapt@wti.co.in",
      counter: 3,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Gaya Airport Counter",
      img: Gaya_Airport_Counter.src,
      slug: "gaya",
      contact: "91+7290094135",
      email: "gayaapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Guwahati Airport Counter",
      img: Guwahati_Airport_Counter.src,
      slug: "guwahati",
      contact: "91+9289282809",
      email: "guwahatiapt@wti.co.in",
      counter: 2,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Gwalior Airport Counter",
      img: Gwalior_Airport_Counter.src,
      slug: "gwalior",
      contact: "91+7290094134",
      email: "gwaliorapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Jabalpur Airport Counter",
      img: Jabalpur_Airport_Counter.src,
      slug: "jabalpur",
      contact: "91+9205557166",
      email: "jabalpurapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Jaipur Airport Counter",
      img: Jaipur_Airport_Counter.src,
      slug: "jaipur",
      contact: "91+9958866467",
      email: "jaipurapt@wti.co.in",
      counter: 2,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },

    {
      title: "Madurai Airport Counter",
      img: Madurai_Airport_Counter.src,
      slug: "madurai",
      contact: "91+9599812570",
      email: "maduraiapt@wti.co.in",
      counter: 2,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },

    {
      title: "Port Blair Airport Counter",
      img: PortBlair_Airport_Counter.src,
      slug: "port-blair",
      contact: "91+9289925535",
      email: "portblairapt@wti.co.in",
      counter: 2,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Rajahmundry Airport Counter ",
      img: Rajahmudry_Airport_Counter.src,
      slug: "rajahmundry",
      contact: "91+8929025560",
      email: "rajahmundryapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
    {
      title: "Varanasi Airport Counter",
      img: Vanaras_Airport_Counter.src,
      slug: "varanasi",
      contact: "91+9319294162",
      email: "varanasiapt@wti.co.in",
      counter: 1,
      AirportCordinates: "28°34′07″N 077°06′44″E",
    },
  ];
  return (
    <div className="md:py-[60px] py-[32px] md:px-0 px-[16px]">
      <h2 className="text-center text-[#000088] text-[32px] font-semibold pb-[32px]">
        Our Airport Counters
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="gap-4 flex bg-[#fff] rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={item?.img}
              alt={item.title}
              className="w-[40%] h-[100%] object-cover rounded-tl-[10px] rounded-tr-none rounded-bl-[10px]"
            />
            <div className="py-[10px]">
              <Link href={`/${item.slug}/airport-counter`}>
                <h3 className="text-[#000088] pb-[12px] text-[16px] font-normal underline underline-offset-2 cursor-pointer">
                  {item?.title}
                </h3>
              </Link>
              <div className="text-[12px]">
                <p className="pb-[4px] text-[12px] text-[#7f7f7f]">
                  <span className="text-[#333333]">No. of Airport:</span>{" "}
                  {item.counter}
                </p>
                <p className="pb-[4px] text-[12px]  text-[#7f7f7f]">
                  <span className="text-[#333333]">Email Id:</span> {item.email}
                </p>
                <p className="pb-[4px] text-[12px]  text-[#7f7f7f]">
                  <span className="text-[#333333]">Contact No.:</span>{" "}
                  {item.contact}
                </p>
                <p className="pb-[4px] text-[12px]  text-[#7f7f7f]">
                  <span className="text-[#333333]">Coordinate:</span>{" "}
                  {item.AirportCordinates}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurAirportCounters;
