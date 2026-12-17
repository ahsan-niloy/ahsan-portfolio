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
  /** Where the project pages send "Back to projects". Change to "/" once style 2 is the home page. */
  home: "/styles/2",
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
  "I also co-own Rule off Thirds, a digital marketing and production agency, where I work on self-hosted infrastructure, automation tooling, and systems for clients.",
  "Born in Bangladesh and now based in Kamloops, I like solving problems and turning creative ideas into software people can use.",
];

/**
 * Logos shown under About, five to a row. Row one is languages and frameworks,
 * row two is databases, cloud and tooling. `logo` picks the drawing in TechLogo.astro.
 */
export const tools = [
  { name: "TypeScript", logo: "typescript" },
  { name: "Python", logo: "python" },
  { name: "React", logo: "react" },
  { name: "Node.js", logo: "nodejs" },
  { name: "Express", logo: "express" },

  { name: "PostgreSQL", logo: "postgresql" },
  { name: "MongoDB", logo: "mongodb" },
  { name: "AWS", logo: "aws" },
  { name: "GitHub", logo: "github" },
  { name: "Claude", logo: "claude" },
] as const;

export const experience = [
  {
    role: "Co-owner",
    org: "Rule off Thirds",
    orgNote: "Digital marketing and production agency",
    dates: "March 2025 to present",
    link: { label: "ruleoffthirds.com", href: "https://ruleoffthirds.com/" },
    points: [
      "Self-hosted infrastructure",
      "Automation tooling",
      "Client systems",
    ],
  },
];

export type DiagramNode = {
  label: string;
  detail: string;
  kind: "client" | "service" | "data" | "device";
};

/** One piece of a project page. The page template draws each kind the same way every time. */
export type Block =
  | { type: "lede"; text: string }
  | { type: "p"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "items"; items: { title: string; text: string }[] }
  | { type: "facts"; rows: { term: string; text: string }[] }
  /** My part, context and tools, taken from the project's own fields. */
  | { type: "summary" }
  /** The project's `diagram`, drawn with a caption. */
  | { type: "diagram"; caption?: string }
  | { type: "video"; href: string; label: string; image: { src: string; width: number; height: number } }
  /** One picture at the full width of the page. `file` is a path under src/assets. With `zoom`, it links to a larger copy. */
  | { type: "figure"; file: string; alt: string; caption?: string; zoom?: boolean }
  /** Code in a box that scrolls sideways. `label` names it for screen readers. */
  | { type: "code"; label: string; text: string }
  /**
   * `file` is a path under src/assets. A strip scrolls sideways, a grid wraps.
   * With `zoom`, each picture links to a larger copy, for screens with small text.
   */
  | {
      type: "gallery";
      layout: "strip" | "grid";
      label: string;
      zoom?: boolean;
      images: { file: string; alt: string; caption: string }[];
    }
  | { type: "note"; text: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  context: string;
  description: string;
  role: string;
  /** Short list shown on the home page card. */
  stack: string[];
  links: { label: string; href?: string; todo?: string; icon?: "github" | "play" }[];
  image?: { src: string; alt: string; width: number; height: number };
  imageTodo?: string;
  /** Columns from left to right. Nodes in the same column sit side by side in the system. */
  diagram: DiagramNode[][];
  /** Text of the button on the home page card that opens the project page. */
  pageLabel: string;
  page: {
    metaDescription: string;
    /** Picture for link previews, 1200 by 630, in /public. Falls back to the site's picture. */
    ogImage?: { src: string; alt: string };
    /** Full list for the project page. Falls back to `stack`. */
    stack?: string[];
    sections: Section[];
  };
};

export const projects: Project[] = [
  {
    slug: "dermixa",
    name: "Dermixa",
    summary: "AI skin-health triage platform, from an idea by Prof. Ghazanfar Latif.",
    context:
      "Research project at Thompson Rivers University, funded by a university grant. Prof. Latif gave me the opportunity to build it.",
    description:
      "Chat with an assistant, upload a photo of a skin concern, and get the closest matching conditions, how urgent it looks and what to do next. I built the backend and the deployment: a FastAPI and PostgreSQL service that runs deep-learning models in memory-capped Docker containers on a shared production server, with CI, backups and automatic rollback.",
    role: "Sole developer, backend and DevOps. I built the API, data layer, model serving, containers, CI and deployment.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions", "PyTorch", "React Native"],
    links: [],
    image: {
      src: "/dermixa-cover.jpg",
      alt: "Dermixa case study cover with the admin portal and two phone screens of the patient app, made with Prof. Ghazanfar Latif",
      width: 1280,
      height: 720,
    },
    diagram: [
      [
        { label: "Patient app", detail: "Expo, web and iPhone", kind: "client" },
        { label: "Admin portal", detail: "JavaScript, served at /admin", kind: "client" },
      ],
      [{ label: "nginx", detail: "Reverse proxy on the host", kind: "service" }],
      [{ label: "api", detail: "FastAPI, 512 MB", kind: "service" }],
      [
        { label: "inference", detail: "PyTorch and ONNX, 3.5 GB", kind: "service" },
        { label: "worker", detail: "Training, imports, benchmarks", kind: "service" },
      ],
      [{ label: "PostgreSQL", detail: "Data and job queue, 512 MB", kind: "data" }],
    ],
    pageLabel: "Read the case study",
    page: {
      metaDescription:
        "Dermixa is an AI skin-health triage platform, an idea of Prof. Ghazanfar Latif at Thompson Rivers University. Ahsan Habib Niloy was the developer: the FastAPI backend, the model serving and the deployment.",
      ogImage: {
        src: "/dermixa-social.jpg",
        alt: "Dermixa case study: an AI skin-health triage platform, built end to end as backend and DevOps, with the admin portal and the patient app",
      },
      stack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Alembic",
        "Docker",
        "Docker Compose",
        "GitHub Actions",
        "nginx",
        "PyTorch",
        "ONNX Runtime",
        "React Native",
        "Expo",
        "Claude API",
        "Linux",
        "Bash",
      ],
      sections: [
        {
          id: "overview",
          heading: "Overview",
          blocks: [
            {
              type: "lede",
              text: "Dermixa lets a person chat with an assistant, upload a photo of a skin concern, and get a plain-language result.",
            },
            {
              type: "figure",
              file: "dermixa/cover.jpg",
              alt: "Dermixa case study cover: an AI skin-health triage platform built end to end as backend and DevOps, shown with the admin portal and two phone screens of the patient app",
            },
            {
              type: "p",
              text: "The result lists the closest matching conditions, how urgent it looks and sensible next steps. It is built for triage and navigation, not diagnosis. A separate admin portal lets the research team upload, version, test and promote new AI models without touching code.",
            },
            {
              type: "facts",
              rows: [
                {
                  term: "Idea and research",
                  text: "Prof. Ghazanfar Latif, Thompson Rivers University. Dermixa is his idea, and he gave me the opportunity to build it.",
                },
                { term: "Funding", text: "A Thompson Rivers University grant." },
              ],
            },
            { type: "summary" },
            {
              type: "p",
              text: "The platform was designed to host Prof. Latif's published research on deep-learning skin lesion classification (hybrid CNN features, monkeypox, chickenpox and measles). The goal was a real, deployable system he could run on his own server, not a slide deck.",
            },
            {
              type: "p",
              text: "That is what makes it a backend and DevOps project rather than a demo. The hard parts were serving heavy models inside a fixed memory budget, keeping the system safely updatable by non-engineers, and shipping it to a shared production server.",
            },
            { type: "heading", text: "The problem" },
            {
              type: "items",
              items: [
                {
                  title: "Models change all the time",
                  text: "Researchers retrain constantly. Every new version had to be uploadable, testable and swappable by the professor himself, with no developer involved.",
                },
                {
                  title: "The server was shared and tight on memory",
                  text: "It had 22 GB of RAM, no swap, about 15 GB free and 20 other containers already running. One memory overshoot would get processes killed, including other people's apps.",
                },
                {
                  title: "The models are big",
                  text: "The main skin model is 1.66 GB and the others range from 0.3 to 1.6 GB. The plan called for dozens of small specialist models on top.",
                },
                {
                  title: "Health photos are sensitive",
                  text: "Uploads, consent and access control had to be designed in from the start, not added later.",
                },
              ],
            },
          ],
        },
        {
          id: "architecture",
          heading: "Architecture",
          blocks: [
            {
              type: "p",
              text: "Four containers built from two images, running as one Docker Compose project behind nginx. The API image has no PyTorch at all, so it stays small and starts fast. The ML image is shared by the inference service and the background worker.",
            },
            {
              type: "diagram",
              caption:
                "Four containers, about 5.5 GB of memory in total. A request travels from top to bottom. The worker takes its jobs from PostgreSQL instead of being called directly.",
            },
            { type: "heading", text: "The apps on top" },
            {
              type: "items",
              items: [
                {
                  title: "Patient app",
                  text: "React Native with Expo, exported to the web and served by the API container, plus an iPhone build. It has camera or upload, chat, history, account screens, and multiple chats with search.",
                },
                {
                  title: "Admin portal",
                  text: "A plain JavaScript single page served at /admin. It handles model upload and versioning, benchmark runs, a performance dashboard, user management with filters and content management. A built-in patient simulator lets the professor test every feature from one place.",
                },
              ],
            },
          ],
        },
        {
          id: "screens",
          heading: "Screens",
          blocks: [
            { type: "heading", text: "Patient app" },
            {
              type: "p",
              text: "The app opens on a chat. A person can ask a question, or start a skin check: a few quick questions, then two photos.",
            },
            {
              type: "gallery",
              layout: "strip",
              label: "Patient app screens, scroll sideways",
              images: [
                {
                  file: "dermixa/patient-home.jpg",
                  alt: "Patient app home screen with a greeting, a Check a spot card and three common questions",
                  caption: "Home. Ask a question, check a spot, or pick a common question.",
                },
                {
                  file: "dermixa/patient-chat.jpg",
                  alt: "Chat screen with a question about breaking out on the chin, the assistant's reply and buttons to start a skin check or keep chatting",
                  caption: "Chat. The assistant answers and offers to start a skin check.",
                },
                {
                  file: "dermixa/patient-skin-check.jpg",
                  alt: "Skin check screen asking how long the person has had it, then whether it itches, hurts, both or neither",
                  caption: "Skin check. Quick questions with tappable answers, before the photos.",
                },
                {
                  file: "dermixa/patient-explore.jpg",
                  alt: "Explore screen with topic filters and article cards on hormonal acne, wildfire smoke and a first skincare routine",
                  caption: "Explore. Short articles, grouped by topic.",
                },
              ],
            },
            { type: "heading", text: "Admin portal" },
            {
              type: "p",
              text: "The research team runs the app from here, without a developer: which models run and in what order, what the assistant asks, how urgent each condition starts, the red-flag rules and the care plans. Select a screen to open it full size.",
            },
            {
              type: "gallery",
              layout: "grid",
              zoom: true,
              label: "Admin portal screens",
              images: [
                {
                  file: "dermixa/admin-models.jpg",
                  alt: "Admin Models page showing the four-step analysis pipeline and a table with the DermFM-Zero screener model",
                  caption:
                    "Models. The analysis pipeline: photo checks, a broad screener, specialists in running order, then red-flag rules and a result level. Each step has a version picker.",
                },
                {
                  file: "dermixa/admin-questions.jpg",
                  alt: "Admin page listing five skin check questions beside a phone preview of the first question",
                  caption:
                    "Assistant and questions. The skin check questions in order, with a live preview of how question one looks on the phone.",
                },
                {
                  file: "dermixa/admin-conditions.jpg",
                  alt: "Admin Conditions page with counts at the top and a table of conditions such as acne and atopic eczema",
                  caption:
                    "Conditions. Each condition has a starting level, the model that covers it and its care plan.",
                },
                {
                  file: "dermixa/admin-red-flags.jpg",
                  alt: "Admin Red-flag rules page with a rule for emergency symptoms and two rules that raise a result to Orange, each with an on and off switch",
                  caption:
                    "Red-flag rules. These raise a result's level when certain answers come together. They can only raise a level, never lower it.",
                },
                {
                  file: "dermixa/admin-care-plans.jpg",
                  alt: "Admin Care plans table listing plan names, the conditions each is used for and a check-in time",
                  caption:
                    "Care plans. Self-care steps for each condition, and when the app checks in again.",
                },
              ],
            },
          ],
        },
        {
          id: "backend",
          heading: "Backend",
          blocks: [
            {
              type: "items",
              items: [
                {
                  title: "FastAPI service with 150+ endpoints",
                  text: "Patient, admin, content and training areas, typed end to end with Pydantic v2 schemas.",
                },
                {
                  title: "PostgreSQL 16 with SQLAlchemy 2 and Alembic migrations",
                  text: "The same code runs on SQLite for fast tests and PostgreSQL in production, and the test suite runs against both.",
                },
                {
                  title: "A job queue inside the database",
                  text: "Long jobs (model imports, benchmarks, Kaggle training runs) are rows in Postgres, picked up by a separate worker process. There is no Redis or broker to run and secure on a shared server, and jobs survive restarts.",
                },
                {
                  title: "A model registry with lifecycle states",
                  text: "Each model has versions, labels, preprocessing settings, thresholds and a status: shadow, live or off. Admins can run a new version in shadow next to the live one, compare results, then promote it.",
                },
                {
                  title: "A configurable specialist pipeline",
                  text: "After a broad screener runs, specialist models (acne severity, infection, allergic, viral and others) run conditionally based on the screener's top answer. The running order is a tree the admin edits by drag and drop, and the logic lives in pure functions shared by the API and the inference service.",
                },
                {
                  title: "Accounts and sign-in",
                  text: "Email sign-in with verification, Google sign-in, admin roles, pause and delete with recorded reasons, and consent-gated access so a doctor only sees a case the patient agreed to share.",
                },
                {
                  title: "A swappable AI assistant",
                  text: "The chat assistant uses the Claude API behind a small interface and falls back to scripted replies when no key is set, so the system still works offline and in tests.",
                },
                {
                  title: "Large uploads",
                  text: "Model files up to 3 GB stream to disk with size limits, and Keras and PyTorch uploads are converted to ONNX on import.",
                },
              ],
            },
          ],
        },
        {
          id: "serving",
          heading: "Model serving",
          blocks: [
            {
              type: "lede",
              text: "The most interesting problem was running the models inside a hard memory budget.",
            },
            {
              type: "items",
              items: [
                {
                  title: "Load on demand, evict the least recently used",
                  text: "Only the main screener stays loaded. Specialists load into a memory budget when needed and are evicted least recently used first, with an idle timeout. That lets 26 specialists live on a server that could never hold them all at once.",
                },
                {
                  title: "A small footprint",
                  text: "The inference container is capped at 3.5 GB, with CPU-only PyTorch (no GPU libraries in the image) and ONNX Runtime for the small models.",
                },
                {
                  title: "Measured, not guessed",
                  text: "I wrote a footprint test (make footprint) that adds 26 stand-in specialists, fires 200 skin checks while a benchmark runs, and records peak memory per container and disk used. The professor agreed to the resource numbers because they were measured.",
                },
                {
                  title: "No dead ends for the patient",
                  text: "A result never ends in a plain 'not sure'. Low-confidence cases show the closest conditions with a retake or doctor note. That was a product decision made with the professor.",
                },
              ],
            },
          ],
        },
        {
          id: "devops",
          heading: "DevOps",
          blocks: [
            {
              type: "facts",
              rows: [
                {
                  term: "Containers",
                  text: "Multi-stage Dockerfiles. The API image builds the web app in a Node stage, installs Python dependencies into a virtual environment, runs as a non-root user, has a health check, and brings the database schema up to date on start.",
                },
                {
                  term: "Compose",
                  text: "A production compose file with health checks, depends_on conditions and log rotation, bound to localhost only. Every service has hard memory and CPU limits because the host has no swap.",
                },
                {
                  term: "CI",
                  text: "GitHub Actions on every pull request: lint (ruff), 100+ tests on SQLite and on a PostgreSQL 16 service container, type check and lint of the web app, a Docker image build, compose validation, and a secret scan that fails the build if a key or .env file is committed.",
                },
                {
                  term: "Release",
                  text: "make release builds an upload pack with the images and a data pack. make dryrun installs that pack in a clean folder the way the server will, and tests it before anything is uploaded.",
                },
                {
                  term: "Deploy",
                  text: "deploy.sh is a one-command install or update. It loads the images, backs up the database and files first, starts Postgres, starts the stack, waits for health checks, and rolls back automatically to the previous version if the new one does not come up healthy.",
                },
                {
                  term: "Backups",
                  text: "backup.sh takes a pg_dump and a tarball of stored files every night through cron, keeps 14 days, and documents the restore command.",
                },
                {
                  term: "Reverse proxy",
                  text: "nginx on the host in front of one loopback port, with the upload size and response buffering settings that large model uploads and streamed chat replies need.",
                },
                {
                  term: "Environment",
                  text: "Built on Apple silicon for an amd64 server (Colima plus Rosetta). Secrets live only in the server's .env, never in git or in an image.",
                },
                {
                  term: "A shared host",
                  text: "A read-only server inspection script, a strict resource budget, its own Postgres container, and no pruning or touching of other projects' containers.",
                },
              ],
            },
            {
              type: "p",
              text: "The system is live on the professor's university server, behind HTTPS.",
            },
          ],
        },
        {
          id: "results",
          heading: "Numbers and decisions",
          blocks: [
            { type: "heading", text: "By the numbers" },
            {
              type: "facts",
              rows: [
                { term: "API endpoints", text: "150+" },
                { term: "Automated tests", text: "100+, run on SQLite and PostgreSQL in CI" },
                { term: "Containers", text: "4 (api, inference, worker, db)" },
                { term: "Memory ceiling", text: "About 5.5 GB on a 22 GB shared host with no swap" },
                { term: "Specialist models", text: "26 supported, loaded on demand" },
                { term: "Release pack", text: "About 555 MB, installed with one script" },
                { term: "Migrations", text: "Alembic, versioned" },
                { term: "Backups", text: "Nightly, kept for 14 days" },
              ],
            },
            { type: "heading", text: "Decisions and trade-offs" },
            {
              type: "items",
              items: [
                {
                  title: "Postgres as the queue instead of Redis or Celery",
                  text: "Fewer moving parts on a server I do not own, and good enough for the load.",
                },
                {
                  title: "Separate api and inference containers",
                  text: "The API stays tiny and restarts in seconds. Heavy PyTorch lives in its own container with its own memory cap, so a model problem cannot take the API down.",
                },
                {
                  title: "Load on demand instead of buying more RAM",
                  text: "I measured first, then agreed the numbers with the server owner.",
                },
                {
                  title: "Build and test locally, upload a pack, never build on the shared server",
                  text: "Its Docker already held 95 GB of build cache that was not mine to touch.",
                },
                {
                  title: "Add sign-in and security work in phases",
                  text: "I kept the first release tight, then added accounts, Google sign-in and consent gating in later phases.",
                },
                {
                  title: "Rollback before features",
                  text: "The deploy script health-checks and reverts on failure, because the person running it is a researcher, not an ops engineer.",
                },
              ],
            },
            { type: "heading", text: "What I would do next" },
            {
              type: "list",
              items: [
                "Push images to a registry from CI and have the server pull a promoted tag. CI currently validates but does not publish.",
                "Add metrics and alerting (Prometheus and Grafana) and structured logs.",
                "Build doctor and hospital portals with appointment requests, once the pilot scope is approved.",
                "Fine-tune a 26-class screener on doctor-labelled app photos.",
                "Encrypt stored health photos at rest.",
              ],
            },
            {
              type: "note",
              text: "Dermixa is the idea and the research of Prof. Ghazanfar Latif at Thompson Rivers University. He gave me the opportunity to build it and supervised the project. Developed by Ahsan Habib Niloy, with funding from a university grant.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "packpass",
    name: "PackPass",
    summary: "Campus events and ticketing where no seat is ever sold twice.",
    context: "Working prototype, now being rebuilt as a production-style system",
    description:
      "Students find events on a map of the campus, pick a specific seat, pay through a simulated checkout and get a QR ticket. Clubs sell tickets, door staff check people in with a phone, and university staff approve clubs and events. The database guarantees the seat: in a test, 200 buyers race for 10 seats and exactly 10 win, with no double bookings.",
    role: "Solo. I did the product planning, UX and UI design, database, backend, frontend and the cloud and DevOps plan.",
    stack: ["PHP", "MySQL", "JavaScript"],
    links: [
      { label: "Code", icon: "github", href: "https://github.com/ahsan-niloy/packpass" },
      { label: "Live demo", todo: "[TODO: live demo link]" },
    ],
    image: {
      src: "/packpass-cover.jpg",
      alt: "PackPass case study cover: an event list beside the campus map, a ticket with a QR code and the door scanner on a phone",
      width: 1280,
      height: 720,
    },
    diagram: [
      [{ label: "Browser", detail: "JavaScript", kind: "client" }],
      [{ label: "Web server", detail: "PHP", kind: "service" }],
      [{ label: "Database", detail: "MySQL", kind: "data" }],
    ],
    pageLabel: "Read the case study",
    page: {
      metaDescription:
        "PackPass is a campus events and ticketing app where no seat is ever sold twice, enforced in the database. Ahsan Habib Niloy planned, designed and built it, from the seat locking to the cloud and CI/CD plan.",
      ogImage: {
        src: "/packpass-social.jpg",
        alt: "PackPass case study: campus events and ticketing where no seat is ever sold twice",
      },
      stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      sections: [
        {
          id: "overview",
          heading: "Overview",
          blocks: [
            {
              type: "lede",
              text: "PackPass is a mobile-first web app for campus events and ticketing, built so that no seat is ever sold twice.",
            },
            {
              type: "figure",
              file: "packpass/cover.jpg",
              alt: "PackPass case study cover: an event list beside the campus map, a ticket with a QR code and the door scanner on a phone",
            },
            {
              type: "p",
              text: "Students find events on a map of the campus, pick a specific seat, pay through a simulated checkout and get a QR ticket. Clubs run their own pages and sell tickets, door staff check people in with a phone, and university staff approve clubs and events.",
            },
            {
              type: "p",
              text: "The interesting part is the guarantee behind the screens. When hundreds of students press Buy the second tickets open, no seat is sold twice, and the database enforces that, not the browser.",
            },
            {
              type: "facts",
              rows: [
                {
                  term: "Prototype",
                  text: "Working end to end, with 15 core screens plus club tools and an admin console.",
                },
                {
                  term: "Rebuild",
                  text: "In progress, as a production-style system: React, Vite, a PHP 8 REST API, MySQL 8, Docker, GitHub Actions, AWS (ECS Fargate, RDS, S3, CloudFront) and Terraform. The React frontend, the AWS infrastructure and the pipeline are still to finish.",
                },
              ],
            },
            { type: "summary" },
            {
              type: "p",
              text: "I planned it the way a product team would: a written plan with scope, roles, risks and go or no-go gates, a design system before any page, the hardest engineering problem designed first, and a deployment pipeline planned alongside the code instead of after it.",
            },
          ],
        },
        {
          id: "problem",
          heading: "The problem and the users",
          blocks: [
            {
              type: "p",
              text: "Campus events are announced on posters, Instagram, Moodle and email, and tickets are handled with Google Forms, third-party sites or paper lists. That causes four real problems:",
            },
            {
              type: "list",
              items: [
                "Organizers cannot cap capacity reliably.",
                "Popular events get oversold or double-booked when many people register at once.",
                "Door check-in is slow and easy to cheat, because a screenshot can be reused.",
                "Students have no single place to see what is on, where, and whether it is free.",
              ],
            },
            { type: "heading", text: "Goals" },
            {
              type: "list",
              items: [
                "One campus calendar that students can browse, search and filter, with a map as the home screen.",
                "Reserved seating that never sells the same seat twice, even under a rush.",
                "Instant QR tickets, email confirmations and phone-based check-in that blocks reused tickets.",
                "Dashboards so organizers see sales and attendance, and admins control what gets published.",
              ],
            },
            { type: "heading", text: "Who uses it" },
            {
              type: "facts",
              rows: [
                { term: "Guest", text: "Anyone not signed in. Can browse and search published events." },
                {
                  term: "Student",
                  text: "Any registered user. Can reserve seats, check out, view QR tickets, cancel and save events.",
                },
                {
                  term: "Club owner, organizer, door staff",
                  text: "People inside a club. Owners edit the club and manage members. Organizers create events and see sales. Door staff scan tickets only.",
                },
                {
                  term: "Admin",
                  text: "University events staff. Verify clubs, approve events, manage users, venues and buildings, and read reports and the audit log.",
                },
              ],
            },
            {
              type: "p",
              text: "One rule shaped the data model: only verified clubs can charge for tickets. Individuals and unverified clubs can host free events, and an admin approves every event before it goes public.",
            },
          ],
        },
        {
          id: "planning",
          heading: "How I planned it",
          blocks: [
            {
              type: "p",
              text: "I wrote a single plan document first and treated it as the source of truth for every later decision.",
            },
            {
              type: "items",
              items: [
                {
                  title: "Scope as a list of screens",
                  text: "34 screens, each with its states (loading, empty, error), so nothing was a surprise during the build.",
                },
                {
                  title: "Risk first",
                  text: "Seat locking and concurrency were designed on paper, with the exact SQL and a pass condition, before any interface existed.",
                },
                {
                  title: "Ordered phases with gates",
                  text: "Requirements, then schema and API skeleton, then accounts and discovery, then seats and checkout, then tickets and check-in, then dashboards and hardening. Each gate was a go or no-go check.",
                },
                {
                  title: "A decision log",
                  text: "Every real choice (stack, map approach, payment simulation, who can charge) was written down with the reason, so I could change one without reopening the rest.",
                },
                {
                  title: "Hand-off rules",
                  text: "Design tokens live in one stylesheet, class names describe components, and each repeated item is built from one template. That keeps the design portable between a prototype and the final build.",
                },
              ],
            },
          ],
        },
        {
          id: "design",
          heading: "Product and design",
          blocks: [
            {
              type: "p",
              text: "I designed mobile first at 390px wide, then scaled up to desktop. The visual direction is called Sunbeam: a warm yellow, a pink highlight for saves, live and free badges, and one geometric typeface, Outfit. Shapes are large and rounded, and the one signature motif is the notched ticket edge, used only on tickets.",
            },
            {
              type: "p",
              text: "The design system has three token layers (primitive, semantic and component), so a colour or radius changes in one place. Components read tokens only, with no raw colour values.",
            },
            {
              type: "p",
              text: "The map is the home screen. I traced the real TRU Kamloops campus map into an isometric SVG: 41 numbered buildings, parking lots by type, roads, fields and trees. Event pins sit on the building where the event happens, and organizers pick a venue by dragging a pin.",
            },
            { type: "heading", text: "On a phone" },
            {
              type: "p",
              text: "The student and door-staff journey, from finding an event to the door scanner. Every screen here is from the working prototype.",
            },
            {
              type: "gallery",
              layout: "strip",
              label: "Phone screens, scroll sideways",
              images: [
                {
                  file: "packpass/m-home.jpg",
                  alt: "Phone home screen with a search bar, category chips, the campus map with event pins and a list of events happening now",
                  caption: "Explore. Campus map with live event pins and a draggable list.",
                },
                {
                  file: "packpass/m-event.jpg",
                  alt: "Phone event page with a lantern illustration, the date and place, spots left and a Get tickets bar",
                  caption: "Event. Photo, details, live spots left and a sticky ticket bar.",
                },
                {
                  file: "packpass/m-seats.jpg",
                  alt: "Phone seat map with a stage at the top, rows A to H and a Continue button",
                  caption: "Pick seats. A real seat map. Seats are held for 10 minutes once you continue.",
                },
                {
                  file: "packpass/m-ticket.jpg",
                  alt: "Phone confirmation screen that says You are going, with a yellow ticket showing a QR code",
                  caption: "Ticket. A QR code and a backup code, issued after checkout.",
                },
                {
                  file: "packpass/m-scanner-valid.jpg",
                  alt: "Door scanner screen in green that says Valid, with the check-in count and a ticket code field",
                  caption: "Check in. Staff scan at the door, and the first scan turns green.",
                },
                {
                  file: "packpass/m-scanner-used.jpg",
                  alt: "Door scanner screen in pink that says Already used, with who admitted the ticket",
                  caption: "Reuse blocked. A second scan is refused and shows who admitted it.",
                },
              ],
            },
            { type: "heading", text: "On a desktop" },
            {
              type: "gallery",
              layout: "grid",
              zoom: true,
              label: "Desktop screens",
              images: [
                {
                  file: "packpass/home-desktop.jpg",
                  alt: "Home page with category filters, a list of event cards and the campus map",
                  caption: "Home. The event list beside the campus map.",
                },
                {
                  file: "packpass/event-desktop.jpg",
                  alt: "Event page for a cultural night with a Get tickets card that asks the visitor to log in",
                  caption: "Event page. Details, spots left and the ticket card.",
                },
                {
                  file: "packpass/seat-map.jpg",
                  alt: "Seat map with rows A to H, a stage, a price legend and a summary of two chosen seats with the total",
                  caption: "Seat map. A live price summary and a ten minute hold.",
                },
                {
                  file: "packpass/checkout.jpg",
                  alt: "Checkout with a contact email, a test mode payment form and an order summary with a hold timer",
                  caption: "Checkout. Payments are simulated, with a test card and a hold timer.",
                },
                {
                  file: "packpass/tickets-confirmation.jpg",
                  alt: "Confirmation page that says You are going, with a yellow ticket and a QR code",
                  caption: "Confirmation. The ticket arrives straight away, and is emailed too.",
                },
                {
                  file: "packpass/clubs.jpg",
                  alt: "Clubs page with category filters and seven verified clubs",
                  caption: "Clubs. Seven verified clubs, each with its own page.",
                },
              ],
            },
            { type: "heading", text: "Clubs and admins" },
            {
              type: "p",
              text: "Clubs and admins get their own consoles. Club owners see tickets sold, places left, revenue and check-ins, with a sales chart and an event table. University staff get a review queue for clubs and events, reports, users and venues, an audit log, and a building editor for the map. Select a screen to open it full size.",
            },
            {
              type: "gallery",
              layout: "grid",
              zoom: true,
              label: "Club and admin screens",
              images: [
                {
                  file: "packpass/club-dashboard.jpg",
                  alt: "Club dashboard with tickets sold, places left, revenue, a chart of tickets sold per day and a table of the club's events",
                  caption: "Club dashboard. A sales chart and an event table.",
                },
                {
                  file: "packpass/admin-overview.jpg",
                  alt: "Admin console with a review queue of clubs and events, a sales chart and recent activity",
                  caption: "Admin console. The review queue and recent activity.",
                },
                {
                  file: "packpass/admin-map-editor.jpg",
                  alt: "Admin building and map editor with the campus map and a form for the selected building",
                  caption:
                    "Building and map editor. Choose a building on the map, then set its rooms and capacity and whether organizers can pick it as a venue.",
                },
              ],
            },
          ],
        },
        {
          id: "seats",
          heading: "Never selling a seat twice",
          blocks: [
            {
              type: "lede",
              text: "This is the part I would talk about in an interview.",
            },
            {
              type: "p",
              text: "Every seat for an event is one row in the database. Holding or buying a seat runs inside a transaction at the serializable isolation level, and the seat rows are locked while it runs:",
            },
            {
              type: "code",
              label: "SQL that holds two seats inside a locking transaction",
              text: `SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;
SELECT id, status FROM event_seats
 WHERE event_id = ? AND seat_id IN (?, ?)
 ORDER BY seat_id
 FOR UPDATE;
-- abort if any row is not 'available'
UPDATE event_seats
   SET status = 'held', held_by = ?, hold_expires_at = NOW() + INTERVAL 10 MINUTE
 WHERE event_id = ? AND seat_id IN (?, ?);
COMMIT;`,
            },
            { type: "heading", text: "What makes it hold up under load" },
            {
              type: "items",
              items: [
                {
                  title: "Row locks",
                  text: "A second buyer for the same seat waits on the lock, then sees it is taken.",
                },
                {
                  title: "Ordered locking",
                  text: "Seats are always locked in ascending id order, so two buyers can never wait on each other in a circle.",
                },
                {
                  title: "Short timeouts",
                  text: "A lock wait gives up in seconds with a clear \"seat just taken\" message instead of hanging.",
                },
                {
                  title: "Deadlock retry",
                  text: "If MySQL still reports a deadlock, the transaction is retried automatically.",
                },
                {
                  title: "Database work only inside the transaction",
                  text: "Emails are sent after commit, so a slow mail server can never hold a seat lock.",
                },
                {
                  title: "Ten minute holds",
                  text: "A visible countdown, automatic release of expired holds, and checkout rejects any hold past its expiry.",
                },
                {
                  title: "A last line of defence",
                  text: "A unique key on event and seat for issued tickets, and money stored as DECIMAL.",
                },
                {
                  title: "Check-in is one atomic update",
                  text: "The update only succeeds while the ticket is still valid, so only the first scan wins, and a second scan shows when and by whom it was used.",
                },
              ],
            },
            { type: "heading", text: "How I proved it" },
            {
              type: "p",
              text: "A test script sends 200 buyers at 10 seats at the same moment. The pass condition is exactly 10 winners, zero double-booked seats and every losing request answered within 5 seconds. In the prototype it passes. In the rebuild it will run in CI against a real MySQL container, and a merge will be blocked if it fails.",
            },
          ],
        },
        {
          id: "architecture",
          heading: "Architecture and stack",
          blocks: [
            {
              type: "p",
              text: "The prototype runs on PHP and MySQL with plain JavaScript. The production plan is a classic three-tier design: the React app never touches the database, and the PHP API owns every transaction.",
            },
            {
              type: "figure",
              file: "packpass/system-architecture.png",
              zoom: true,
              alt: "Diagram of the planned AWS architecture: CloudFront in front of an S3 bucket for the React app and a load balancer, an ECS Fargate PHP API, an RDS MySQL database, and S3, SES, Secrets Manager and CloudWatch alongside, with GitHub Actions and ECR deploying into it",
              caption:
                "The planned production architecture on AWS, defined in Terraform. Solid arrows are request paths. Dashed arrows are supporting services and deployment. Select it to open it full size.",
            },
            { type: "heading", text: "The planned stack" },
            {
              type: "facts",
              rows: [
                {
                  term: "Frontend",
                  text: "React with Vite and React Router, and mobile-first CSS with custom properties. Fast builds, a real component model, and the seat map as inline SVG so every seat is a clickable element.",
                },
                {
                  term: "API",
                  text: "A PHP 8 REST API on my own MVC structure, with one front controller. Small, fast, and every request path is explicit.",
                },
                {
                  term: "Database",
                  text: "MySQL 8 (InnoDB) through PDO prepared statements. It needs real row locking and serializable transactions.",
                },
                {
                  term: "Containers",
                  text: "Docker, multi-stage images, and Docker Compose for local development. The same image from laptop to production.",
                },
                {
                  term: "Cloud",
                  text: "AWS: ECS Fargate, RDS MySQL, S3, CloudFront, SES, Secrets Manager and CloudWatch. Managed pieces, so the focus stays on the app.",
                },
                {
                  term: "Infrastructure as code",
                  text: "Terraform, with one state per environment. Every resource is reviewed in a pull request.",
                },
                {
                  term: "CI/CD",
                  text: "GitHub Actions with OIDC to AWS, so there are no long-lived cloud keys anywhere.",
                },
                {
                  term: "Quality",
                  text: "PHPUnit, Vitest, PHPStan, ESLint, a Postman collection and a concurrency load test. Tests at every level, including the one that matters most.",
                },
                {
                  term: "Tooling",
                  text: "Git and GitHub with pull-request review, so every change is reviewed before it merges.",
                },
              ],
            },
          ],
        },
        {
          id: "devops",
          heading: "CI/CD and cloud",
          blocks: [
            {
              type: "p",
              text: "The pipeline is part of the plan, not an afterthought. It is the pipeline I am building for the rebuild, and it is not finished yet. Every pull request is tested the same way, and every merge ships the same way.",
            },
            {
              type: "figure",
              file: "packpass/cicd-pipeline.png",
              zoom: true,
              alt: "Diagram of the planned GitHub Actions pipeline: five checks on every pull request, then on merge to main push images, deploy staging, smoke tests, one click approval, deploy production, and verify or roll back",
              caption: "The planned CI/CD pipeline. Select it to open it full size.",
            },
            {
              type: "items",
              items: [
                {
                  title: "On every pull request",
                  text: "Lint and static analysis, unit tests, integration tests against a real MySQL service container (including the seat-locking concurrency test), a Docker build with a vulnerability scan and a secret scan, and a Terraform plan posted back on the pull request. Branch protection requires all checks green and a review.",
                },
                {
                  title: "On merge to main",
                  text: "Push the image to ECR, deploy to staging, run smoke tests (log in, hold, buy, scan), wait for one approval click, deploy the same image to production with an ECS circuit breaker, then verify with health checks and roll back automatically if alarms fire.",
                },
              ],
            },
            { type: "heading", text: "Principles I am building around" },
            {
              type: "items",
              items: [
                {
                  title: "No long-lived keys",
                  text: "GitHub assumes an AWS role through OIDC for each job. Plan and apply use separate roles with least privilege.",
                },
                {
                  title: "Build once, promote by tag",
                  text: "The image that passed staging is the image that reaches production. Configuration and secrets come from the environment and Secrets Manager, never from the image.",
                },
                {
                  title: "Everything in Terraform",
                  text: "Network, database, service, CDN and alarms. A new environment is a variable file, not a weekend.",
                },
                {
                  title: "Private by default",
                  text: "The API and database sit in private subnets. Only the load balancer and CloudFront face the internet.",
                },
                {
                  title: "Observable releases",
                  text: "CloudWatch alarms on errors, latency and 5xx watch each deploy, and a bad release rolls itself back.",
                },
                {
                  title: "Cost-aware",
                  text: "Small Fargate tasks, a single small RDS instance for staging, and budget alerts.",
                },
              ],
            },
          ],
        },
        {
          id: "quality",
          heading: "Security and testing",
          blocks: [
            {
              type: "p",
              text: "Security was a requirement from the first page of the plan, because real students would use it.",
            },
            {
              type: "list",
              items: [
                "Passwords hashed with strong rules, and email confirmation before buying or creating events.",
                "Login lockout after repeated failures, one-time password reset links, and rate limits on every form.",
                "Session cookies with HttpOnly, SameSite and Secure flags, plus an idle timeout.",
                "A CSRF token on every state-changing request.",
                "Server-side role and ownership checks on every endpoint, tested for each club and event: a club member can only touch their own club's events.",
                "Prepared statements only, escaped output, and a Content Security Policy.",
                "Uploaded photos are checked and redrawn, and stored outside the web root.",
                "A per-person ticket limit, no card data stored, and an audit log of every admin action.",
              ],
            },
            { type: "heading", text: "Testing and quality" },
            {
              type: "list",
              items: [
                "A smoke suite of about 300 checks that drives the real pages as every kind of user, including attempts that must be refused (for example, a club owner opening another club's dashboard).",
                "The concurrency test described above.",
                "Every page has designed loading, empty and error states.",
                "Accessibility basics throughout: labelled form fields, visible focus rings, and seat buttons that announce themselves to screen readers (for example \"Row A, seat 1, $15\").",
              ],
            },
          ],
        },
        {
          id: "results",
          heading: "Numbers and decisions",
          blocks: [
            { type: "heading", text: "By the numbers" },
            {
              type: "facts",
              rows: [
                { term: "Screens planned and designed", text: "34" },
                { term: "Database tables", text: "19, each with an id, timestamp and creator" },
                {
                  term: "Roles",
                  text: "Guest, student, three club roles and admin, all enforced on the server",
                },
                { term: "Campus buildings traced", text: "41" },
                { term: "Automated checks in the smoke suite", text: "About 300" },
                { term: "Concurrency test", text: "200 buyers, 10 seats, zero double bookings" },
                { term: "Seat hold", text: "10 minutes, released automatically" },
              ],
            },
            { type: "heading", text: "Decisions and trade-offs" },
            {
              type: "items",
              items: [
                {
                  title: "Lock rows in the database instead of queueing in the app",
                  text: "The database is already the single source of truth, so the guarantee lives next to the data and survives app restarts and scaling out.",
                },
                {
                  title: "Simulated payments",
                  text: "Checkout is a realistic flow with approve and decline cases and no card data stored. A payment provider can slot in behind the same interface later.",
                },
                {
                  title: "Admin approval before publishing",
                  text: "Slower for organizers, but it keeps scams and spam off a campus-wide channel.",
                },
                {
                  title: "Only verified clubs can charge",
                  text: "One rule that removed a whole class of abuse.",
                },
                {
                  title: "An illustrated map, not a map service",
                  text: "Full control of the look, no third-party key, and every building id matches the database.",
                },
                {
                  title: "The same image through every environment",
                  text: "Fewer \"works on staging\" surprises.",
                },
                {
                  title: "Plan before code",
                  text: "The written plan and decision log meant I could change the stack or a screen without losing track of why anything existed.",
                },
              ],
            },
            { type: "heading", text: "What I would do next" },
            {
              type: "list",
              items: [
                "Finish the production rebuild: the React frontend against the PHP API, then the Terraform modules and the full pipeline above.",
                "Add Stripe in test mode behind the existing checkout interface.",
                "Waitlists when an event sells out, and reminder emails 24 hours before an event.",
                "Two-step login for organizers and admins.",
                "A heat layer on the map showing activity by building.",
                "Metrics dashboards and alerting, and load testing at higher concurrency on the AWS stack.",
              ],
            },
            {
              type: "note",
              text: "Screens are from the working prototype. The diagrams show the production plan.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "skinsense",
    name: "SkinSense Pro",
    summary: "AI-powered skincare app that scans barcodes and scores products for your skin.",
    context: "Mobile development course, Fall 2024",
    description:
      "The app works out your skin type from what you tell it about your skin, and the AI builds a skincare routine plan from that. Scan the barcode of any cosmetic product and it lists every ingredient, then the AI judges those ingredients for your skin type and scores whether the product is worth buying. Firebase handles sign-in and data.",
    role: "Lead developer. I built the Android app in Java, set up Firebase with user sign-in, and built the barcode scanning.",
    stack: ["Java", "Android", "Firebase", "GPT-4"],
    links: [
      { label: "Demo video", icon: "play", href: "https://youtube.com/shorts/x9dly2Enjko" },
      { label: "Code", icon: "github", href: "https://github.com/ahsan-niloy/SkinSensePro" },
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
        { label: "Open product database", detail: "Ingredient lists", kind: "data" },
        { label: "AI", detail: "Routine plan and ingredient score", kind: "service" },
      ],
    ],
    pageLabel: "Project details",
    page: {
      metaDescription:
        "SkinSense Pro is an AI-powered Android skincare app. It works out your skin type, builds a routine plan and scans product barcodes to score ingredients for your skin. Ahsan Habib Niloy was the lead developer.",
      stack: ["Java", "XML", "Figma", "Android", "Firebase"],
      sections: [
        {
          id: "overview",
          heading: "Overview",
          blocks: [
            {
              type: "lede",
              text: "SkinSense Pro is an AI-powered Android app that helps you find cosmetic products that suit your skin.",
            },
            {
              type: "p",
              text: "With thousands of products on the market, choosing the right one can feel overwhelming. SkinSense Pro answers the question before you buy: scan a product's barcode and the app shows what is in it, whether those ingredients are good for your skin, and a score for how worth buying it is.",
            },
            { type: "summary" },
            {
              type: "video",
              href: "https://youtube.com/shorts/x9dly2Enjko",
              label: "Watch the demo video",
              image: { src: "/skinsense-cover.jpg", width: 800, height: 533 },
            },
          ],
        },
        {
          id: "how-it-works",
          heading: "How it works",
          blocks: [
            {
              type: "items",
              items: [
                {
                  title: "It learns your skin type",
                  text: "The app starts with what you tell it about your skin: how dry it is, and how it reacts to certain ingredients and to its environment. From that it works out your skin type.",
                },
                {
                  title: "It builds a routine for you",
                  text: "Based on your skin type, the AI creates a skincare routine plan.",
                },
                {
                  title: "It reads any product's ingredients",
                  text: "The biggest feature. Point the camera at the barcode of any cosmetic product and the app lists every ingredient in it. The ingredient lists come from an open product database.",
                },
                {
                  title: "It scores the product for you",
                  text: "The AI checks those ingredients against your skin type, decides whether they are good for your skin or not, and gives the product a score that tells you if it is worth buying.",
                },
                {
                  title: "It remembers what you find",
                  text: "Log in to a personal home page with the latest deals and promotions, and browse by category: body care, hair care, makeup and skincare. Tap any product to learn more. Save favourites to the Liked list, and every product you scan is added to your Scanned items, so you can come back to them any time.",
                },
              ],
            },
          ],
        },
        {
          id: "what-i-did",
          heading: "What I did",
          blocks: [
            {
              type: "p",
              text: "I was the lead developer on this app, which is written in Java for Android. I also led its design, so the interface is clear and easy to use.",
            },
            {
              type: "list",
              items: [
                "Set up Firebase as the backend that stores the app's data.",
                "Built user sign-up and sign-in, so access to an account is secure.",
                "Built the barcode scanning, so pointing the camera at a barcode opens that product's details.",
              ],
            },
          ],
        },
        {
          id: "screens",
          heading: "Screens",
          blocks: [
            {
              type: "gallery",
              layout: "strip",
              label: "App screens, scroll sideways",
              images: [
                {
                  file: "skinsencepro/splash-screen.jpg",
                  alt: "Splash screen with the SkinSense Pro logo",
                  caption: "Splash",
                },
                { file: "skinsencepro/login.jpg", alt: "Log in screen with email and password fields", caption: "Log in" },
                {
                  file: "skinsencepro/signup.jpg",
                  alt: "Sign up screen with name, email and password fields",
                  caption: "Sign up",
                },
                {
                  file: "skinsencepro/skintype.jpg",
                  alt: "Choose your skin type: normal, dry, oily, combination or sensitive",
                  caption: "Skin type",
                },
                {
                  file: "skinsencepro/home.jpg",
                  alt: "Home screen with a search bar and a feed of featured products",
                  caption: "Home",
                },
                {
                  file: "skinsencepro/camera.jpg",
                  alt: "Camera pointed at the barcode on a moisturiser tube, with the matched product shown below",
                  caption: "Scan",
                },
                {
                  file: "skinsencepro/product-page.jpg",
                  alt: "Product page with a price range, a Get Product button and ingredients grouped by risk level",
                  caption: "Product",
                },
                {
                  file: "skinsencepro/suggestions.jpg",
                  alt: "Suggestions screen with a grid of recommended products",
                  caption: "Suggestions",
                },
                {
                  file: "skinsencepro/liked.jpg",
                  alt: "Lists of liked items and scanned items",
                  caption: "Liked and scanned",
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "siteguardian",
    name: "SiteGuardian",
    summary: "Construction site safety system.",
    context: "Acres Industry Innovation Competition, Fall 2024",
    description:
      "A sensor device detects fire, toxic gas, extreme temperatures and panic alerts, and a web dashboard shows them to the site team in real time.",
    role: "Back-end development, including connecting the back end to the Arduino hardware.",
    stack: ["JavaScript", "Firebase", "Arduino"],
    links: [
      {
        label: "Demo video",
        icon: "play",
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
    pageLabel: "Project details",
    page: {
      metaDescription:
        "SiteGuardian is a construction site safety system with an Arduino sensor device and a real-time web dashboard. Ahsan Habib Niloy built the back end and connected it to the hardware.",
      stack: [
        "JavaScript",
        "HTML",
        "CSS",
        "C++",
        "Python",
        "Firebase",
        "Arduino",
        "MQ9 gas sensors",
        "DHT11 temperature sensors",
      ],
      sections: [
        {
          id: "overview",
          heading: "Overview",
          blocks: [
            {
              type: "lede",
              text: "SiteGuardian is a safety system for construction sites that pairs a sensor device with a web dashboard.",
            },
            {
              type: "p",
              text: "The device detects fire, toxic gases, extreme temperatures and panic situations. It sends its readings to Firebase, and the dashboard shows alerts to the site team in real time so they can act straight away. The device is built from an Arduino, MQ9 gas sensors and DHT11 temperature sensors.",
            },
            { type: "summary" },
            {
              type: "video",
              href: "https://www.youtube.com/watch?v=Pgs2mwteLsQ",
              label: "Watch the demo video",
              image: { src: "/sitegurdian-cover.jpg", width: 800, height: 533 },
            },
            { type: "diagram" },
          ],
        },
        {
          id: "what-i-did",
          heading: "What I did",
          blocks: [
            {
              type: "p",
              text: "I worked on the back end and on connecting it to the hardware.",
            },
            {
              type: "list",
              items: [
                "Set up Firebase Realtime Database and Authentication, so updates arrive in real time and access stays secure.",
                "Connected the physical device to the platform. Using the Arduino IDE and Python, I processed the sensor data and sent alarms to Firebase, so every alarm arrives accurately.",
              ],
            },
          ],
        },
        {
          id: "dashboard",
          heading: "The dashboard",
          blocks: [
            {
              type: "p",
              text: "Administrators and managers sign in to the dashboard. They can see every device, filter the list by location and manager, open a device to read its alarm history, and assign managers and workers to devices. A serious alarm, such as a high temperature reading, fills the screen.",
            },
            {
              type: "gallery",
              layout: "grid",
              label: "Dashboard screens",
              images: [
                {
                  file: "sitegardian/sg-2.jpg",
                  alt: "Dashboard welcome screen with a table of devices, their managers and active or inactive status",
                  caption: "Device list",
                },
                {
                  file: "sitegardian/sg-1.jpg",
                  alt: "Device details pop-up with the assigned worker, manager, location, status and an alarm history list",
                  caption: "Device details and alarm history",
                },
                {
                  file: "sitegardian/sg-3.jpg",
                  alt: "Assign Manager and Assign Worker forms",
                  caption: "Assign managers and workers",
                },
                {
                  file: "sitegardian/sg-4.jpg",
                  alt: "Full-screen red alert reading High temperature, with the device number and assigned worker",
                  caption: "High temperature alarm",
                },
                {
                  file: "sitegardian/sg-6.jpg",
                  alt: "Login screen with a photo of a construction structure beside the form",
                  caption: "Log in",
                },
                {
                  file: "sitegardian/sg-5.jpg",
                  alt: "Create an account form with fields for name, email, password, admin key and user type",
                  caption: "Create an account",
                },
              ],
            },
          ],
        },
      ],
    },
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
  projects: "Projects",
  role: "My part",
  stack: "Built with",
  diagram: "How it fits together",
  tools: "Tools I work with",
  context: "Context",
  lightMode: "Light mode",
  darkMode: "Dark mode",
  backToProjects: "Back to projects",
  onThisPage: "On this page",
  nextProject: "Next project",
  forProject: "for",
  projectContact: "Questions about this project? Email is the quickest way to reach me.",
  playVideo: "opens YouTube in a new tab",
  fullSize: "full size, opens in a new tab",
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
      note: "Roomy serif layout in black and white, dark by default with a light mode.",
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
