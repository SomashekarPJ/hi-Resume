export const TEMPLATES = [
  {
    id: "ats",
    name: "ATS-Friendly Executive",
    tagline: "2-column skills table, Objective, clickable GitHub/Demo links & Achievements",
  },
  {
    id: "modern",
    name: "Modern Two-Column",
    tagline: "Accent sidebar for skills & education alongside impact bullets",
  },
  {
    id: "classic",
    name: "Classic Executive",
    tagline: "Traditional serif single-column ATS standard",
  },
  {
    id: "minimal",
    name: "Minimalist Tech",
    tagline: "Clean sans-serif layout with scannable skill pills",
  },
  {
    id: "bold",
    name: "Bold Accent",
    tagline: "High-contrast header banner for immediate visual authority",
  },
];

export const ACCENT_COLORS = [
  { name: "Royal Blue", value: "#1d4ed8" },
  { name: "Cobalt Blue", value: "#2563eb" },
  { name: "Indigo", value: "#4f46e5" },
  { name: "Emerald", value: "#059669" },
  { name: "Deep Teal", value: "#0d9488" },
  { name: "Crimson", value: "#be123c" },
  { name: "Obsidian Slate", value: "#0f172a" },
];

export function createEmptyResume(user) {
  return {
    title: "New Resume",
    template: "ats",
    accentColor: "#1d4ed8",
    targetRole: user?.targetRole || "Full-Stack Software Engineer",
    summaryHeading: "OBJECTIVE",
    projectsTitle: "RELEVANT PROJECTS",
    achievementsTitle: "PUBLICATIONS & ACHIEVEMENTS",
    personalInfo: {
      fullName: user?.name || "",
      headline: user?.targetRole || "",
      email: user?.email || "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
    },
    summary: "",
    skills: [{ category: "Core Skills", items: [] }],
    experience: [
      {
        company: "",
        role: "",
        subtitle: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        bullets: [""],
      },
    ],
    projects: [],
    education: [
      {
        school: "",
        degree: "",
        field: "",
        location: "",
        startDate: "",
        endDate: "",
        gpa: "",
        highlights: [],
      },
    ],
    certifications: [],
    achievements: [],
  };
}

export function createKuvaleshPreset() {
  return {
    title: "Kuvalesh C D — Full Stack AI Developer",
    template: "ats",
    accentColor: "#1d4ed8",
    targetRole: "Full Stack AI Developer",
    summaryHeading: "OBJECTIVE",
    projectsTitle: "RELEVANT PROJECTS — SPEECH, NLP & AI",
    achievementsTitle: "PUBLICATIONS & ACHIEVEMENTS",
    personalInfo: {
      fullName: "KUVALESH C D",
      headline: "Full Stack AI Developer",
      email: "kuvaleshcd@gmail.com",
      phone: "+91 73383 74900",
      location: "Bengaluru, Karnataka",
      website: "https://kuvalesh.netlify.app",
      linkedin: "",
      github: "kuvaleshcd-hue",
    },
    summary:
      "Information Science graduate with hands-on experience in speech, NLP, and full-stack AI development. Seeking an opportunity to apply my technical skills, learn from experienced teams, and contribute to impactful AI projects, especially ones that make technology accessible in Indian languages.",
    education: [
      {
        school: "Ghousia College of Engineering, VTU, Bengaluru",
        degree: "B.E. Information Science",
        field: "",
        location: "",
        startDate: "2023",
        endDate: "2027",
        gpa: "",
        highlights: [],
      },
    ],
    projects: [
      {
        name: "Sarvam VideoDubber | AI Multi-language Video Dubbing Pipeline",
        role: "",
        date: "2025 – 2026",
        subtitle: "Sarvam AI BuildIn' Hours Hackathon — Shortlisted for offline round, Bengaluru",
        link: "https://github.com/kuvaleshcd-hue/Sarvam-VideoDubber",
        techStack: ["Saaras v3", "Sarvam-Translate", "Bulbul v3", "FFmpeg", "Streamlit"],
        description: "",
        bullets: [
          "End-to-end dubbing pipeline: Saaras v3 (STT) → Sarvam-Translate → Bulbul v3 (TTS) for 16 Indian languages",
          "Built advanced audio processing with FFmpeg atempo sync, subtitle overlay, SRT export, and batch dubbing",
          "Deployed on Streamlit Cloud; preparing IEEE INDICON 2026 paper on low-resource language dubbing evaluation • GitHub",
        ],
      },
      {
        name: "VAANI | Kannada Voice Assistant",
        role: "",
        date: "2025",
        subtitle: "",
        link: "",
        techStack: ["LLaMA 3", "Groq", "STT", "TTS"],
        description: "",
        bullets: [
          "Built an end-to-end Kannada voice assistant using LLaMA 3 via Groq, with STT and TTS integration",
          "Focused on natural conversational flow in Kannada for rural and non-English-speaking users",
        ],
      },
      {
        name: "Hanu Agri | AI Agricultural Demand Prediction System",
        role: "",
        date: "2025",
        subtitle: "",
        link: "https://github.com/kuvaleshcd-hue/Hanu-Agri",
        techStack: ["Flask", "scikit-learn", "Chart.js", "Leaflet"],
        description: "",
        bullets: [
          "7 ML models: crop recommendation, disease detection (image), price forecasting, fertilizer guidance, demand-supply analysis, profitability calculator, and weather advisory — exposed via Flask REST APIs",
          "scikit-learn (.pkl models) + vanilla JS + Chart.js + Leaflet maps; deployed on Netlify • Live Demo • GitHub",
        ],
      },
      {
        name: "Vision Films | Photography & Videography Studio Website",
        role: "",
        date: "2025",
        subtitle: "",
        link: "https://github.com/kuvaleshcd-hue/Vision-Films",
        techStack: ["HTML", "CSS", "JavaScript"],
        description: "",
        bullets: [
          "Cinematic portfolio site for Vision Films Mysore — smooth scroll, CSS animations, gallery, responsive layout",
          "• Live Demo • GitHub • Demonstrates UI/UX and frontend design proficiency",
        ],
      },
    ],
    skills: [
      {
        category: "Speech & Audio",
        items: [
          "STT/TTS pipelines",
          "FFmpeg audio processing",
          "diarization concepts",
          "Sarvam AI suite (Saaras, Bulbul, Translate)",
          "pyaudio",
          "pydub",
        ],
      },
      {
        category: "Languages",
        items: [
          "Python",
          "JavaScript",
          "C",
          "SQL",
          "Bash",
          "Kannada (native)",
          "English (fluent)",
          "Hindi",
        ],
      },
      {
        category: "Backend / APIs",
        items: [
          "FastAPI",
          "Flask",
          "Node.js",
          "REST APIs",
          "Google Calendar API",
          "Gmail API",
          "OAuth 2.0",
          "WebSockets",
        ],
      },
      {
        category: "Frontend",
        items: ["React", "Streamlit", "HTML/CSS", "Chrome Extension (Manifest V3)"],
      },
      {
        category: "Tools & Infra",
        items: ["Git", "GitHub", "Docker (basic)", "VS Code", "Jupyter", "Streamlit Cloud", "Antigravity"],
      },
    ],
    experience: [
      {
        role: "Full Stack AI Developer Intern",
        company: "OmniIDE, Bengaluru",
        subtitle: "Early-stage startup building open-source local-native AI infrastructure",
        location: "",
        startDate: "2026",
        endDate: "Present",
        current: true,
        bullets: [
          "Contributing to AI agent orchestration and developer tooling for local LLM deployment",
          "Working directly with the founder on system architecture and full-stack implementation",
        ],
      },
      {
        role: "Cybersecurity Intern",
        company: "Elevate Labs",
        subtitle: "Best Performer Award",
        location: "",
        startDate: "May",
        endDate: "Jul 2026",
        current: false,
        bullets: [
          "Built HoneyPot Server (Flask + paramiko SSH + Fail2ban), SOC dashboard, and Log Analyzer",
        ],
      },
      {
        role: "Cybersecurity Intern",
        company: "CodeAlpha",
        subtitle: "",
        location: "",
        startDate: "Jul",
        endDate: "2026",
        current: false,
        bullets: [
          "Built Network Packet Sniffer (Scapy), PhishGuard URL scanner, and NIDS web app (FastAPI + WebSocket)",
        ],
      },
    ],
    certifications: [],
    achievements: [
      "IEEE INDICON 2026 paper in preparation: 'Sarvam VideoDubber: Low-Resource Multilingual AI Video Dubbing'",
      "Shortlisted for ARTPARK/IISc TIR Incubation Program (Zivana AI — YOLOv8 CCTV security system for Indian SMEs)",
      "Shortlisted for Sarvam BuildIn' Hours offline hackathon round, Bengaluru, 2025",
      "E-Cell IIT Bombay NEC2026 Hackathon participant; 3LC Hack[AI]thon 2.0 certificate (CEO Paul Endresen)",
      "GATE CSE 2027 aspirant targeting 65+ score for M.Tech admission; preparation ongoing since August 2024",
    ],
  };
}

export function createSampleResume(user) {
  return {
    title: "Full-Stack AI Engineer Resume",
    template: "modern",
    accentColor: "#2563eb",
    targetRole: "Full-Stack Software Engineer",
    summaryHeading: "SUMMARY",
    projectsTitle: "Projects",
    achievementsTitle: "PUBLICATIONS & ACHIEVEMENTS",
    personalInfo: {
      fullName: user?.name || "Aarav Sharma",
      headline: "Full-Stack Engineer · MERN & Local LLM Systems",
      email: user?.email || "aarav.sharma@example.com",
      phone: "+1 (415) 555-0194",
      location: "San Francisco, CA",
      website: "aarav.dev",
      linkedin: "linkedin.com/in/aaravsharma",
      github: "github.com/aaravsharma",
    },
    summary:
      "Full-stack software engineer with 3+ years of experience building scalable React, Node.js, and MongoDB web applications. Specialized in low-latency REST APIs, document automation pipelines, and privacy-first local LLM workflows using Ollama and Qwen 2.5. Proven track record reducing page load latency by 42% and shipping reliable ATS-friendly products.",
    skills: [
      {
        category: "Languages & Frontend",
        items: ["JavaScript (ES2024)", "TypeScript", "React", "Vite", "Tailwind CSS", "HTML5/CSS3"],
      },
      {
        category: "Backend & Databases",
        items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST APIs", "JWT Auth", "Puppeteer"],
      },
      {
        category: "AI & DevOps",
        items: ["Ollama", "Qwen 2.5", "Prompt Engineering", "Docker", "Git", "CI/CD"],
      },
    ],
    experience: [
      {
        company: "NovaCloud Systems",
        role: "Software Engineer",
        subtitle: "",
        location: "Remote",
        startDate: "Jun 2024",
        endDate: "Present",
        current: true,
        bullets: [
          "Architected a MERN workflow dashboard serving 18,000+ monthly active users with 99.95% API uptime.",
          "Cut PDF document rendering latency by 38% using pooled headless Chromium instances and cached CSS print layouts.",
          "Integrated local Ollama inference endpoints for zero-cost document summarization and keyword extraction.",
        ],
      },
      {
        company: "PulseMetrics Labs",
        role: "Junior Full-Stack Developer",
        subtitle: "",
        location: "Bengaluru, IN",
        startDate: "Jul 2022",
        endDate: "May 2024",
        current: false,
        bullets: [
          "Built modular React form builders and accessible validation hooks, lowering user onboarding drop-off by 24%.",
          "Optimized MongoDB aggregation pipelines and compound indexes, decreasing p95 query response time from 410ms to 95ms.",
        ],
      },
    ],
    projects: [
      {
        name: "Resux Local AI",
        role: "Lead Creator",
        date: "2026",
        subtitle: "",
        link: "github.com/aaravsharma/resux-local",
        techStack: ["React", "Node.js", "MongoDB", "Ollama", "Puppeteer"],
        description: "Privacy-first AI resume maker and ATS matcher powered locally by Qwen 2.5 7B.",
        bullets: [
          "Designed ATS-compliant print templates with real-time split-screen preview and pixel-accurate A4 PDF export.",
          "Engineered hybrid deterministic + LLM scoring across relevance, readability, structure, and completeness.",
        ],
      },
    ],
    education: [
      {
        school: "National Institute of Technology",
        degree: "B.Tech",
        field: "Computer Science & Engineering",
        location: "India",
        startDate: "2018",
        endDate: "2022",
        gpa: "8.9 / 10",
        highlights: ["Dean's Merit List for Systems Engineering Capstone"],
      },
    ],
    certifications: [
      {
        name: "MongoDB Associate Developer",
        issuer: "MongoDB University",
        date: "2024",
        credentialId: "MDB-49201",
      },
    ],
    achievements: [],
  };
}
