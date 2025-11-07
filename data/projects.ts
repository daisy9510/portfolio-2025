export type Project = {
  title: string;
  subtitle?: string;
  tags: string[];
  href: string;
  image: string;
};

export type ProjectCategory = {
  id: string;
  label: string;
  items: Project[];
};

export const projectCategories: ProjectCategory[] = [
  {
    id: "web",
    label: "Web",
    items: [
      {
        title: "EZWrite 6 - Infinite Canvas",
        subtitle: "Infinite canvas solution enhancing classroom teaching experiences.",
        tags: ["Android","Windows","macOS","Web"],
        href: "https://www.benq.com",
        image: "/images/p1.jpg"
      },
      {
        title: "BenQ AMS",
        subtitle: "Personalized device settings manager for IT & teachers.",
        tags: ["Web App"],
        href: "https://www.benq.com",
        image: "/images/p2.jpeg"
      }
    ]
  },
  {
    id: "software",
    label: "UI/UX",
    items: [
      {
        title: "BenQ AMS Files",
        subtitle: "File manager for interactive displays.",
        tags: ["Android"],
        href: "#",
        image: "/images/p3.svg"
      },
      {
        title: "SummarAI",
        subtitle: "AI meeting assistant that automatically generates concise meeting summaries.",
        tags: ["Android","Windows","macOS"],
        href: "#",
        image: "/images/p4.svg"
      }
    ]
  }
];
