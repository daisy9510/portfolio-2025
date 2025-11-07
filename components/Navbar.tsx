"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { motion } from "framer-motion";

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href} className={clsx("nav-link", active && "text-black")}>
      {children}
    </Link>
  );
};

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b"
    >
      <div className="container h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">Daisy Yang</Link>
        <nav className="flex items-center gap-5">
          <NavLink href="/about">About</NavLink>
          <NavLink href="/work">Work</NavLink>
          <a href="https://docs.google.com" target="_blank" className="nav-link">Resume</a>
        </nav>
      </div>
    </motion.header>
  );
}
