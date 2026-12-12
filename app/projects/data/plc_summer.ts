import type { Project } from "@/app/projects/types";

const dir = "/assets/projects/plc_summer/";

const plcSummer: Project = {
  slug: "plc-summer",
  title: "PLC 2026 Summer Program ",
  year: 2026,
  category: "design",
  tags: ["3D", "Teaching",],
  summary: "This project involved 3D modeling and optimizing 200 prints each of several iconic sneakers, including Air More Uptempos, Air Force 1s, Converse, Pumas, Adidas Superstars, and Saucony, and preparing them to become keychains for children to paint. Alongside the prints, the program introduced kids to footwear design as a profession and to design thinking, using drawing sheets to get them thinking like designers and showing them the many careers open to artistic people.",
  cover: { src: `${dir}MU0A0267_1.jpeg`, alt: "Child painting a shoe", type: "image" },
  meta: {
    role: "3D Fabricator and  Modeler",
    tools: ["Blender, OrcaSlicer, Bambu X1 Carbon"],
  },
  gallery: [
    { src: `${dir}MU0A0267_1.jpeg`, alt: "Child painting a shoe", type: "image" },
    {src: `${dir}MU0A0225.jpeg`, alt: "Air force once shoe on paper", type: "image" },
    {src: `${dir}MU0A0144.jpeg`, alt: "Children sitting down", type: "image" },
    {src: `${dir}MU0A0133.jpeg`, alt: "Girl holding AF1 3d printed shoe", type: "image" },
    {src: `${dir}MU0A0265.jpeg`, alt: "Boy holding painted AF1 3d printed shoe", type: "image" },
    {src: `${dir}MU0A0272.jpeg`, alt: "Painted AF1 3d printed shoe", type: "image" },
    {src: `${dir}MU0A0288.jpeg`, alt: "Girl paining 3d printed AF! shoe pink", type: "image" },
 
  ],
  caseStudy: false
};

export default plcSummer;
