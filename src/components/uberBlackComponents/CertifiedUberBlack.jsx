"use client";
import React from "react";
import UberBlackCar from "@/assets/UberBlackImages/UberBlackCarInner.svg";
const CertifiedUberBlack = () => {
  return (
    <div className="bg-white px-4 md:px-16 md:mt-[60px] mt-[32px]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        <div className="w-full relative rounded-2xl overflow-hidden">
          <img
            src={UberBlackCar.src}
            alt="Uber Black Fleet"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-[16px] md:text-[28px] font-bold text-black mb-4">
            Premium Uber Black Service Partner in India
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We are an officially authorized <b>Uber Black fleet partner</b>, proudly
            aligning with Uber’s highest standards for luxury, safety, and
            professional service. Every vehicle in our fleet is handpicked and
            undergoes comprehensive inspections to meet Uber Black’s premium
            criteria—from spotless, executive-grade interiors to top-tier
            performance on the road.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our commitment to quality ensures that each ride delivers a seamless
            blend of comfort, style, and reliability. What sets us apart is not
            just the fleet, but the people behind the wheel. Our chauffeurs are
            professionally trained to offer a refined, discreet, and courteous
            service experience—perfect for corporate executives, high-profile
            clients, and anyone who values elevated mobility. When you book an
            Uber Black through our authorized fleet, you’re guaranteed a service
            that’s Uber-vetted, privacy-focused, and consistently exceptional.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertifiedUberBlack;
