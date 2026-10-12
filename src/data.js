// EDIT YOUR CONTENT HERE. Components never need to change for text updates.
export const profile = {
  name: "Sindhu Harshitha Thoviti",
  role: "Software Developer",
  tagline:
    "I build enterprise integrations on Google Cloud, and AI agents that fix them without a human in the loop.",
  available: "Open to freelance and part-time work", // set to '' to hide the badge
  email: "sindhuharshithathoviti@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Sindhuuu04" },
    { label: "LinkedIn", href: "https://linkedin.com/in/sindhuharshitha" },
    { label: "Resume", href: "/resume.pdf" }, // put resume.pdf in /public
  ],
  photo: "/img/img.jpg", // put your photo at public/img/img.jpg
  about: [
    "I work at Bristlecone on Google's Integration Connectors in the GCP ecosystem: Java, REST APIs, microservices, OAuth and enterprise messaging. I trace customer-reported failures to the root cause, ship the fix and document it for the team.",
    "Lately I'm focused on generative AI and automation. I replaced a fully manual integration-fixing process with an AI agent, and my side projects now explore multi-agent systems and full-stack products. I started in data analytics and deep learning, so I like measuring whether things actually work.",
  ],
};

export const experience = [
  {
    role: "Associate Specialist Software Developer",
    org: "Bristlecone, Bengaluru",
    when: "Jul 2026 – Present",
    points: [
      "Designed and developed an AI agent leveraging JetSki and Google Workspace (Cider) APIs to automate integration troubleshooting, error analysis, and remediation, streamlining the end-to-end debugging workflow.",
      "Developed an AI agent to automate filter-clause and output-schema generation for connector tools by processing token-command JSON outputs, generating field-level filters for list and search operations, and validating supported operators and CRUD operations through terminal-based execution, including success and error verification.",
      "Executed 20+ connector version upgrades, addressing breaking changes in 5+ critical connectors through code modifications, configuration updates, folder restructuring, and backward compatibility validation to ensure reliable migration to newer versions.",
      "Maintained OAuth authentication flows and federated datastore integrations, and implemented and troubleshot IBM MQ-based integrations to resolve connectivity issues across services.",
    ],
  },
  {
    role: "Associate Software Developer",
    org: "Bristlecone, Bengaluru",
    when: "Jun 2025 – Jul 2026",
    points: [
      "Contributed to Google's Integration Engineering team within the GCP ecosystem, supporting the development and maintenance of Google Integration Connectors.",
      "Developed and maintained enterprise connectors and access control integrations using Java, REST APIs, microservices, and databases.",
      "Performed root-cause analysis, functional testing, and automated test development to identify and resolve integration failures across multiple connectors and services.",
      "Maintained and updated public documentation and internal playbooks for Google Integration Connectors, supporting troubleshooting and consistent integration workflows.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "OHO India, Hyderabad",
    when: "Jan – Apr 2025",
    points: [
      "Built a full-stack Employee Leave Management System for the employee portal, letting employees apply for, view and track leave in real time.",
      "Developed the React.js and Bootstrap frontend, including responsive dashboards and forms for leave requests, balances and approval status.",
      "Designed and implemented backend REST APIs with Java and Spring Boot, using Hibernate for database access to employee and leave records.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Makri Solutions, Hyderabad",
    when: "Apr – Jun 2024",
    points: [
      "Analyzed hotel revenue with Python and Power BI, uncovering pricing and occupancy trends that supported data-driven decisions.",
      "Built interactive dashboards in Power BI and Tableau to visualize key revenue trends for stakeholders.",
      "Cleaned and processed large datasets with Pandas and NumPy to keep the analysis accurate and reliable.",
    ],
  },
];

// status: 'completed' | 'ongoing'
export const projects = [
  {
    title: "Green Connect",
    icon: "🌱",
    status: "ongoing",
    sub: "Full-stack application",
    text: "A full-stack web application I am building end to end. The frontend foundation is in place; backend and integrations are underway.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/Sindhuuu04/Green-Connect-Project",
      },
    ],
  },
  {
    title: "Multi-Agent Software Development Assistant",
    icon: "🤖",
    status: "ongoing",
    sub: "In design · research project",
    text: 'Give it "Build a food delivery application" and a team of agents (Product Manager, Architect, Backend, Frontend, Tester, Documentation Writer) returns requirements, architecture, database, APIs, UI, tests and a deployment guide. Research question: does a multi-agent team beat a single LLM on the same brief?',
    stack: ["LLM agents", "Orchestration", "Evaluation"],
    links: [],
  },
  {
    title: "Profile Builder with AI Assistant",
    icon: "🧭",
    status: "ongoing",
    sub: "In design",
    text: "An AI assistant that helps keep a professional profile (projects, skills, learning, writing) current and consistent, so progress is recorded as it happens.",
    stack: ["LLM assistant", "Full-stack"],
    links: [],
  },
  {
    title: "Hotel Revenue Insights",
    icon: "📊",
    status: "completed",
    sub: "Data analytics internship, 2023",
    text: "Analysis of about 142K hotel bookings (2018–2020, 35 attributes): merged yearly sheets with discount and meal-cost tables in Python, added a computed revenue field, and built 14 Python visuals plus a Power BI dashboard. Resume metrics: 25% better decision insight, 98% data accuracy.",
    stack: ["Python", "Pandas", "Plotly", "Power BI"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/Sindhuuu04/hotel-revenue-insights",
      },
    ],
  },
  {
    title: "Skin Cancer Classification (GAN + CNN)",
    icon: "🔬",
    status: "completed",
    sub: "Published at IEEE",
    text: "A deep learning classifier for skin lesions reaching 92% accuracy. A GAN generated 1,000 synthetic images to widen the dataset, and augmentation plus evaluation metrics improved reliability.",
    stack: ["Python", "TensorFlow", "GAN", "CNN"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/Sindhuuu04/skin-lesion-classification-gan-cnn",
      },
      {
        label: "Publication",
        href: "https://ieeexplore.ieee.org/document/10466906",
      },
    ],
  },
  {
    title: "Leave Management System",
    icon: "🗓️",
    status: "completed",
    sub: "Built during OHO India internship",
    text: "Employees apply for leave and track balances and approval status in real time, with responsive dashboards over REST APIs.",
    stack: ["React", "Spring Boot", "Hibernate", "Bootstrap"],
    links: [{ label: "GitHub", href: "https://github.com/Sindhuuu04" }],
  },
];

export const skills = {
  Languages: ["Java", "Python", "SQL"],
  "Backend & integration": [
    "Spring Boot",
    "REST APIs",
    "Microservices",
    "OAuth",
    "IBM MQ",
    "GCP",
  ],
  "AI & automation": ["AI agents", "TensorFlow", "CNN", "GAN"],
  Frontend: ["React", "HTML/CSS", "Tailwind", "Bootstrap"],
  Data: ["Pandas", "NumPy", "Power BI", "Tableau"],
  Tools: ["Git", "GitHub", "Postman", "Figma"],
};

// Add real links when you publish; entries with no href show "Coming soon".
export const writing = [
  {
    platform: "Medium",
    text: "Project breakdowns and notes on integrations and AI agents.",
    href: "",
  },
  {
    platform: "Substack",
    text: "Longer reflections on building products.",
    href: "",
  },
];

export const education = [
  "B.Tech, Computer Science · Institute of Aeronautical Engineering · 2021–2025 · CGPA 8.64",
  "Oracle Certified: AI Foundations, Cloud Foundations, Data Foundations",
  "Postman API Fundamentals Student Expert · NPTEL: Data Structures and Algorithms using Java",
];

export const stats = [
  { n: "1.5+", l: "years in enterprise integration" },
  { n: "92%", l: "accuracy, published skin-cancer model" },
  { n: "142K", l: "bookings analysed in hotel project" },
  { n: "20+", l: "enterprise connectors upgraded" },
];
export const orbit = ["Java", "GCP", "AI Agents", "React", "OAuth"];

export const roles = [
  "Integration Engineer",
  "AI Agent Builder",
  "Full-Stack Developer",
];
