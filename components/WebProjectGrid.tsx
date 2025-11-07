"use client";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "WE ARE - Concert Website",
    video: "/videos/v-1.mp4",
    bgColor: "#F5968C",
    containerHeight: "349.63px",
    videoHeight: "325.625px",
  },
  {
    id: 2,
    title: "Beanfun! - Creator Platform",
    video: "/videos/v-2.mp4",
    bgColor: "#57AA6A",
    containerHeight: "505.74px",
    videoHeight: "481.74px",
  },
  {
    id: 3,
    title: "Transportation Timeline",
    video: "/videos/v-3.mp4",
    bgColor: "#F8D46E",
    containerHeight: "505.74px",
    videoHeight: "481.74px",
  },
  {
    id: 4,
    title: "Government Timeline",
    video: "/videos/v-4.mp4",
    bgColor: "#B1CCE3",
    containerHeight: "349.63px",
    videoHeight: "325.625px",
  },
];

export default function WebProjectGrid() {
  return (
    <section className="container py-12 md:py-16">
      {/* 標題 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="font-kotta text-2xl md:text-3xl font-medium text-gray-900">
          Web Project
        </h2>
      </motion.div>

      {/* 錯落排列的 2 欄佈局 */}
      <div className="flex flex-col md:flex-row gap-2.5 max-w-[1100px] mx-auto">
        {/* 左欄 */}
        <div className="flex flex-col gap-2.5 md:w-[545px]">
          {/* 第 1 格 - 矮 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-3xl overflow-hidden"
            style={{
              backgroundColor: projects[0].bgColor,
              width: "545px",
              height: projects[0].containerHeight,
              padding: "12px",
              maxWidth: "100%",
            }}
          >
            <div 
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ height: projects[0].videoHeight }}
            >
              <video
                src={projects[0].video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium px-4 py-2 border border-white/50 rounded-full backdrop-blur-sm">
                  View Project
                </span>
              </div>
            </div>
          </motion.div>

          {/* 第 3 格 - 高 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative rounded-3xl overflow-hidden"
            style={{
              backgroundColor: projects[2].bgColor,
              width: "545px",
              height: projects[2].containerHeight,
              padding: "12px",
              maxWidth: "100%",
            }}
          >
            <div 
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ height: projects[2].videoHeight }}
            >
              <video
                src={projects[2].video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium px-4 py-2 border border-white/50 rounded-full backdrop-blur-sm">
                  View Project
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 右欄 */}
        <div className="flex flex-col gap-2.5 md:w-[545px]">
          {/* 第 2 格 - 高 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative rounded-3xl overflow-hidden"
            style={{
              backgroundColor: projects[1].bgColor,
              width: "545px",
              height: projects[1].containerHeight,
              padding: "12px",
              maxWidth: "100%",
            }}
          >
            <div 
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ height: projects[1].videoHeight }}
            >
              <video
                src={projects[1].video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium px-4 py-2 border border-white/50 rounded-full backdrop-blur-sm">
                  View Project
                </span>
              </div>
            </div>
          </motion.div>

          {/* 第 4 格 - 矮 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative rounded-3xl overflow-hidden"
            style={{
              backgroundColor: projects[3].bgColor,
              width: "545px",
              height: projects[3].containerHeight,
              padding: "12px",
              maxWidth: "100%",
            }}
          >
            <div 
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ height: projects[3].videoHeight }}
            >
              <video
                src={projects[3].video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium px-4 py-2 border border-white/50 rounded-full backdrop-blur-sm">
                  View Project
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}