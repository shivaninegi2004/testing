import React from "react";

let packages = [
  {
    _id: "6715e120d48123d6165015c3",
    countryName: "India",
    hours: 4,
    kilometers: 40,
    isActive: true,
    createdAt: "2024-10-21T05:05:36.421Z",
    updatedAt: "2024-11-22T07:02:47.539Z",
    __v: 0,
  },
  {
    _id: "6715e127d48123d6165015c5",
    countryName: "India",
    hours: 5,
    kilometers: 50,
    isActive: true,
    createdAt: "2024-10-21T05:05:43.265Z",
    updatedAt: "2024-11-22T07:03:14.139Z",
    __v: 0,
  },
  {
    _id: "6715e131d48123d6165015c7",
    countryName: "India",
    hours: 6,
    kilometers: 60,
    isActive: true,
    createdAt: "2024-10-21T05:05:53.771Z",
    updatedAt: "2024-10-21T05:05:53.771Z",
    __v: 0,
  },
  {
    _id: "6715e141d48123d6165015c9",
    countryName: "India",
    hours: 7,
    kilometers: 70,
    isActive: true,
    createdAt: "2024-10-21T05:06:09.708Z",
    updatedAt: "2024-10-21T05:06:09.708Z",
    __v: 0,
  },
  {
    _id: "6715e149d48123d6165015cb",
    countryName: "India",
    hours: 8,
    kilometers: 80,
    isActive: true,
    createdAt: "2024-10-21T05:06:17.031Z",
    updatedAt: "2024-10-21T05:06:17.031Z",
    __v: 0,
  },
  {
    _id: "6715e151d48123d6165015cd",
    countryName: "India",
    hours: 9,
    kilometers: 90,
    isActive: true,
    createdAt: "2024-10-21T05:06:25.637Z",
    updatedAt: "2024-10-21T05:06:25.637Z",
    __v: 0,
  },
  {
    _id: "6715e160d48123d6165015d1",
    countryName: "India",
    hours: 10,
    kilometers: 100,
    isActive: true,
    createdAt: "2024-10-21T05:06:40.777Z",
    updatedAt: "2024-10-21T06:01:24.282Z",
    __v: 0,
  },
  {
    _id: "67405ea535bf0009d78fdf67",
    countryName: "India",
    hours: 11,
    kilometers: 110,
    isActive: true,
    createdAt: "2024-11-22T10:36:21.503Z",
    updatedAt: "2024-11-22T10:36:21.503Z",
    __v: 0,
  },
  {
    _id: "67405eb735bf0009d78fdf6b",
    countryName: "India",
    hours: 12,
    kilometers: 120,
    isActive: true,
    createdAt: "2024-11-22T10:36:39.567Z",
    updatedAt: "2024-11-22T10:36:39.567Z",
    __v: 0,
  },
];

const HourlyRentalPackageList = ({ list, onClick = () => {} }) => {
  return (
    <div className="absolute top-[106%] left-0 h-full w-full rounded-md z-50">
      <div className="flex flex-col h-max bg-white">
        {Array.isArray(list) &&
          list.map((item, index) => <PackageItem item={item} key={index} onClick={onClick}/>)}
      </div>
    </div>
  );
};

export default HourlyRentalPackageList;

const PackageItem = ({ item, onClick = () => {} }) => {
  return (
    <div
      className={`py-2 px-3 hover:bg-[#dfdede] bg-white border-b rounded`}
      onClick={(e) => {
        e.stopPropagation()
        onClick(item);
      }}
    >
      <span className="text-[#121212] text-base">{`${item?.hours} hrs ${item?.kilometers} kms`}</span>
    </div>
  );
};
