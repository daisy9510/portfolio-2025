"use client";
import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  title: string;
  subtitle?: string;
  tags?: string[];
  href?: string;
  image: string;
};

export default function ProjectCard({ title, subtitle, tags = [], href = "#", image }: Props) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : "_self"}
      className="card overflow-hidden block"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Image src={image} alt={title} width={1600} height={1000} className="w-full h-auto" />
      <div className="card-pad">
        <div className="flex gap-2 items-center text-sm text-gray-500">
          {tags.map((t) => <span key={t} className="badge border-gray-300">{t}</span>)}
        </div>
        <h3 className="mt-3 text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-gray-600 text-sm mt-1">{subtitle}</p>}
      </div>
    </motion.a>
  );
}
