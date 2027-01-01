import { site } from "./site";

export interface Social {
  label: string;
  /** Short handle shown next to the label. */
  handle: string;
  href: string;
}

export const socials: Social[] = [
  { label: "GitHub", handle: "mhRekyy", href: "https://github.com/mhRekyy" },
  {
    label: "LinkedIn",
    handle: "Muhammad Reky",
    href: "https://www.linkedin.com/in/muhammad-reky-1bb650337",
  },
  { label: "Instagram", handle: "@mh.reky", href: "https://www.instagram.com/mh.reky/" },
  { label: "Email", handle: site.email, href: `mailto:${site.email}` },
];
