import React from "react";

function Dummytext({ Icon, title, description, subTitle }) {
  return (
    <div
      className="
        bg-white 
        flex flex-col items-center justify-center text-center 
        p-4 sm:p-6 md:p-8 
        rounded-2xl
        h-auto
        w-[90%] sm:w-[300px] md:w-[350px] lg:w-[400px]
        min-h-[250px] sm:min-h-[280px] md:min-h-[300px]
      "
    >
      <div className="mb-3 text-black">{Icon}</div>
      <h3 className="font-bold text-base sm:text-lg md:text-xl text-black">
        {title}
      </h3>
      <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-700">
        {description}
      </p>
      <span className="mt-3 font-medium text-sm sm:text-base text-gray-900">
        {subTitle}
      </span>
    </div>
  );
}

export default Dummytext;




