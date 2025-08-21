import CharDhamBenefits from '@/components/charDhamComponents/CharDhamBenefits'
import CharDhamNotice from '@/components/charDhamComponents/CharDhamNotice'
import CharDhamPrices from '@/components/charDhamComponents/CharDhamPrices'
import CharDhamYatraDetails from '@/components/charDhamComponents/CharDhamYatraDetails'
import CustomizedRoute from '@/components/charDhamComponents/CustomizedRoute'
import CharDhamYatraImg from "@/assets/charDhamImages/CharDhamYatraImg.svg";
import CharDhamYatraBanner from "@/assets/charDhamImages/CharDhamYatraBanner.svg";
import Container from '@/components/Container/Container'
import React from 'react'

const Page = () => {
  return (
    <div>
      <img src={CharDhamYatraBanner.src}></img>

      <div className='bg-[#fff]'>
      <CharDhamPrices />
      </div>
      <CharDhamBenefits />
      <div className='py-[60px]'>
        <Container>
        <img src={CharDhamYatraImg.src} />
        </Container>
      </div>
      <CustomizedRoute />
      <CharDhamNotice />
      <div className='bg-[#fff]'>
      <CharDhamYatraDetails />
      </div>
    </div>
  )
}

export default Page
