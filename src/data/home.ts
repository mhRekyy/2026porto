/**
 * Every text on the home page, in page order. Edit here.
 * Project covers come from src/content/projects/<slug>.md.
 */
export const hero = {
  lines: ["I build web apps,", "from first sketch", "to database"],
  intro: "Muhammad Reky, full-stack web developer in Banda Aceh.",
};

export const numbers = [
  { value: 5, suffix: "", label: "features on a government website" },
  { value: 10, suffix: "+", label: "freelance clients since 2022" },
  { value: 82.2, suffix: "%", label: "accuracy across 118 insect classes", ring: true },
];

export const questions = [
  { q: "Who are you?", a: "I’m Reky, an Informatics student at Universitas Syiah Kuala who builds web apps." },
  { q: "How did you start?", a: "With graphic design. Then I learned to code, so I could build what I drew." },
  { q: "What are you best at?", a: "Taking one idea all the way: the screen in Figma, the code, and the database behind it." },
  { q: "And outside of code?", a: "I lead the communication and creative department of our Informatics student association." },
  { q: "Can I work with you?", a: "Yes. I’m in Banda Aceh and open to remote work." },
];

export const projects = [
  { slug: "derell", name: "Derell", type: "Windows app", text: "A small companion at the top of the screen for music, focus timers, tasks and prayer times. Designed and built on my own.", link: "Download for Windows", href: "https://mhrekyy.github.io/derell/" },
  { slug: "meuripe", name: "Meuripé", type: "Web app", text: "Splits a coffee-shop bill through one link, with no sign-up. Named after the Acehnese word for chipping in.", link: "Try Meuripé", href: "https://meuripe.vercel.app" },
  { slug: "sipus-tambo-tanjong", name: "SIPUS", type: "Web app", text: "Moved a village library in Bireuen, Aceh from paper to the web: books, loans, members and visits in one place.", link: "Open the library", href: "https://sipus-maktabah-jtt.vercel.app" },
  { slug: "lens-arthropoda", name: "LensArthropoda", type: "Machine learning", text: "Names an insect from one photo, out of 118 classes, with 82.2% accuracy.", link: "Identify an insect", href: "https://lens-arthropoda-ml.vercel.app" },
  { slug: "huemind", name: "HueMind", type: "Web app, AI", text: "One place for visual references. It picks out the colours and adds tags to every image.", link: "Open HueMind", href: "https://hue-mind.vercel.app" },
  { slug: "englite", name: "Englite", type: "Web app", text: "English quizzes at four levels, with progress charts. A team project where I was the main contributor.", link: "Take a quiz", href: "https://project-popl.vercel.app" },
];

export const services = [
  { title: "Web development", text: "Full-stack web apps with React, Next.js, CodeIgniter and FastAPI, from the first page to the database behind it." },
  { title: "UI/UX design", text: "Flows and screens in Figma that people understand on the first try, then built the way they were drawn." },
  { title: "Applied AI", text: "Trained models turned into tools people can open and use." },
];

export const tools: Record<string, string[]> = {
  Web: ["TypeScript", "JavaScript", "PHP", "React", "Next.js", "Tailwind CSS", "CodeIgniter 4", "FastAPI", "Git"],
  Database: ["PostgreSQL", "Supabase", "MySQL", "Prisma"],
  AI: ["Python", "PyTorch", "scikit-learn", "Hugging Face", "Whisper"],
  Design: ["Figma", "Photoshop", "Illustrator", "Canva"],
};

export interface Job {
  role: string;
  org: string;
  /** Leave out until known; nothing is shown in its place. */
  period?: string;
  /** With a text, the row opens on click. */
  text?: string;
  open?: boolean;
}

export const jobs: Job[] = [
  { role: "Lab Assistant, Computer Vision", org: "Universitas Syiah Kuala", period: "2026/2027", text: "Teaching the lab sessions that run alongside the lectures, and guiding students through the material up to the final exam." },
  { role: "Lab Assistant, Software Engineering", org: "Universitas Syiah Kuala", period: "2025/2026", text: "Taught the hands-on lab sessions and briefed students on the course material, through to the final exam." },
  { role: "Full-Stack Developer Intern", org: "Badan Kepegawaian Aceh", period: "Jan to Feb 2026", text: "Built five features of the KORPRI Aceh website with CodeIgniter 4 and MariaDB, in a team of three.", open: true },
  { role: "Freelance Web Developer", org: "Fastwork", period: "2022 to 2025", text: "Worked with more than ten clients, from the first brief to the finished site." },
];

export const certificates = [
  { title: "UI/UX Design Competition, Finalist", by: "HIMUNSURYA" },
  { title: "Introduction to Artificial Intelligence", by: "IBM SkillsBuild, 2026" },
  { title: "NDG Linux Essentials", by: "Cisco Networking Academy, 2024" },
  { title: "Academic Competition of Data Science", by: "National level, UNESA, 2025" },
];

export const moreCertificates = [
  { title: "Introduction to Financial Literacy", by: "Dicoding, Coding Camp by DBS Foundation", year: 2026 },
  { title: "Committee, USK 64th Anniversary Student Exhibition", by: "Universitas Syiah Kuala", year: 2025 },
  { title: "Student Executive Board service award", by: "BEM FMIPA USK", year: 2024 },
  { title: "Digital Literacy Talkshow", by: "Ministry of Communication and Informatics", year: 2024 },
];
