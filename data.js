/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║            NAGARAJU KORLAPU — PORTFOLIO DATA                 ║
 * ║  Edit this file to update your portfolio. No HTML changes    ║
 * ║  needed. Just update, commit, push → auto-deploys.           ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

window.PORTFOLIO_DATA = {

  // ── PERSONAL INFO ──────────────────────────────────────────────
  personal: {
    name: "Nagaraju Korlapu",
    nameShort: "NK",
    tagline: "Java Full Stack Developer",
    subTagline: "Spring Boot · React.js · RESTful APIs",
    codeLine: "// Building backends that hold up and UIs that ship on time.",
    status: "Available for full-time & internship roles",
    email: "vasukorlapu8@gmail.com",
    phone: "+91 93813 99212",
    location: "Hyderabad, India",
    github: "https://github.com/NagarajuKorlapu",
    linkedin: "https://linkedin.com/in/nagarajukorlapu",
    portfolio: "https://nagaraju-korlapuportfolio.netlify.app",
    resumePDF: "./assets/resume/Nagaraju_Korlapu_Original.pdf",
    bio: [
      "I'm a <b>Java Full Stack Developer</b> currently interning at <span class='accent'>EyeQlytics Technologies</span>, where I design and ship RESTful APIs, maintain Spring Boot services, and integrate React.js frontends with structured API contracts.",
      "My journey started with a BSc in Computer Science at Prism College. I then pursued my <b>MCA at Adikavi Nannaya University</b> — diving deep into system design, database engineering, and full-stack development. I built <b>CopMap</b>, a crime analytics platform with real-time data visualization, and a <b>Slot Booking API</b> with GraphQL support and microservices-ready architecture.",
      "I care about how the pieces fit together — <b>clean API contracts, optimized queries, reusable components</b>. When things break at 2am it's usually because someone skipped the edge cases. I try not to be that person.",
      "Currently pursuing my MCA and <span class='accent'>actively looking for Java Developer, Backend, or Full Stack roles</span> where I can contribute to real products and grow with a strong engineering team."
    ]
  },

  // ── STATS ──────────────────────────────────────────────────────
  stats: [
    { value: 10, suffix: "+", label: "Production-grade REST APIs built with zero critical defects" },
    { value: 40, suffix: "%", label: "Reduction in frontend-backend mismatch bugs in first sprint" },
    { value: 30, suffix: "%", label: "Query performance improvement on high-frequency endpoints" },
    { value: 100, suffix: "%", label: "API endpoints documented via Swagger & Postman" }
  ],

  // ── SKILLS ─────────────────────────────────────────────────────
  skills: [
    {
      category: "Core Languages",
      icon: "⬡",
      items: ["Java", "JavaScript", "TypeScript", "SQL", "Python"],
      highlight: ["Java", "JavaScript"],
      highlight2: ["TypeScript"],
      bars: [
        { name: "Java", pct: 88 },
        { name: "JavaScript", pct: 82 },
        { name: "TypeScript", pct: 72 },
        { name: "SQL", pct: 80 }
      ]
    },
    {
      category: "Backend",
      icon: "⬡",
      items: ["Spring Boot", "Spring MVC", "Spring Core", "Node.js", "Express.js", "GraphQL", "Microservices", "RESTful APIs"],
      highlight: ["Spring Boot", "Spring MVC"],
      highlight2: ["Node.js"]
    },
    {
      category: "Frontend",
      icon: "⬡",
      items: ["React.js", "Hooks & Context API", "Redux", "HTML5", "CSS3", "Responsive Design", "Component Architecture"],
      highlight: ["React.js"],
      highlight2: []
    },
    {
      category: "Databases",
      icon: "⬡",
      items: ["PostgreSQL", "MySQL", "JPA", "Hibernate ORM", "Data Modelling", "Query Optimisation", "Indexing"],
      highlight: ["PostgreSQL", "MySQL"],
      highlight2: []
    },
    {
      category: "DevOps & Tools",
      icon: "⬡",
      items: ["Git & GitHub", "Docker", "Maven", "AWS EC2", "AWS S3", "CI/CD Pipelines", "IntelliJ IDEA", "VS Code"],
      highlight: ["Git & GitHub"],
      highlight2: ["AWS EC2", "AWS S3"]
    },
    {
      category: "API & Practices",
      icon: "⬡",
      items: ["Swagger", "Postman", "REST API Design", "Exception Handling", "OOP", "Design Patterns", "MVC", "Agile/Scrum"],
      highlight: ["Swagger", "Postman"],
      highlight2: []
    }
  ],

  // ── EXPERIENCE ─────────────────────────────────────────────────
  experience: [
    {
      company: "EyeQlytics Technologies Pvt. Ltd.",
      role: "Java Full Stack Developer Intern",
      period: "Apr 2026 – Present",
      location: "Remote",
      active: true,
      points: [
        "Built <b>10+ production-grade REST APIs</b> in Java & Spring Boot with layered OOP architecture — zero critical defects shipped, reused across 3+ feature modules without rework.",
        "Integrated <b>React.js frontend with Spring Boot backend</b> via structured API contracts — reduced frontend-backend mismatch bugs by <b>~40%</b> across the first sprint cycle.",
        "Optimised <b>PostgreSQL & MySQL queries</b> using JPA/Hibernate — reduced average query execution time by <b>~30%</b> on high-frequency endpoints through indexing and schema design.",
        "Documented <b>100% of API endpoints</b> via Swagger & Postman — new developers onboarded with zero verbal walkthroughs required.",
        "Reviewed code and contributed <b>reusable React.js components</b> across 4+ sprint cycles — consistently flagged in retrospectives as a reliable delivery contributor.",
        "Participated in Agile/Scrum ceremonies: <b>sprint planning, daily standups, retrospectives</b>. Collaborated with product and QA teams to align technical delivery with business goals."
      ]
    }
  ],

  // ── PROJECTS ───────────────────────────────────────────────────
  projects: [
    {
      number: "01",
      label: "Featured",
      name: "CopMap",
      type: "Java Full Stack Crime Analytics Platform",
      description: "A production-grade full-stack crime analytics application with a React.js frontend and Spring Boot backend. Built reusable, component-based UI with Hooks and Context API for dynamic, real-time data visualisation. Architected scalable RESTful APIs with filtering, pagination, input validation, and structured exception handling.",
      metrics: [
        { value: "REST", label: "API Architecture" },
        { value: "JPA", label: "ORM + Optimised SQL" },
        { value: "CI/CD", label: "Agile/Scrum Practices" }
      ],
      tags: ["Java", "Spring Boot", "React.js", "PostgreSQL", "JPA/Hibernate", "Swagger", "REST API", "Context API"],
      github: "https://github.com/NagarajuKorlapu/copmap-backend",
      demo: null
    },
    {
      number: "02",
      label: "Backend",
      name: "Consultants Slot Booking API",
      type: "Enterprise Backend — Spring Boot & Node.js",
      description: "An enterprise-grade backend system using Spring Boot and PostgreSQL with full RESTful and GraphQL API support. Implements end-to-end appointment scheduling workflows including slot conflict detection, availability management, and input validation. Architected with microservices-ready, layered backend and comprehensive Swagger API documentation.",
      metrics: [
        { value: "GraphQL", label: "+ REST Dual API" },
        { value: "μSvc", label: "Microservices-Ready" },
        { value: "100%", label: "Swagger Documented" }
      ],
      tags: ["Spring Boot", "Node.js", "GraphQL", "PostgreSQL", "REST API", "Microservices", "Swagger"],
      github: "https://github.com/NagarajuKorlapu/SlotBookingAPI",
      demo: null
    },
    {
      number: "03",
      label: "AI / NLP",
      name: "Resume Reviewer",
      type: "NLP-Based Intelligent Job Matching Application",
      description: "An intelligent NLP-based resume analysis tool using cosine similarity and semantic text matching in JavaScript and Python. Implements modular pipelines for skill extraction, text preprocessing, keyword scoring, candidate ranking, and job-description matching. Delivered measurable improvements in candidate-to-job match accuracy.",
      metrics: [
        { value: "NLP", label: "Cosine Similarity" },
        { value: "Modular", label: "Pipeline Architecture" },
        { value: "Auto", label: "Candidate Ranking" }
      ],
      tags: ["Python", "JavaScript", "NLP", "Cosine Similarity", "Skill Extraction", "Text Preprocessing"],
      github: "https://github.com/NagarajuKorlapu/Resume_Reviewer",
      demo: null
    }
  ],

  // ── CERTIFICATIONS ─────────────────────────────────────────────
  certifications: [
    {
      issuer: "Amazon Web Services",
      name: "AWS Certified Cloud Practitioner",
      year: "2025",
      icon: "☁",
      color: "#FF9900",
      bg: "rgba(255,153,0,.1)"
    },
    {
      issuer: "Infosys Springboard",
      name: "Full Stack Web Development",
      year: "2024",
      icon: "✦",
      color: "#006DB6",
      bg: "rgba(0,109,182,.1)"
    },
    {
      issuer: "Deloitte Australia",
      name: "Technology Job Simulation",
      year: "2024",
      icon: "◈",
      color: "#86C232",
      bg: "rgba(134,194,50,.1)"
    },
    {
      issuer: "AWS Academy",
      name: "Cloud Foundations Graduate",
      year: "2024",
      icon: "⬡",
      color: "#FF9900",
      bg: "rgba(255,153,0,.1)"
    },
    {
      issuer: "Training Program",
      name: "IT Infrastructure Automation & Scalability",
      year: "2024",
      icon: "⚙",
      color: "#00E5FF",
      bg: "rgba(0,229,255,.08)"
    },
    {
      issuer: "Workshop",
      name: "AI Tools Workshop",
      year: "2024",
      icon: "◎",
      color: "#9B72FF",
      bg: "rgba(155,114,255,.1)"
    }
  ],

  // ── EDUCATION ──────────────────────────────────────────────────
  education: [
    {
      degree: "MCA",
      full: "Master of Computer Applications",
      school: "Adikavi Nannaya University (AKNU), Rajamahendravaram, AP",
      period: "Sep 2024 – Apr 2026",
      color: "var(--cyan)",
      bg: "rgba(0,229,255,.07)"
    },
    {
      degree: "BSc",
      full: "Bachelor of Science — Computer Science",
      school: "Prism Degree College",
      period: "Jun 2019 – Jan 2023  ·  GPA: 7.01/10",
      color: "var(--purple)",
      bg: "rgba(155,114,255,.07)"
    }
  ],

  // ── GITHUB STATS ───────────────────────────────────────────────
  github: {
    username: "NagarajuKorlapu",
    repos: 8,
    featured: "3+",
    languages: "Java, Python, JS",
    langBreakdown: [
      { name: "Java", pct: 55, color: "#b07219" },
      { name: "Python", pct: 22, color: "#3572A5" },
      { name: "JavaScript", pct: 15, color: "#f1e05a" },
      { name: "HTML / CSS", pct: 8, color: "#e34c26" }
    ],
    pinnedRepos: [
      { name: "copmap-backend", desc: "Full stack crime analytics platform — Spring Boot backend", lang: "Java", langColor: "#b07219", stars: 1 },
      { name: "SlotBookingAPI", desc: "Enterprise-grade consultant slot booking API with GraphQL support", lang: "Java", langColor: "#b07219", stars: 0 },
      { name: "Resume_Reviewer", desc: "NLP-based job matching and candidate ranking application", lang: "Python / JS", langColor: "#3572A5", stars: 0 }
    ]
  },

  // ── MARQUEE TECH ───────────────────────────────────────────────
  marquee: ["Java", "Spring Boot", "React.js", "RESTful APIs", "PostgreSQL", "GraphQL", "Docker", "AWS", "JPA & Hibernate", "TypeScript", "Microservices", "Swagger", "Git & GitHub", "Agile/Scrum", "CI/CD", "Maven", "Python", "Node.js", "MVC Architecture", "OOP Design Patterns"]
};
