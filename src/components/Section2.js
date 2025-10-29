import React from 'react'
import { FaFacebookSquare, FaLinkedin, FaYoutube } from 'react-icons/fa'

function Section2() {
  return (
    <div
      className="
        w-[90%] sm:w-3/4 md:w-2/4 
        m-auto flex items-center justify-center flex-col 
        p-4 sm:p-6 md:p-8
      "
    >
      {/* Name */}
      <h1 className="text-blue-400 text-2xl sm:text-3xl md:text-[30px] font-semibold">
        John Wick
      </h1>

      {/* Role */}
      <h3 className="text-base sm:text-lg md:text-[18px] font-bold">
        Actor And Artist
      </h3>

      {/* Description */}
      <p className="text-center text-sm sm:text-[15px] md:text-[16px] mt-2">
        John Wick is a 2014 American neo-noir action thriller 
        film directed by Chad Stahelski (in his directorial debut) 
        from a screenplay by Derek Kolstad
      </p>

      {/* Social Icons */}
      <div className="w-[200px] sm:w-[220px] md:w-[250px] flex items-center justify-between pt-3 pb-3 text-xl sm:text-2xl">
        <FaFacebookSquare />
        <FaYoutube />
        <FaLinkedin />
      </div>

      {/* Profile Image */}
      <img
        src="/image1.avif"
        alt=""
        className="h-[90px] w-[90px] sm:h-[110px] sm:w-[110px] md:h-[120px] md:w-[120px] rounded-full object-cover mt-3"
      />
    </div>
  )
}

export default Section2
