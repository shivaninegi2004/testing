"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import SingleOfferBanner from "@/assets/image/SingleOfferBanner.svg";
import { useParams } from "next/navigation";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { formatDate } from "@/utils/commonFunction";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import OfferSlider from "@/components/OfferSlider/OfferSlider";
import axiosInstance from "@/service/axiosInstance";

const SingleOffer = () => {
  const [offer, setOffer] = useState({});
  const dispatch = useDispatch();
  const { offerId } = useParams();
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/offers/getOneOffer/${offerId}`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    dispatch(showLoader());

    axiosInstance
      .get(`/global/app/v1/offers/getOneOffer/${offerId}`)
      .then((response) => {
        setOffer(response.data?.data);
        dispatch(hideLoader());
        // console.log(response.data);
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  }, [offerId]);
  const [allOffer, setAllOffer] = useState([]);

  useEffect(() => {
  
    axiosInstance
      .get(`/global/app/v1/offers/getAllOffers`)
      .then((response) => {
        setAllOffer(response.data?.data);
        // console.log(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  // const [offer, setOffer] = useState({
  //   _id: "671f7c319a8487025b39919c",
  //   countryName: "India",
  //   imageUrl: "https://example.com/image.jpg",
  //   title: "4 days from Delhi to Ayodhya",
  //   description:
  //     "Enjoy a scenic 4-day journey from Delhi to Ayodhya with a discounted price.",
  //   descriptionPageId: "descPage123",
  //   source: "Delhi",
  //   destination: "Ayodhya",
  //   tripType: "ROUND_TRIP",
  //   vehicleType: "Sedan",
  //   totalDays: 4,
  //   package: "Premium Package",
  //   startDate: "2024-01-01T00:00:00.000Z",
  //   endDate: "2024-12-31T23:59:59.999Z",
  //   validityFrom: "2024-01-01T00:00:00.000Z",
  //   validityTo: "2025-12-31T23:59:59.999Z",
  //   discountAmount: 500,
  //   discountPercentage: 10,
  //   discountType: "FLAT",
  //   offerLevel: "ROUTE",
  //   offerCode: "DEL-AYO10OFF",
  //   active: true,
  //   createdAt: "2024-10-28T11:57:37.469Z",
  //   updatedAt: "2024-10-28T11:57:37.469Z",
  //   __v: 0,
  // });
  return (
    <div className="py-16 mx-auto bg-[#EDEDF3]">
      <div className="w-full relative overflow-hidden ">
        {offer.imageUrl ? (
          <img
            src={baseUrl.baseUrl + offer.imageUrl}
            alt=""
            className="w-full relative object-cover top-0"
          />
        ) : (
          <>
            <img
              src={SingleOfferBanner.src}
              alt=""
              className="w-full h-[320px] relative object-cover top-0"
            />
            <div className=" h-[320px] w-[50%] absolute z-10 top-0">
              <div
                className="offer_card h-[320px] w-full opacity-80 bg-gradient-to-r  from-[#130B50] to-[#2B19B6] flex flex-col items-start gap-4 justify-center pl-8"
                // style={{ borderRadius: "0 60px 0 0" }}
              >
                <p className="font-semibold text-white text-[48px]">
                  {offer?.source} to {offer?.destination}
                </p>
                <p className="bg-white text-[#000080] text-[24px] font-semibold px-3 py-1 w-fit rounded-tl-lg rounded-br-lg">
                  {offer?.totalDays} {offer?.package}
                </p>
                <p className="text-white">
                  <span className="text-[#C9C2FD] text-[16px] line-through">
                    $ 20000{" "}
                  </span>
                  <span className="text-[20px]">Just at</span>
                  <br />
                  <span className="text-[40px]">$ 9,999</span>
                </p>
              </div>
            </div>
          </>
        )}
      </div>
      <Container>
        <div className="font-lato ">
          <div className="">
            {/* <div className="rounded-lg pt-[36px]">
              <div className="flex items-center bg-[#fff] pl-[24px] rounded-xl shadow-md justify-between">
                <div className="flex py-5">
                  <img
                    src="https://www.cdnlogo.com/logos/h/74/hdfc-bank.svg"
                    alt="HDFC Bank"
                    className="h-12 w-[250px] border-r-2 pr-4"
                  />
                  <div className="ml-5">
                    <p className="text-#000-600 text-xl font-black mb-1">
                      Upto Rs. 200 Off*
                    </p>
                    <p className="text-500 text-[#858585] text-sm">
                      Exclusive offer* on ICICI Bank Credit Cards No-cost EMI
                      excluding Amazon Pay ICICI Credit Card
                    </p>
                  </div>
                </div>
                <button className="absolute right-[100px] w-[115px] h-[48px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-white px-4 py-2 rounded-lg mt-2">
                  Book Now
                </button>
              </div>
            </div> */}
            <div className="overflow-x-auto">
              <h2 className="text-2xl font-semibold mt-10 mb-5 text-[#000088]">
                Offer Details
              </h2>
              <table className="min-w-full divide-y divide-gray-200  rounded-xl overflow-hidden">
                <thead className="bg-[#7878FF] rounded-xl">
                  <tr className="text-center">
                    <th
                      scope="col"
                      className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl font-medium text-white tracking-wider"
                    >
                      Category
                    </th>
                    <th
                      scope="col"
                      className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl  font-medium text-white tracking-wider"
                    >
                      Coupon Code
                    </th>
                    <th
                      scope="col"
                      className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl  font-medium text-white tracking-wider"
                    >
                      Offer Details
                    </th>
                    <th
                      scope="col"
                      className="border-r-[1px] border-#d6d6d6 px-6 py-3 text-xl font-medium text-white tracking-wider"
                    >
                      Offer Validity
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="text-[#545454] text-center h-[60px] text-base font-semibold whitespace-nowrap">
                    <td className="border-r-[1px] border-#d6d6d6">
                      {offer?.tripType}
                    </td>
                    <td className="border-r-[1px] border-#d6d6d6">
                      {offer?.offerCode}
                    </td>
                    <td className="border-r-[1px] border-#d6d6d6 py-1">
                      {offer?.description}
                    </td>
                    <td>
                      {formatDate(offer?.validityFrom)} -{" "}
                      {formatDate(offer?.validityTo)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
                What do you get?
              </h2>
              <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
                <li className="py-1 pb-3">
                  Access to the offer within the specified validity period.
                </li>
                <li className="py-1 pb-3">
                  Bookings must be made between the offer’s start and end dates.
                </li>
                <li className="py-1 pb-3">
                  Offer usage is only valid within the specified period of
                  redemption.
                </li>
                <li className="py-1 pb-3">
                  Ensure you complete your booking within the stated timeline to
                  avail of the benefits.
                </li>
              </ul>
            </div>

            <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
                How do you get?
              </h2>
              <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
                <li className="py-1 pb-3">
                  Click &quot; Book Now,&quot; and the offer will be automatically
                  applied at checkout.
                </li>
                <li className="py-1 pb-3">
                  You can manually remove the offer if you choose.
                </li>
                <li className="py-1 pb-3">
                  Remember: Offers and coupon codes cannot be combined—only one
                  can be used per booking.
                </li>
                <li className="py-1 pb-3">
                  Proceed to payment after ensuring the correct offer is
                  applied.
                </li>
              </ul>
            </div>

            <div className="bg-white p-12 rounded-xl shadow-lg mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-[#000088]">
                Terms & Conditions
              </h2>
              <ul className="list-disc ml-6 font-semibold text-base text-[#484848]">
                <li className="py-1 pb-3">
                  Any grievances or claims related to cab travel must be
                  reported to WTi within 48 hours of the travel time.
                </li>
                <li className="py-1 pb-3">
                  The booking is for cab type SEDAN; specific models (Dzire,
                  Etios, or similar) are not guaranteed. SUV bookings include
                  Xylo, Ertiga, or similar models.
                </li>
                <li className="py-1 pb-3">
                  Air conditioning will be turned off in hilly areas for safety.
                </li>
                <li className="py-1 pb-3">
                  Luggage allowance: 1 bag in Hatchback, 2 in Sedan, 3 in SUV.
                  For traveling with pets, an additional cleaning service add-on
                  is required.
                </li>
                <li className="py-1 pb-3">
                  Pickup times may vary by up to 30 minutes due to traffic or
                  unforeseen delays.
                </li>
                <li className="py-1 pb-3">
                  Driver details will be shared up to 1 hour prior to departure.
                </li>
                <li className="py-1 pb-3">
                  WTi is not responsible for missed flights, trains, or buses
                  due to delays caused by traffic or other factors.
                </li>
                {/* <li className="py-1 pb-3">
                  Extra kilometers beyond the trip limit are charged at ₹XXX/km,
                  payable directly to the driver.
                </li> */}
                <li className="py-1 pb-3">
                  Obtain receipts from the driver for any extra charges; WTi is
                  not responsible for providing invoices for these payments.
                </li>
                <li className="py-1 pb-3">
                  Partial trip payments must be settled in full at the time of
                  pickup.
                </li>
                <li className="py-1 pb-3">
                  Toll tax, state tax, and similar charges are extra for round
                  trips or local rentals, unless otherwise specified.
                </li>
                <li className="py-1 pb-3">
                  The driver will wait a maximum of 45 minutes from the
                  scheduled pickup time. Post this, the trip may be canceled
                  without a refund. Waiting charges apply at ₹100/30 minutes if
                  agreed upon with the driver.
                </li>
                <li className="py-1 pb-3">
                  Point-to-point bookings include only one stop for a meal in
                  one-way or airport transfer bookings.
                </li>
                <li className="py-1 pb-3">
                  CNG refill stops may add an average delay of 30+ minutes due
                  to limited stations and long queues.
                </li>
              </ul>
            </div>
            <div className="pt-[60px]">
              <OfferSlider allOffer={allOffer} />
            </div>
            {/* <div className="py-[60px]">
              <h2 className="text-[#000088] text-2xl font-semibold">
                Also Check More Offers:
              </h2>
            </div> */}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SingleOffer;
