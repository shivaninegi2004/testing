import React from 'react'
import ThingsToDoHeroSection from './ThingsToDoHeroSection'
import Container from '@/components/Container/Container'

const ThingsToDo = () => {
  return (
    <div className="w-full mx-auto pt-16 bg-[#F7F7FB]">
        <ThingsToDoHeroSection />
        <Container>
            <div className='w-full border border-[1px_solid_#7878FF] rounded-[12px]'>
                <h2 className='font-semibold text-[#F0F0FF] text-[24px]'>Table of Content</h2>
            </div>
        </Container>
    </div>
  )
}

export default ThingsToDo