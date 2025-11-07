import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 flex flex-col md:flex-row gap-4 items-center md:items-center justify-between">
        <p className="text-gray-500">© Daisy Yang 2025</p>
         {/* <nav className="flex gap-6">
          <Link className="nav-link" href="/about">About</Link>
          <Link className="nav-link" href="/work">Work</Link>
          <a className="nav-link" href="https://docs.google.com" target="_blank">Resume</a>
        </nav> */}
      </div>
    </footer>
  );
}
