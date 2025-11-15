'use client'
import React from 'react'
import Image from 'next/image'
import Link from "next/link";
import { Vortex } from './ui/vortex'
import { GlowingEffect } from './ui/glowing-effect'
import SocialLinks from './SocialLinks';
const HeroSection = () => {
  return (
  <div className="h-screen w-full mx-auto rounded-md overflow-hidden">
      <Vortex
        backgroundColor="black"
        rangeY={800}
        particleCount={500}
        baseHue={120}
        className="flex items-center flex-col justify-center px-2 md:px-10  py-4 w-full h-full"
      >
       
      <div className="relative  w-22 h-22 sm:w-40 sm:h-40  rounded-full " >
     <GlowingEffect
         blur={0}
          borderWidth={3}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
  <Image
      src="/Photo.png"
      width={250}
      height={250}
      alt="Syed Mohammad Abbas Rizvi Image"
       className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-400"

    />
     </div>
        <h2 className="text-white text-2xl md:text-6xl font-bold text-center">
<span className="font-size:100px">&#128075;</span> I’m Syed Mohammad Abbas Rizvi.
        </h2>
        <p className="text-white text-sm md:text-2xl max-w-xl mt-6 text-center">

DSA enthusiast and Full stack developer — I turn ideas into fast, functional web apps
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
        
        <Link href="/resume" className="px-3 py-2 sm:px-5 sm:py-3 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-lg text-sm sm:text-base text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]"
  >
            Know More
            </Link>  
          <a 
  href="https://drive.google.com/file/d/1UgIxDvhHTuV_zb7HZBupQ8i6mArOUQ-s/view?usp=sharing" 
  target="_blank" 
  rel="noopener noreferrer"
>
          <button  className="px-3 py-2 sm:px-5 sm:py-3 text-sm sm:text-base bg-gray-800 hover:bg-gray-900 rounded-lg text-white transition duration-200">
            My Resume</button>
            </a>
        </div>
        
        <div className='flex sm:flex-row items-center gap-4 mt-10'>

         <SocialLinks/>

         </div>
      </Vortex>
    </div>
  )
}

export default HeroSection
