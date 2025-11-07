"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/** ====== Badge ====== */
type BadgeProps = { children: React.ReactNode };
const Badge = ({ children }: BadgeProps) => (
  <span
    className="
      inline-flex items-center justify-center
      rounded-[4px] border border-gray-300/50
      bg-[#fafafa] px-[7px] py-[2px]
      text-[13px] text-[#373737]/80
    "
  >
    {children}
  </span>
);

/** ====== Data ====== */
type Project = {
  id: string;
  title: string;
  iconSrc: string;
  tags: string[];
  desc: string;
  media:
    | { type: "video"; src: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "images"; srcs: { src: string; alt?: string }[] }; // ✅ 支援多張圖
};

const PROJECTS: Project[] = [
  {
    id: "ezwrite",
    title: "EZWrite 6 - Infinite Canvas",
    iconSrc: "/images/app icon_ezw.png",
    tags: ["Android", "Windows", "macOS", "Web"],
    desc: "Infinite canvas solution enhancing classroom teaching experiences.",
    media: { type: "video", src: "/videos/ezw-cover.mp4" },
  },
  {
    id: "ams-web",
    title: "BenQ AMS",
    iconSrc: "/images/app icon_AMS.svg",
    tags: ["Web App"],
    desc: "Personalized device settings manager for IT & teachers.",
    media: { type: "image", src: "/images/ams-cover.jpeg", alt: "AMS Web" },
  },
  {
    id: "ams-files",
    title: "BenQ AMS Files",
    iconSrc: "/images/app icon_AMS Files.svg",
    tags: ["Android"],
    desc: "File manager for interactive displays.",
    // ✅ 改成多圖模式
    media: {
      type: "images",
      srcs: [
        { src: "/images/AMS Files.jpg", alt: "AMS Files main" },
        { src: "/images/AMS Files-2.jpg", alt: "AMS Files secondary" },
      ],
    },
  },
  {
    id: "SummarAI",
    title: "SummarAI",
    iconSrc: "/images/app icon_summarai.svg",
    tags: ["Android", "Windows", "macOS"],
    desc: "AI meeting assistant that automatically generates concise meeting summaries.",
    media: { type: "image", src: "/images/summarAI.jpg", alt: "SummarAI" },
  },
];

/** ====== Reusable UI ====== */
function ProjectHeader({
  title,
  iconSrc,
  tags,
  desc,
}: Pick<Project, "title" | "iconSrc" | "tags" | "desc">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-6 mb-6 flex items-start gap-3 max-w-[750px] mx-auto"
    >
      <div className="h-14 w-14 overflow-hidden rounded-xl ring-1 ring-gray-200 flex items-center justify-center bg-white">
        <Image
          src={iconSrc}
          alt={`${title} icon`}
          width={56}
          height={56}
          className="object-contain"
        />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-1">
          <h3 className="text-base md:text-[15px] text-gray-900/80">{title}</h3>
          <span className="text-[10px] mx-1 hidden md:inline text-gray-300">•</span>
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </div>

        <p className="mt-1 text-sm md:text-[14px] text-gray-600">{desc}</p>
      </div>
    </motion.div>
  );
}

/** ====== 媒體顯示區 ====== */
function ProjectMedia({ media }: { media: Project["media"] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
      className="mt-3 overflow-hidden rounded-xl max-w-[750px] mx-auto"
    >
      {media.type === "video" ? (
        <video
          src={media.src}
          className="w-full h-auto object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : media.type === "images" ? (
        <div className="flex flex-col gap-6">
          {media.srcs.map((img, idx) => (
            <Image
              key={idx}
              src={img.src}
              alt={img.alt ?? "project image"}
              width={1500}
              height={900}
              className="w-full h-auto object-cover rounded-lg"
            />
          ))}
        </div>
      ) : (
        <Image
          src={media.src}
          alt={media.alt ?? "project image"}
          width={1500}
          height={900}
          className="w-full h-auto object-cover"
        />
      )}
    </motion.div>
  );
}

/** ====== Section ====== */
export default function SoftwareProjectSection() {
  return (
    <section className="container">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-12 text-center text-2xl md:text-[28px] font-normal text-gray-800 font-kotta"
      >
        Software Project
      </motion.h2>

      {/* Projects */}
      {PROJECTS.map((p) => (
        <div key={p.id} className="mb-12 md:mb-20">
          <ProjectHeader
            title={p.title}
            iconSrc={p.iconSrc}
            tags={p.tags}
            desc={p.desc}
          />
          <ProjectMedia media={p.media} />
        </div>
      ))}
    </section>
  );
}