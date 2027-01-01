/**
 * Logos for the tech-stack marquee.
 * Icons: Simple Icons (CC0), https://simpleicons.org
 */
import ReactIcon from "../assets/logos/tech/react.svg";
import NextIcon from "../assets/logos/tech/nextdotjs.svg";
import TailwindIcon from "../assets/logos/tech/tailwindcss.svg";
import JavaScriptIcon from "../assets/logos/tech/javascript.svg";
import NodeIcon from "../assets/logos/tech/nodedotjs.svg";
import PythonIcon from "../assets/logos/tech/python.svg";
import TensorFlowIcon from "../assets/logos/tech/tensorflow.svg";
import FigmaIcon from "../assets/logos/tech/figma.svg";
import GitIcon from "../assets/logos/tech/git.svg";

export const techStack = [
  { name: "React", icon: ReactIcon, color: "#61DAFB" },
  { name: "Next.js", icon: NextIcon, color: "var(--color-fg)" },
  { name: "Tailwind CSS", icon: TailwindIcon, color: "#06B6D4" },
  { name: "JavaScript", icon: JavaScriptIcon, color: "#F7DF1E" },
  { name: "Node.js", icon: NodeIcon, color: "#5FA04E" },
  { name: "Python", icon: PythonIcon, color: "#3776AB" },
  { name: "TensorFlow", icon: TensorFlowIcon, color: "#FF6F00" },
  { name: "Figma", icon: FigmaIcon, color: "#F24E1E" },
  { name: "Git", icon: GitIcon, color: "#F05032" },
] as const;
