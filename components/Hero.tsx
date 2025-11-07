"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="container pt-12 md:pt-16 md:pb-10 text-center">
      {/* 頭像 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-6 flex justify-center"
      >
        <div>
          {/* 如果你有真實頭像圖片，用這個： */}
          <Image src="/images/logo.png" alt="Daisy Yang" width={55} height={55} className="w-14 h-14 rounded-xl flex items-center justify-center" /> 
        </div>
      </motion.div>

      {/* 名字 */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="font-kotta text-xl md:text-3xl font-medium text-[#303040] mb-6"
      >
        Daisy Yang
      </motion.h2>

      {/* 主標題 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="font-kotta text-lg md:text-xl font-normal text-[#303040]/80 leading-relaxed max-w-2xl mx-auto"
      >
        I'm a UI/UX designer who loves building simple, beautiful products.
      </motion.h1>

      {/* 副標題 */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        className="font-kotta mt-0 text-lg md:text-xl text-[#303040]/80 leading-relaxed"
      >
        I enjoy turning concepts into reality.
      </motion.p>
    </section>
  );
}