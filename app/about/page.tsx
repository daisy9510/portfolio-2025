import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container py-16 md:py-24">
        <h1 className="section-title">About</h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          I'm a UI/UX designer who enjoys building simple, beautiful products. This site is built with Next.js and Tailwind CSS.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
