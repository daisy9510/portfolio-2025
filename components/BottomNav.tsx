"use client";

export default function BottomNav() {
  return (
    <nav className="fixed left-1/2 -translate-x-1/2 bottom-[max(16px,env(safe-area-inset-bottom))] z-50">
      <div className="backdrop-blur bg-neutral-800/60 text-white rounded-full shadow-lg ring-1 ring-black/10">
        <ul className="flex items-center gap-8 px-8 py-3">
          <li>
            <a href="#about" className="hover:opacity-80 transition">About</a>
          </li>
          <li>
            <a href="#work" className="hover:opacity-80 transition">Work</a>
          </li>
          <li>
            {/* 如果你要直接連到 Google Doc，改成 <a href="你的履歷連結" target="_blank" ...> */}
            <a href="https://docs.google.com/document/d/1cxuvWTldO_wC0nOfwr89yckvFZt-PBF_HFBHfzgJ9mg/edit?usp=sharing" target="_blank" 
            className="hover:opacity-80 transition">Resume</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}