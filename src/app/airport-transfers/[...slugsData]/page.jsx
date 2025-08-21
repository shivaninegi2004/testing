"use client"
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { useParams } from "next/navigation";
import axiosInstance from '@/lib/axiosInstance';
import { hideLoader, showLoader } from '@/lib/features/slices/loaderSlice';

function Page() {
  const dispatch = useDispatch();
  const { slugsData } = useParams();
  // const router = useRouter();

  

useEffect(() => {
  dispatch(showLoader());
  const slug = slugsData;
  axiosInstance
    .get(
      `/global/app/v1/adds/redirectAddsUrls?url=https://www.wticabs.com/airport-transfers/${slug}`
    )

    .then((response) => {
      const result = response.data
      
      dispatch(hideLoader());
      window.location.href = result.url
    })
    .catch((err) => {
      console.log(err.response);
      dispatch(hideLoader());
      window.location.href = "/"
    });
}, []);


  return (
    <div>Redirect</div>
  )
}

export default Page