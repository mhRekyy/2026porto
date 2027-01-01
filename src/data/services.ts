/** "What I Do" cards on the about page (the first three also appear on home). */
export const services = [
  {
    title: "Web Development",
    description:
      "Fast, responsive websites and web apps — from landing pages to full-stack dashboards with authentication and databases.",
    tools: ["React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    title: "UI/UX Design",
    description:
      "Wireframes, prototypes and interfaces designed around real users, ready to hand off or build myself.",
    tools: ["Figma", "Prototyping", "Design systems"],
  },
  {
    title: "Graphic Design",
    description:
      "Brand identities, social media feeds and event materials that keep one consistent visual voice.",
    tools: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    title: "Machine Learning",
    description:
      "Image classification and language pipelines turned into usable web tools with a clean interface.",
    tools: ["Python", "PyTorch", "TensorFlow", "FastAPI"],
  },
] as const;
