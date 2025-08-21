import React from 'react'
import success_stories from "@/assets/image/corporate-car-rental/success_stories.svg"
import Link from 'next/link';

const SuccessStories = () => {

  return (
    <div className="bg-white px-6 flex flex-col items-center justify-center mt-6 pb-16">
      <img src={success_stories.src} alt="success_stories"/>
      <Link href={"/car-rental-technology"}><button className='rounded-[12px] bg-gradient-to-tr from-[#7C93E9] to-[#3D5FDD] text-white border-none w-fit font-semibold px-4 py-3 hover:scale-[1.08]'>Learn More</button></Link>
    </div>
  );
}

export default SuccessStories