// Central place for every real fact on the site. Edit here, not in the
// page components, whenever something changes (a new role, a new book,
// a filled-in placeholder).

export const nav = [
  { to: "/", label: "home" },
  { to: "/about", label: "about" },
  { to: "/work", label: "work" },
  { to: "/projects", label: "projects" },
];

export const hero = {
  greeting: "hi! i'm kashmala ♥",
  tagline: "crafting ideas. building tools. creating impact.",
  bullets: [
    "computer science @ TMU, class of 2027",
    "data engineer, content and growth, always mid-chapter",
  ],
  primaryButton: {
    label: "get in touch",
    href: "mailto:kashmalaa.fareed@gmail.com",
  },
  secondaryButton: { label: "read my story", to: "/about" },
  // TODO: swap in whatever you're actually reading right now
  currentlyReading: "a classic novel or a fantasy book",
};

export const contact = {
  email: "kashmalaa.fareed@gmail.com",
  linkedin: {
    label: "linkedin",
    url: "https://www.linkedin.com/in/kashmala-fareed2900",
  },
  github: {
    label: "github",
    url: "https://github.com/kashu0404",
  },
};

// Your own invented reading tracker from the old site — kept because it's
// a genuinely nice touch. Update the numbers as they change.
export const readingStat = {
  read: 50,
  goal: 85,
};

export const resumeUrl = "/Kashmala_Fareed.pdf";

// The stuff that's actually true about a day in your life, not just the
// resume version. Shows up as the little icon row on the home page.
export const interests = [
  { key: "books", label: "books", icon: "book", chip: "blue" },
  { key: "coffee", label: "coffee", icon: "coffee", chip: "brown" },
  { key: "content", label: "content", icon: "camera", chip: "green" },
  { key: "code", label: "code", icon: "code", chip: "gray" },
  { key: "data", label: "data", icon: "chart", chip: "blue" },
];

// Work experience, in the order your resume already uses.
export const work = [
  {
    org: "Ontario Government",
    sub: "Ministry of Public and Business Service Delivery and Procurement",
    role: "Data Analyst Intern",
    when: "Summer 2026",
    tag: "blue",
    description:
      "Applied data analysis, reporting, and visualization skills to support business and technical decision-making. Returning for part-time.",
    skills: ["databricks", "dbt", "etl pipelines", "power bi", "azure devops"],
  },
  {
    org: "Notion",
    role: "Notion Campus Leader",
    when: "2026 to 2027",
    tag: "gray",
    description:
      "Bringing Notion to campus through content, events and community building.",
    skills: ["content creation", "community"],
  },
  {
    org: "TechNisaHacks",
    role: "Marketing & Growth Lead",
    when: "04-2026 to 08-2026",
    tag: "green",
    description:
      "Leading marketing and growth efforts for a hackathon community: outreach, content strategy, engagement, and brand visibility.",
    skills: ["growth", "content strategy", "community"],
  },
  {
    org: "TMU BYTE",
    role: "Backend Engineer",
    when: "03-2026 to 07-2026",
    tag: "gray",
    description:
      "Built a RAG chatbot for the club and redesigned the club website.",
    skills: ["backend", "node.js", "event organizing"],
  },
  {
    org: "Ontario Power Generation",
    role: "Software Developer Intern",
    when: "01-2025 to 08-2025",
    tag: "brown",
    description:
      "Built Python and SQL Server data apps and pipelines, improved reporting workflows, and created Power BI dashboards for operational insights.",
    skills: ["python", "sql server", "power bi"],
  },
];

export const projects = [
  {
    name: "Online Shoppers Purchasing Analysis",
    year: "2026",
    description:
      "a data mining project on shopper behaviour, purchase intent, clustering, and association rules.",
    tags: ["data mining", "python", "scikit-learn"],
    github:
      "https://github.com/kashu0404/Data-Mining---Online-Shoppers-Purchasing-",
  },
  {
    name: "Maternal Health Risk Analysis",
    year: "2026",
    description:
      "an ML project analyzing pregnancy risk with K-Means and artificial neural networks.",
    tags: ["machine learning", "python", "scikit-learn"],
    github: "https://github.com/kashu0404/Data-Mining---Maternal-Health-",
  },
  {
    name: "Neutral Ground",
    year: "2025",
    description:
      "an AI-powered tool that turns biased news articles into clearer, factual summaries.",
    tags: ["python", "nlp"],
    github: "https://github.com/rhamood/neutralGround",
  },
  {
    name: "T-LC: Think and Look Clean",
    year: "2024",
    description: "a full-stack sustainability scoring platform.",
    tags: ["full-stack"],
    github: "https://github.com/kashu0404/T-LC-",
  },
];

export const skills = {
  languages:
    "Python, JavaScript, Elixir, Haskell, SQL, Java, C, Bash, HTML/CSS",
  frameworks: "React, Node.js, Express, Flask",
  tools: "Git, Firebase, AWS, SQL Server",
  data: "Power BI, Pandas, scikit-learn",
};

export const timeline = [
  {
    key: "then",
    title: "then",
    body: "started a computer science degree in a completely new country at Toronto Metropolitan University. Somewhere in there, I picked up reading and content as more than just a break from screens but as ways to cope with the challenges.",
    tags: [],
  },
  {
    key: "now",
    title: "now",
    body: "data analyst at Ontario Government, building my personal brand around tech and lifestyle, and a Notion Campus Leader for 2026-2027 which I earned through the summer of content work across Toronto's Tech scene. I am also working as a Research Assistant at TMU (under VRiend Lab) for my thesis.",
    tags: [
      { label: "content creation", color: "gray" },
      { label: "vr", color: "blue" },
      { label: "space exploration", color: "green" },
      { label: "data", color: "gray" },
    ],
  },
  {
    key: "next",
    title: "next",
    body: "graduating TMU in 2027 and figuring out what's after that around the data/AI area.",
    when: "2027",
    tags: [],
    resumeButton: true,
  },
];
