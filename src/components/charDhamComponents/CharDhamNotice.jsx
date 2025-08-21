// import React from 'react';
// import Container from '../Container/Container';
// import BackgroundImg from "@/assets/charDhamImages/BackgroundImg.svg";

// const CharDhamNotice = () => {
//   const bgBannerImage = {
//     backgroundImage: `url(${BackgroundImg.src})`,
//   };

//   const infoPoints = [
//     <>
//       All travelers must complete online registration at{' '}
//       <a
//         href=""
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-blue-300 underline hover:text-blue-400"
//       >
//         https://registrationandtouristcare.uk.gov.in/signin.php
//       </a>{' '}
//       and ensure they visit on their selected dates.
//     </>,
//     'Char Dham Yatra Registration or obtaining a Yatra ePass is mandatory for every traveler.',
//     <>Registrations resume on <strong>10th June</strong></>,
//     'Once registered, you will receive a Unique Registration Number (URN).',
//     'This URN is essential for your WTI Cab driver to arrange the Green Card and Trip Card for your journey.',
//     <>
//       To assist you better, please share your URN with our WTI Customer Support team at @{' '}
//       <strong>(0124-4628747 )</strong> We will coordinate with local RTO or SRTO offices to get your Green Card arranged in time.
//     </>
//   ];

//   return (
//     <div
//       className="relative text-white bg-cover bg-center py-[72px] px-[20px]"
//       style={bgBannerImage}
//     >
//       <h2 className="text-xl md:text-2xl font-semibold text-center mb-4">
//         Important Information for WTI Cabs Customers Planning the Char Dham Yatra:
//       </h2>
//       <Container>
//         <ul className="space-y-3 text-sm md:text-base leading-relaxed">
//           {infoPoints.map((point, index) => (
//             <li key={index}>{point}</li>
//           ))}
//         </ul>
//       </Container>
//     </div>
//   );
// };

// export default CharDhamNotice;
import React from 'react';
import Container from '../Container/Container';
import BackgroundImg from "@/assets/charDhamImages/BackgroundImg.svg";

const CharDhamNotice = () => {
  const bgBannerImage = {
    backgroundImage: `url(${BackgroundImg.src})`,
  };

  const infoPoints = [
    <>
      All travelers must complete online registration at{' '}
      <a
        href="https://registrationandtouristcare.uk.gov.in/signin.php"
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="text-blue-300 underline hover:text-blue-400"
      >
        https://registrationandtouristcare.uk.gov.in/signin.php
      </a>{' '}
      and ensure they visit on their selected dates.
    </>,
    'Char Dham Yatra Registration or obtaining a Yatra ePass is mandatory for every traveler.',
    <>Registrations resume on <strong>10th June</strong></>,
    'Once registered, you will receive a Unique Registration Number (URN).',
    'This URN is essential for your WTI Cab driver to arrange the Green Card and Trip Card for your journey.',
    <>
      To assist you better, please share your URN with our WTI Customer Support team at{' '}
      <strong>(91-9266135286)</strong>. We will coordinate with local RTO or SRTO offices to get your Green Card arranged in time.
    </>
  ];

  return (
    <div
      className="relative text-white bg-cover bg-center py-[72px] px-[20px]"
      style={bgBannerImage}
    >
      <h2 className="text-xl md:text-2xl font-semibold text-center mb-4">
        Important Information for WTI Cabs Customers Planning the Char Dham Yatra:
      </h2>
      <Container>
        <ul className="list-disc pl-6 space-y-3 text-sm md:text-base leading-relaxed">
          {infoPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </Container>
    </div>
  );
};

export default CharDhamNotice;
