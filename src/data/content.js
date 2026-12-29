// All the words on the site live here. Edit this file, not the pages.

export const contact = {
  email: "kashmalaa.fareed@gmail.com",
  linkedin: "https://www.linkedin.com/in/kashmala-fareed2900",
  github: "https://github.com/kashu0404",
  resume: "/Kashmala_Fareed.pdf",
};

// Books on the home shelf. `color` is the spine colour, reused by the nav pill.
export const books = [
  { vol: "Vol. 1", title: "About Me", path: "/", bg: "#3E5C76", fg: "#F4EFE6", w: 104, h: 320 },
  { vol: "Vol. 2", title: "Experience", path: "/experience", bg: "#0B1030", fg: "#DDF3FF", w: 112, h: 360, glow: true },
  { vol: "Vol. 3", title: "Projects", path: "/projects", bg: "#7A3E48", fg: "#F4EFE6", w: 96, h: 310 },
  { vol: "Vol. 4", title: "On the Side", path: "/on-the-side", bg: "#3F6B52", fg: "#F4EFE6", w: 100, h: 336 },
];

export const quote = {
  text: "I declare after all there is no enjoyment like reading! How much sooner one tires of any thing than of a book!",
  author: "Jane Austen",
  work: "Pride and Prejudice",
};

export const about = {
  school: "Computer Science at Toronto Metropolitan University.",
  paragraph:
    "hi, i’m kashmala! i study computer science, and i love building things, thinking outside the box, and finding tech tools that make my life a little easier. i read everything from fiction to non-fiction, and i’m a little obsessed with astronomy. my current obsession is sudoku, so try it out below! i also make content that feels like me, so expect lots of hopecore and tech. mostly, i just want to learn everything i can.",
  tags: [
    { label: "reading books", bg: "#23345A", fg: "#CFE0F5" },
    { label: "sudoku", bg: "#3D3018", fg: "#F2D38A" },
    { label: "astronomy", bg: "#2B2348", fg: "#D9CCFF" },
    { label: "and more", bg: "#262C45", fg: "#C9CFE0" },
  ],
  booksRead: 50,
  booksGoal: 85,
  currentlyReading: "the Red Rising series",
  // Books you'd recommend
  recommended: [
    { title: "Hamnet", author: "Maggie O’Farrell" },
    { title: "Red Rising", author: "Pierce Brown" },
    { title: "The Hunger Games", author: "Suzanne Collins" },
  ],
};

// Experience planets, in order.
export const planets = [
  {
    id: "unity",
    log: "01",
    label: "Unity Health",
    name: "Go-Live Support Intern, Unity Health Toronto",
    size: 84,
    color: "#F0A6B1",
    status: "Sep to Dec 2024",
    text: "I helped roll out a large clinical system across hospital departments. I tested and triaged issues before launch and wrote the training docs staff used to get on board.",
  },
  {
    id: "opg",
    log: "02",
    label: "OPG",
    name: "Software Developer Intern, Ontario Power Generation",
    size: 96,
    color: "#F2B544",
    ring: true,
    status: "Jan to Aug 2025",
    text: "I built Python and SQL Server data pipelines that automated reporting and improved data results by 80%. I also built Power BI dashboards that gave 20+ stakeholders their KPIs, and cleaned up the data feeding them.",
  },
  {
    id: "ongov",
    log: "03",
    label: "Ontario Gov",
    name: "Data Engineer, Ontario Government",
    size: 120,
    color: "#7FD6FF",
    status: "since May 2026",
    text: "As a Data Analyst Intern, I turned data governance standards into ODCS data contracts and wrote Python integrations so teams could run data quality checks in their own code, now being adopted across the OPS. Since September 2026, I joined the Data Products team and my work revolves around modernizing the backend and data pipelines with Databricks, dbt (data build tool) and SQL. I refactored an 800+ lines SQL query into 12 scalable dbt models. This helped improve performance, scalability and maintainability.",
  },
  {
    id: "research",
    log: "04",
    label: "TMU Research",
    name: "Undergraduate Researcher, TMU",
    size: 90,
    color: "#B9A2FF",
    status: "since Sep 2026",
    text: "I'm doing my undergraduate thesis research at the VRiend Lab. I'm first author of an IEEE KELVAR position paper on multi-platform VR for inclusive learning and space career outreach. I reviewed the research on VR learning and inclusion to find gaps, and now I am using them to design a new three-hub VR prototype featuring Canadian women in space.",
  },
  {
    id: "next",
    log: "05",
    label: "Next Stop",
    name: "Next Stop",
    size: 72,
    color: "#8FE3B0",
    status: "up next",
    text: "Graduating in 2027. I want to explore AI/ML related roles and take a step into exploring Product Management.",
  },
];

export const projects = [
  {
    id: "rowtrace",
    title: "rowtrace",
    tags: ["python", "sqlglot", "duckdb", "react"],
    text: "see how a table gets made: turns a folder of SQL files into flow charts of every step.",
    more: "Rowtrace reads a folder of SQL files and draws each one as a flow chart: the tables it starts from, every filter, join and grouping, and what each step does to the rows. It links files together so you can follow a table back to where its data starts, and it can run your SQL on sample data with DuckDB to show real row counts after each step. It draws all 121 TPC-H and TPC-DS benchmark queries in full. Built with Python, SQLGlot, DuckDB and FastAPI, with a React and TypeScript front end. It runs on your computer, so your code stays there.",
    img: "/images/rowtrace.png",
    imgBg: "#0E1A38",
    fit: "contain",
    alt: "Rowtrace showing the steps that make a revenue table, with the number of rows after each filter, join and grouping",
    github: "https://github.com/kashu0404/Rowtrace",
  },
  {
    id: "tailcopy",
    title: "tailcopy",
    tags: ["java", "kafka", "debezium", "duckdb"],
    text: "copies changes from a Postgres database to a DuckDB analytics copy as they happen.",
    more: "Tailcopy keeps an analytics copy in sync with a live Postgres database. Debezium follows Postgres's change log and sends every insert, update and delete through Kafka, and Tailcopy, written in Java, applies each one to DuckDB and only then saves its place. A crash test makes 3,000 random changes, kills Tailcopy three times while it copies, then checks every row still matches. Built with Java, Kafka, Debezium, DuckDB and Docker. I'm on milestone 3 of 5.",
    img: "/images/tailcopy.png",
    imgBg: "#0E1A38",
    fit: "contain",
    alt: "Tailcopy's pipeline: Postgres to Debezium to Kafka to Tailcopy to DuckDB",
    github: "https://github.com/kashu0404/Tailcopy",
    comingSoon: true,
  },
  {
    id: "neutral",
    title: "neutral ground",
    tags: ["react", "typescript", "flask"],
    text: "an AI tool that strips bias and emotional language out of news articles.",
    more: "Paste in a news article and Neutral Ground pulls out the facts, cross-references them, and gives you an unbiased summary. It also shows the biased language and framing it removed, so you can see how the original was shaped. Built with React and TypeScript, a Flask and Express backend, and Llama 3 through the Groq API.",
    img: "/images/neutral-ground.png",
    imgBg: "#F7F9FD",
    fit: "contain",
    alt: "Neutral Ground logo, a balance scale",
    github: "https://github.com/rhamood/neutralGround",
    devpost: "https://devpost.com/software/neutral-ground",
  },  {
    id: "tlc",
    title: "t&lc",
    tags: ["hackathon winner", "html/css", "python", "firebase"],
    text: "think & look clean: a shopping site that rates clothes on how sustainable they are.",
    more: "Hackathon winner! Think & Look Clean gives each clothing item a green, yellow or red leaf rating based on its materials, so shoppers can make conscious choices. We focused on three UN goals and built it with HTML/CSS, JavaScript, Python (Flask), SQL and Firebase. It was our first time connecting a frontend to a backend.",
    img: "/images/tlc.png",
    imgBg: "#9DC29B",
    fit: "contain",
    alt: "T&LC logo, a clothing tag with a cactus and a winner ribbon",
    github: "https://github.com/kashu0404/T-LC-",
    devpost: "https://devpost.com/software/think-look-clean-t-lc",
  },
  {
    id: "shoppers",
    title: "online shoppers",
    tags: ["python", "pandas", "scikit-learn", "apriori"],
    text: "a data mining report and script on online shoppers’ purchasing data.",
    more: "A data mining report and script on online shoppers’ purchasing data. I cleaned and scaled the data with pandas and scikit-learn, grouped shoppers with k-means and hierarchical clustering, and used Apriori association rules to find buying patterns, with charts in matplotlib and seaborn.",
    img: "/images/shoppers-cover.svg",
    imgBg: "#FBF5E8",
    fit: "cover",
    alt: "Shoppers analysis cover with a rising trend line chart",
    github: "https://github.com/kashu0404/Data-Mining---Online-Shoppers-Purchasing-",
  },
  {
    id: "smartcooler",
    title: "smartcooler",
    tags: ["react native", "arduino", "tinkercad"],
    text: "an app for a solar-powered cooler that keeps picnic snacks cold, no ice needed.",
    more: "Built at Ellehacks. We designed the app in Figma to pair the cooler with your phone over Bluetooth, then built it in React Native for iOS and Android. We also mocked up the temperature sensor and motors with Arduino in Tinkercad. It was our first mobile app, and we learned React Native from scratch during the hackathon.",
    img: "/images/smartcooler.png",
    imgBg: "#FFFFFF",
    fit: "contain",
    alt: "SmartCooler app logo, a blue cooler",
    github: "https://github.com/kashu0404/smartCooler",
    devpost: "https://devpost.com/software/smartcooler",
  },
];

// Sticky notes on the On the Side page, in order.
export const sideNotes = [
  { bg: "#BBF7D0", date: "since Aug 2026", dateColor: "#1F5134", pin: "#1F1A12", rot: 1.5, title: "Co-op Peer Advisor, TMU", text: "Mentoring 24 CS students through co-op with 1:1 advising and small workshops on resumes, cover letters, LinkedIn and career readiness." },
  { bg: "#BFDBFE", date: "2026 to 2027", dateColor: "#1E3F60", pin: "#2F5D8A", rot: -1, title: "Notion Campus Leader", text: "Representing Notion on campus through content, events and community building." },
  { bg: "#FBCFE8", date: "since May 2026", dateColor: "#6B1F45", pin: "#3F6B52", rot: 2, title: "Content Fellow, Pillars Network", text: "Filming event recaps and interviews at Pillars events for LinkedIn and Instagram." },
  { bg: "#FED7AA", date: "Apr to Aug 2026", dateColor: "#6B3410", pin: "#C0392B", rot: -1.5, title: "Marketing & Growth Lead, TechNisaHacks", text: "Led marketing and growth for a women’s hackathon community, reaching 35,000+ views on Instagram." },
];
