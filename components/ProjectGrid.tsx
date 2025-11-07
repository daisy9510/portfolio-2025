"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projectCategories } from "@/data/projects";

type TabId = typeof projectCategories[number]["id"];

export default function ProjectGrid() {
  const [tab, setTab] = useState<TabId>(projectCategories[0].id);
  const activeCat = projectCategories.find(c => c.id === tab)!;

  return (
    <section className="container py-12 md:py-16">
      <div className="flex items-center gap-4">
        <h2 className="section-title">Projects</h2>
        <div className="ml-auto flex gap-2">
          {projectCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setTab(c.id)}
              className={`badge ${tab===c.id ? "border-black" : "border-gray-300 text-gray-600"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {activeCat.items.map((p)=> (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}
