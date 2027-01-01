/**
 * Global site information used by the layout, SEO tags and several sections.
 * Edit here — every page reads from this file.
 */
export const site = {
  name: "Muhammad Reky",
  /** Short job title, used in <title> tags and the hero. */
  role: "Full-Stack Web Developer",
  /** Longer tagline for the home page. */
  tagline: "Full-Stack Web Developer",
  url: "https://mhrekyy.vercel.app",
  lang: "en",
  locale: "en_US",
  description:
    "Muhammad Reky is a full-stack web developer from Banda Aceh, Indonesia, who designs and builds web applications end to end, from Figma to database.",
  email: "muhammadrekyyyy@gmail.com",
  location: "Aceh, Indonesia",
  /** Precise location shown on the About and Contact pages. */
  city: "Banda Aceh, Indonesia",
  timezone: "GMT+7",
  /** Kinds of work you are open to (About and Contact pages). */
  openTo: ["Freelance", "Internship", "Full-time", "Remote"],
  /** Structured address for the JSON-LD Person on the home page. */
  address: { locality: "Banda Aceh", region: "Aceh", country: "ID" },
  /** Shown in the status badge on the home and about pages. */
  status: "Available for work",
  /** Every "Resume" button links here. The public copy leaves out the phone number. */
  cvUrl: "/cv-muhammad-reky.pdf",
  ogImage: "/og-image.png",
  ogImageAlt: "Muhammad Reky — Web Developer & Designer",
} as const;
