import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import WebProjectGrid from "@/components/WebProjectGrid";
import SoftwareProjectSection from "@/components/SoftwareProjectSection";
import ProjectGrid from "@/components/ProjectGrid";
import SiteFooter from "@/components/SiteFooter";
import BottomNav from "@/components/BottomNav";

export default function Page() {
  return (
    <>

      {/* 內容主體 */}
      <main className="pb-28"> 

        {/* About 區（Hero + Carousel 合併） */}
        <section id="about" className="py-4 md:py-8">
          <Hero />
          
          {/* Carousel 緊接在 Hero 下方 */}
          <div className="md:mt-0">
            <Carousel
            items={[
              "/videos/portfolio-ezw.mp4",
              "/images/portfolio-ams.jpg",
              "/images/portfolio-ams_files.jpg",
              "/images/portfolio-summarai.jpg",
              "/images/portfolio-app_icon.jpg",
            ]}
/>
          </div>
        </section>

        {/* Work 區 */}
        <section id="work" className="py-12 md:py-16">
          {/* Web Project 區塊 */}
          <WebProjectGrid />
          
          {/* Software Project 區塊 */}
          <div className="mt-16 md:mt-20">
            <SoftwareProjectSection />
          </div>
          
         {/* 其他作品 (原本的 ProjectGrid) 
          <div className="mt-16 md:mt-20">
            <ProjectGrid />
          </div>*/}
        </section>

        {/* Resume 區 
        <section id="resume" className="container py-16 md:py-24">
          <h2 className="section-title">Resume</h2>
          <p className="mt-4 text-gray-600">You can view or download my resume here.</p>
          <a
            href="https://docs.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center mt-4 rounded-full border px-4 py-2 hover:shadow-sm transition"
          >
            Open Resume
          </a>
        </section> */}
      </main>

      {/* 頁尾 */}
      <SiteFooter />

      {/* 底部固定導覽列 */}
      <BottomNav />
    </>
  );
}