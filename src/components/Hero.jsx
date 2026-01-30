import React from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-8 bg-gray-50  border">
      <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
            {/* Höger sida av diven */}
         <h1 className="text-3xl font-bold mb-4">
          Upptäck vår senaste kollektion
        </h1>

        <p className="text-gray-500 m-6 ml-0">
          Handla de senaste trenderna inom kläder och accessoarer direkt online.

        </p>
        </div>


      <div className="flex-1 flex justify-center">
            {/* Väster sida av diven */}
        <img src={assets.hero_img} alt="Hero" className="w-full max-w-lg" />

        </div>
    </div>
  )
}

export default Hero