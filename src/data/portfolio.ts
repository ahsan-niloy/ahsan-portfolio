/**
 * All the text for the redesigned portfolio lives here. Every style reads from this file.
 *
 * Anything written as [TODO: ...] shows up highlighted on the page.
 * Replace the bracketed text with the real value and the highlight goes away.
 */

export const site = {
  url: "https://ahsanniloy.com",
  title: "Ahsan Habib Niloy | Full-stack developer, cloud and DevOps",
  description:
    "Full-stack developer in Kamloops, BC, focused on cloud and DevOps. Computer Science at Thompson Rivers University, graduating April 2027. Projects, experience and contact.",
  ogImage: "/og.png",
  ogImageAlt:
    "Ahsan Habib Niloy, full-stack developer, cloud and DevOps focused, Kamloops, British Columbia",
  favicon: "/main-logo.jpg",
};

export const person = {
  name: "Ahsan Habib Niloy",
  title: "Full-stack developer, cloud and DevOps focused",
  tagline:
    "I build web and mobile apps, and the infrastructure and automation behind them.",
  location: "Kamloops, British Columbia",
  status: "Looking for developer roles",
  photo: { src: "/main-logo.jpg", alt: "Portrait of Ahsan Habib Niloy" },
  education: {
    degree: "Bachelor of Computer Science",
    school: "Thompson Rivers University",
    graduation: "April 2027",
  },
};

export const links = {
  github: {
    label: "GitHub",
    href: "https://github.com/ahsan-niloy",
    handle: "github.com/ahsan-niloy",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahsan-niloy",
    handle: "linkedin.com/in/ahsan-niloy",
  },
  email: {
    label: "Email",
    href: "mailto:niloy.ahsan02@gmail.com",
    handle: "niloy.ahsan02@gmail.com",
  },
  resume: {
    label: "Resume",
    href: "/Ahsan-Resume.pdf",
    handle: "Resume (PDF)",
    todo: "[TODO: update PDF]",
  },
};

export const nav = [
  { id: "about", label: "About", file: "about.md" },
  { id: "experience", label: "Experience", file: "experience.log" },
  { id: "projects", label: "Projects", file: "projects/" },
  { id: "contact", label: "Contact", file: "contact.sh" },
];

export const about = [
  "I'm a full-stack developer with a focus on cloud and DevOps. I'm finishing a Bachelor of Computer Science at Thompson Rivers University and graduate in April 2027.",
  "I also co-own Rule off Thirds, a digital marketing and production agency, where I work on self-hosted infrastructure, automation tooling, and websites and systems for clients.",
  "Born in Bangladesh and now based in Kamloops, I like solving problems and turning creative ideas into software people can use.",
];

export const experience = [
  {
    role: "Co-owner",
    org: "Rule off Thirds",
    orgNote: "Digital marketing and production agency",
    dates: "[TODO: start date] to present",
    points: [
      "Self-hosted infrastructure",
      "Automation tooling",
      "Client websites and systems",
    ],
    tools: "[TODO: tools you use here, such as hosting, containers or CI]",
  },
];

export const earlierWork = [
  {
    title: "Door-to-door sales, Telus",
    text: "Sold home security and other Telus home services.",
    dates: "[TODO: dates]",
  },
  {
    title: "Pest control",
    text: "[TODO: company and one line about the work]",
    dates: "[TODO: dates]",
  },
];

export type DiagramNode = {
  label: string;
  detail: string;
  kind: "client" | "service" | "data" | "device";
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  context: string;
  description: string;
  role: string;
  stack: string[];
  links: { label: string; href?: string; todo?: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  imageTodo?: string;
  /** Columns from left to right. Nodes in the same column sit side by side in the system. */
  diagram: DiagramNode[][];
};

export const projects: Project[] = [
  {
    slug: "packpass",
    name: "PackPass",
    summary: "Campus events and ticketing for Thompson Rivers University.",
    context: "Team project, COMP 3540",
    description:
      "Students find events on a campus map, hold seats, buy tickets through a simulated checkout and get a QR ticket. Clubs sell tickets, door staff check people in, and university staff approve clubs and events. Built without frameworks or libraries.",
    role: "[TODO: your role on the team]",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    links: [
      { label: "Code", href: "https://github.com/ahsan-niloy/packpass" },
      { label: "Live demo", todo: "[TODO: live demo link]" },
    ],
    imageTodo: "[TODO: screenshot]",
    diagram: [
      [{ label: "Browser", detail: "HTML, CSS, JavaScript", kind: "client" }],
      [{ label: "Web server", detail: "PHP", kind: "service" }],
      [{ label: "Database", detail: "MySQL", kind: "data" }],
    ],
  },
  {
    slug: "skinsense",
    name: "SkinSense Pro",
    summary: "Mobile skincare app with barcode scanning.",
    context: "Mobile development course, Fall 2024",
    description:
      "Scan a product's barcode to look at its ingredients and get recommendations that suit your skin. Firebase handles sign-in and data, and GPT-4 is used for image analysis.",
    role: "I led the design, connected Firebase for data and sign-in, and built the barcode scanning.",
    stack: ["Java", "Firebase", "GPT-4"],
    links: [
      { label: "Demo video", href: "https://youtube.com/shorts/x9dly2Enjko" },
    ],
    image: {
      src: "/skinsense-cover.jpg",
      alt: "Two phones showing the SkinSense Pro product feed and an ingredient list",
      width: 800,
      height: 533,
    },
    diagram: [
      [{ label: "Android app", detail: "Java", kind: "client" }],
      [
        { label: "Firebase", detail: "Sign-in and data", kind: "data" },
        { label: "GPT-4", detail: "Image analysis", kind: "service" },
      ],
    ],
  },
  {
    slug: "siteguardian",
    name: "SiteGuardian",
    summary: "Construction site safety system.",
    context: "Acres Industry Innovation Competition, Fall 2024",
    description:
      "A sensor device detects fire, toxic gas, extreme temperatures and panic alerts, and a web dashboard shows them to the site team in real time.",
    role: "I designed the interface, built the website and Firebase back end, and worked on connecting the Arduino hardware.",
    stack: ["JavaScript", "Firebase", "Arduino"],
    links: [
      {
        label: "Demo video",
        href: "https://www.youtube.com/watch?v=Pgs2mwteLsQ",
      },
    ],
    image: {
      src: "/sitegurdian-cover.jpg",
      alt: "Laptop showing the SiteGuardian dashboard with a device's alarm history",
      width: 800,
      height: 533,
    },
    diagram: [
      [{ label: "Sensor device", detail: "Arduino", kind: "device" }],
      [{ label: "Firebase", detail: "Real-time data, sign-in", kind: "data" }],
      [{ label: "Dashboard", detail: "JavaScript", kind: "client" }],
    ],
  },
  {
    slug: "luxe",
    name: "Luxe Studios",
    summary: "Wedding business website.",
    context: "A Rule off Thirds brand, July 2024",
    description:
      "Website for a wedding photography and videography business, with service sections and a photo gallery.",
    role: "I designed and built the site.",
    stack: ["HTML", "CSS", "JavaScript", "GSAP", "Firebase"],
    links: [{ label: "Live site", todo: "[TODO: live site link]" }],
    image: {
      src: "/luxestudio-cover.jpg",
      alt: "Laptop showing the Luxe Studios home page with a couple outdoors",
      width: 800,
      height: 450,
    },
    diagram: [
      [
        {
          label: "Website",
          detail: "HTML, CSS, JavaScript, GSAP",
          kind: "client",
        },
      ],
      [{ label: "Firebase", detail: "Back end", kind: "data" }],
    ],
  },
];

export const contact = {
  heading: "Contact",
  text: "I'm looking for developer roles. Email is the quickest way to reach me.",
};

/** Small labels and headings used around the page. */
export const ui = {
  skip: "Skip to content",
  sectionNav: "Page sections",
  socialNav: "Contact links",
  about: "About",
  experience: "Experience",
  earlier: "Earlier work",
  projects: "Projects",
  role: "My part",
  stack: "Built with",
  diagram: "How it fits together",
  footer: "Built with Astro.",
  allStyles: "All styles",
  styleSwitcher: "Switch style",
  newTab: "opens in a new tab",
};

export const facts = {
  location: "Location",
  school: "School",
  degree: "Degree",
  graduates: "Graduates",
  role: "Role",
  status: "Status",
};

/** Text used only by the terminal style. */
export const terminal = {
  user: "visitor@ahsanniloy.com",
  whoami: "whoami",
  commands: {
    about: "cat about.md",
    experience: "cat experience.log",
    earlier: "tail experience.log",
    projects: "ls projects/",
    contact: "./contact.sh",
  },
  end: "exit",
};

/** The /styles chooser page. */
export const stylesPage = {
  title: "Pick a portfolio style",
  intro:
    "Four designs, one set of content. Open each on your computer and your phone, then pick one.",
  styles: [
    {
      id: 1,
      name: "Navy",
      note: "Dark navy with a soft apricot accent. Entries light up as you point at them.",
    },
    {
      id: 2,
      name: "Editorial",
      note: "White, roomy and serif, laid out like a magazine profile.",
    },
    {
      id: 3,
      name: "Terminal",
      note: "Shell prompts and monospace headings, with plain sans text for reading.",
    },
    {
      id: 4,
      name: "Architecture",
      note: "Every project drawn as a small system diagram, so a reader sees how it fits together.",
    },
  ],
};
