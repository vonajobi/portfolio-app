import type { Project } from "@/app/projects/types";

const dir = "/assets/projects/logitech/";

const logitech: Project = {
  slug: "logitech",
  title: "Logitech Next Gen Gamers",
  year: 2026,
  category: "design",
  tags: ["CMD"],
  summary: [
    "For this challenge, we designed a multisensory product experience for Southern University that reimagines gaming as an inclusive, expressive, human-centered sport, especially those from emerging and underrepresented audiences. My team created a connected set of bone-conducting headphones, a gaming glove, and a controller glove with a paired trackpad, combining Logitech's spirit of performance, play, and innovation with accessibility for all.",
  ],
  cover: { src: `${dir}cover.webp`, alt: "Logitech G-Yard" },
  meta: {
    role: "Colour Materials Designer",
    tools: ["Adobe Illustrator","Blender",],
  },
  gallery: [
    { src: `${dir}cover.webp`, alt: "Logitech G-Yard" },
    { src: `${dir}54.webp`, alt: "consumer profile" },
    { src: `${dir}55.webp`, alt: "consumer moodboard" },
    { src: `${dir}56.webp`, alt: "consumer activity" },
    { src: `${dir}57.webp`, alt: "hbcu palette" },
    { src: `${dir}58.webp`, alt: "hbcu colour story" },
    { src: `${dir}59.webp`, alt: "energy Palette" },
    { src: `${dir}60.webp`, alt: "energy story" },
    { src: `${dir}61.webp`, alt: "material palette" },
    { src: `${dir}80.webp`, alt: "material callouts" },
    { src: `${dir}81.webp`, alt: "material callouts" },
    { src: `${dir}83.webp`, alt: "SU colour Block Exploration" },
    { src: `${dir}84.webp`, alt: "SU colour Block Exploration" },
    { src: `${dir}85.webp`, alt: "SU colour Block Final" },
    { src: `${dir}86.webp`, alt: "SU colour Block Final" },
    { src: `${dir}87.webp`, alt: "Energy colour exploration" },
    { src: `${dir}88.webp`, alt: "Energy colour final" },
    { src: `${dir}headset_2.webp`, alt: "headphones render" },

   
    
  ],
  caseStudy: false
};

export default logitech;
