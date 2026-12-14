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
    "Software engineer with 3+ years shipping production software end to end, from backend architecture and external integrations to user-facing applications.\n\nI work best on systems where reliability isn't optional and enjoy taking ownership from design through live operations.\n\nOpen to full-time roles and freelance work.",
  skills: [],
  projects: [
    {
      name: "Barents",
      description:
        "A pure-Rust systematic trading system built on NautilusTrader. Data collection, walk-forward model training, out-of-sample backtesting, and live execution run from one strategy implementation and config. Custom broker and market data adapters are verified against mock servers and paper accounts before trading live.",
      link: "https://github.com/madebymlai/barents",
      skills: [
        "Rust",
        "NautilusTrader",
        "Systematic Trading",
        "Market Data Engineering",
        "Broker & Exchange APIs",
      ],
    },
  ],
  experience: [
    {
      company:
        "Studio RS S.r.l. \u00b7 Retail & grocery software \u00b7 Pisa, Italy (Hybrid)",
      title: "Software Engineer",
      dateRange: "May 2026 - Present",
      bullets: [
        "Develop and maintain supermarket software (self-checkout, POS, store access, back-office) in Java, Spring Boot, Flutter, and React, keeping backwards compatibility with legacy terminals.",
        "Design and build real-time computer vision pipelines in Python, PyTorch, and FastAPI (RTSP video capture, grocery recognition, and POS-correlated loss prevention) for a major Italian grocery chain.",
        "Build hardware and store integrations across serial scales, gate controllers, and central sync services with PostgreSQL, SQLite, and WebSockets where downtime halts checkouts.",
      ],
    },
    {
      company: "Independent \u00b7 Remote",
      title: "Freelance Software Engineer",
      dateRange: "Aug 2023 - Apr 2026",
      bullets: [
        "Designed and delivered full-stack web and mobile platforms for Italian clients, including financial accounting software and multi-module backend systems in Java, Spring Boot, React, Flutter, PostgreSQL, and Docker.",
        "Built external service integrations and automation pipelines, including healthcare billing webservices (Sistema Tessera Sanitaria), real-time UDP mobile clients, and scheduled web data ingestion.",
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
