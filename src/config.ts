export const siteConfig = {
  name: "Mikhail Lai",
  title: "Software Engineer",
  description: "Personal site and portfolio of Mikhail Lai",
  accentColor: "#0d9488",
  social: {
    email: "mikhail@laimk.dev",
    linkedin: "https://www.linkedin.com/in/mikhail-lai-138ba3411/",
    github: "https://github.com/madebymlai",
  },
  aboutMe:
    "I work on systems that have to keep running. Most of what I build ends up in production and stays there: APIs, integrations, backend architecture, and the frontend that makes it usable.\n\nI care about code that's right rather than clever.\n\nOpen to full-time positions and freelance work.",
  skills: [
    "Java",
    "Spring Boot",
    "Python",
    "PyTorch",
    "SQL",
    "REST APIs",
    "Git",
    "Docker",
    "React",
  ],
  projects: [
    {
      name: "Helix Trader",
      description:
        "A systematic trading system in Rust built on NautilusTrader. It fills a market data catalog from the venues, backtests strategies on it with realistic costs and funding, and runs the same strategy code live. Strategy ideas are judged on pre-registered, held-out data, and every broker and exchange integration is proven against mock servers and real demo accounts before it trades.",
      link: "https://github.com/madebymlai/helix-trader",
      skills: [
        "Rust",
        "NautilusTrader",
        "Market Data Engineering",
        "Exchange & Broker APIs",
        "Systematic Trading",
      ],
    },
  ],
  experience: [
    {
      company: "Studio RS S.r.l. \u00b7 Retail & grocery software \u00b7 Pisa, Italy",
      title: "Software Engineer",
      dateRange: "May 2026 - Present",
      bullets: [
        "Develop and maintain the applications running in supermarket environments: point-of-sale, back-office, and store management systems used daily across retail chains.",
        "Work on production systems where downtime means checkout lines stop, so reliability and backwards compatibility matter more than novelty.",
        "Building computer vision in PyTorch that recognises groceries at the checkout and flags suspicious behaviour, a long-term project with a major Italian grocery chain.",
      ],
    },
    {
      company: "Independent \u00b7 Remote",
      title: "Freelance Software Engineer",
      dateRange: "Aug 2023 - Apr 2026",
      bullets: [
        "Delivered projects for clients across Italy, from greenfield builds to maintaining and extending existing codebases.",
        "Built full-stack accounting platforms and integrated data-driven systems.",
      ],
    },
  ],
  education: [
    {
      school: "Universit\u00e0 degli Studi di Firenze",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "Sep 2024 - Dec 2027 (expected)",
      achievements: [],
    },
  ],
};
