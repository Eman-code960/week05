"use client";
import React from "react";
import { motion } from "framer-motion";

function Gallerysection() {
  return (
    <div className="p-6 md:p-12 lg:p-16 w-auto">
      {/* Section Heading */}
      <motion.h3
        className="text-2xl font-bold text-left"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Services I Offer
      </motion.h3>

      <motion.p
        className="mt-2 text-gray-300 text-left"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying
        the love of his life. Her sudden death leaves John in deep mourning...
      </motion.p>

      {/* Images 1-2 */}
      <div className="mt-10 flex flex-col md:flex-row gap-8 items-center justify-center">
        <motion.img
          src="/image.2.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[600px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        <motion.img
          src="/image.3.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[600px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </div>

      {/* Images 3-4 */}
      <div className="mt-10 flex flex-col md:flex-row gap-8 items-center justify-center">
        <motion.img
          src="/image.4.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[800px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        <motion.img
          src="/image.5.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[800px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </div>

      {/* Images 5-6 */}
      <div className="mt-10 flex flex-col md:flex-row gap-8 items-center justify-center">
        <motion.img
          src="/image.6.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[800px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        <motion.img
          src="/image.7.png"
          className="h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full md:w-[800px] rounded-lg object-cover"
          alt=""
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
}

export default Gallerysection;

