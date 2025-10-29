import React from 'react'

function Navbar() {
  return (
    <div
      className="
        flex items-center justify-between 
        px-4 sm:px-10 md:px-20 
        py-4
      "
    >
      {/* Logo / Title */}
      <h1 className="text-white text-base sm:text-lg md:text-xl font-bold">
        NEXT JS
      </h1>

      {/* Button */}
      <button
        className="
          bg-blue-500 
          px-4 py-2 sm:px-6 md:px-7 
          rounded-lg 
          text-xs sm:text-sm md:text-base 
          font-semibold 
          hover:bg-blue-600
        "
      >
        Cv
      </button>
    </div>
  )
}

export default Navbar
