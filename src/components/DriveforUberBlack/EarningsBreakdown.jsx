"use client";
import React from "react";

const EarningsBreakdown = () => {
  return (
    <section className="bg-gray-100 py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-24px md:text-[30px] font-bold text-gray-800 mb-6">
          Earn ₹50,000+ per month as a professional Uber Black driver
        </h2>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 grid gap-6 text-left text-gray-700">
          <h3 className="text-xl font-semibold text-gray-900">
            Earnings Breakdown:
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">•</span>
              <span>
                <strong>Average Fare:</strong> ₹400–₹600 per ride
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">•</span>
              <span>
                <strong>Daily Rides:</strong> 8–10
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">•</span>
              <span>
                <strong>Weekly Earnings:</strong> ₹12,000+
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">•</span>
              <span>
                <strong>Incentives:</strong> Surge pricing, bonuses, tips
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default EarningsBreakdown;
