import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";

const ALL_PROJECTS = [
  // ── Web Developer ──────────────────────────────────────────────
  {
    category: "web",
    title: "Stockbit AI",
    description: "A full-stack Stockbit clone with real-time candlestick charting, live orderbook, AI-powered report summarizer, robo-trading rule engine, and a paper-trading portfolio. All running on a custom WebSocket tick simulator and a local AI gateway.",
    image: "/stockbit-ai.png",
    fullImage: null,
    video: "/stockbit-ai-demo.mp4",
    link: null,
    github: "https://github.com/ezrelafidelynn/stockbit-ai-integrated-fs-web",
    tech: ["Next.js 14", "TypeScript", "Socket.io", "PostgreSQL", "Prisma", "BullMQ", "Redis", "TradingView", "OpenAI SDK"],
  },
  {
    category: "web",
    title: "EzGram",
    description: "A full-stack Instagram clone with realtime chat, live notifications, online presence, image uploads, 32 DaisyUI themes, and a complete social feed. Built on a MERN + Socket.IO monorepo with JWT-cookie auth.",
    image: "/ezgramdashboard.png",
    video: "/ezgramdemo.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/EzGram",
    tech: ["React 18", "Zustand", "Socket.io", "MongoDB", "Express", "Tailwind CSS", "DaisyUI", "Multer", "JWT"],
  },
  {
    category: "web",
    title: "EzMatch",
    description: "A dating app with a shared drawing canvas, real-time match notifications, collaborative doodle profiles, voice doodles via MediaRecorder, a card-swipe discover flow, and in-app chat. All on a MERN + Socket.IO stack with 6 custom notebook themes.",
    image: "/dateMe-full.png",
    video: "/EzMatch-demo.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/EzMatch",
    tech: ["React 18", "Zustand", "Socket.io", "MongoDB", "Express", "Canvas 2D", "Tailwind CSS", "DaisyUI", "JWT"],
  },
  {
    category: "web",
    title: "CatProductive",
    description: "A cozy cat-themed productivity desktop with a window manager, doodle canvas, lo-fi ambience via Web Audio API, markdown notes, calendar with drag-and-drop tasks, and 5 switchable themes. Zero UI dependencies, everything hand-rolled. AI chat proxy via a local OmniRoute gateway.",
    image: "/CatOS - a cozy productivity desktop display.png",
    video: "/CatOS - a cozy productivity desktop demo recording.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/CatProductive",
    tech: ["React 19", "Vite 6", "Express 4", "MongoDB", "Web Audio API", "Canvas 2D", "LocalStorage"],
  },
  {
    category: "web",
    title: "Serpent Ledger",
    description: "A single-file, zero-dependency personal finance tracker. Vanilla JS + hand-written CSS, localStorage persistence with versioned migrations, JSON import/export, and a from-scratch SVG radar chart. Percentage-of-income bucket budgeting with goal/pool tracking and calendar-aware recurring entries.",
    image: "/serpent-ledger.png",
    fullImage: null,
    video: "/serpent-ledger-demo.mp4",
    link: null,
    github: null,
    tech: ["HTML5", "Vanilla JS", "CSS3", "SVG"],
  },
  {
    category: "web",
    title: "Spotify Clone",
    description: "A Spotify clone with a modern dashboard. Music streaming experience reimagined.",
    image: "/DashboardSpotify.png",
    video: "/DemoSpotify.mkv",
    link: null,
    github: "https://github.com/ezrelafidelynn/SpotifyClone",
    tech: ["React.js", "Node.js", "Express.js"],
  },
  {
    category: "web",
    title: "JobFlow",
    description: "Job searching web using Vue.js and Laravel as its backend, styled with DaisyUI. Seamless job search experience with modern UI.",
    image: "/JobFlow.png",
    video: "/DemoJobFlow.mkv",
    link: null,
    github: "https://github.com/ezrelafidelynn/JobFlow",
    tech: ["Vue.js", "Laravel", "DaisyUI"],
  },
  {
    category: "web",
    title: "Fynance",
    description: "Business finance made simple! A clean, intuitive app to help people track their expenses and reach their financial goals. Money management doesn't have to be complicated!",
    image: "/Fynance.png",
    video: null,
    link: "https://fynancetest.vercel.app",
    github: "https://github.com/ezrelafidelynn/Fynance",
    tech: ["Next.js"],
  },
  {
    category: "web",
    title: "TicketFlow",
    description: "Ticketing reporting website using Vue 3 and Laravel. Modern dashboard for ticket management and reporting.",
    image: "/DashboardTicketFlow.png",
    video: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/TicketFlow",
    tech: ["Vue.js", "Laravel"],
  },
  {
    category: "web",
    title: "Aegis Weather",
    description: "A life-safety PWA delivering real-time emergency alerts, air-raid warnings, earthquake feeds, and hyperlocal weather forecasts. PostGIS geofencing, Redis pub/sub alert bus, offline-first service worker, WebSocket push, and a synthesised siren via Web Audio API.",
    image: "/aegisdashboard.gif",
    video: "/aegisdemo.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/aegis-weather",
    tech: ["Next.js 15", "TypeScript", "PostGIS", "Redis", "WebSocket", "Leaflet", "Service Worker", "Web Audio API", "Docker"],
  },
  {
    category: "web",
    title: "EzChat",
    description: "A modern chat application with real-time messaging accounts! Features a sleek dark UI, typing indicators, and smooth message animations. Communication has never looked this good!",
    image: "/EzChat.png",
    video: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/EzChat",
    tech: ["React.js", "Express.js", "Socket.io"],
  },

  // ── Artificial Intelligence ─────────────────────────────────────
  {
    category: "ai",
    title: "Aegis Weather",
    description: "Real-time threat intelligence platform. AI-driven alert triage correlates live CAP 1.2 feeds, earthquake sensors, and air-quality data to surface life-safety warnings. Geospatial PostGIS queries determine impact radius and a local AI gateway enriches severity scoring.",
    image: "/aegisdashboard.gif",
    video: "/aegisdemo.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/aegis-weather",
    tech: ["Next.js 15", "TypeScript", "PostGIS", "Redis", "WebSocket", "CAP 1.2", "OmniRoute AI"],
  },
  {
    category: "ai",
    title: "Stockbit AI",
    description: "AI-powered stock trading platform with an in-app report summariser backed by a self-hosted OmniRoute AI gateway. Paste any financial report or news article and get an instant structured summary. Also features a robo-trading rule engine that fires BullMQ jobs when market conditions match user-defined triggers.",
    image: "/stockbit-ai.png",
    video: "/stockbit-ai-demo.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/stockbit-ai-integrated-fs-web",
    tech: ["Next.js 14", "TypeScript", "OmniRoute AI", "BullMQ", "Redis", "PostgreSQL", "Socket.io"],
  },
  {
    category: "ai",
    title: "CatProductive",
    description: "Cozy productivity desktop with a built-in AI chat assistant powered by a local OmniRoute gateway (OpenAI-compatible, model: auto). Chat lives inside a draggable window alongside the doodle canvas, lo-fi ambience, markdown notes, and calendar. All offline-first via localStorage.",
    image: "/CatOS - a cozy productivity desktop display.png",
    video: "/CatOS - a cozy productivity desktop demo recording.mp4",
    fullImage: null,
    link: null,
    github: "https://github.com/ezrelafidelynn/CatProductive",
    tech: ["React 19", "Vite 6", "Express 4", "OmniRoute AI", "Web Audio API", "Canvas 2D"],
  },
  {
    category: "ai",
    title: "BISINDO Sign Language Recognition Using Computer Vision",
    description: "A Deep Learning model that detects Sign language from your webcam real-time using Python.",
    image: "/BISINDO.png",
    video: null,
    link: "https://canva.link/oz8yeo98ejftjjy",
    github: null,
    tech: ["YOLOv10", "YOLOv11", "YOLOv12", "Tkinter"],
    demoLabel: "View Project",
  },

  // ── Internet of Things ──────────────────────────────────────────
  {
    category: "iot",
    title: "Automatic Curtain Slider",
    description: "A IoT prototype where when the sun comes up it will automatically slide open the curtain and closes when dark.",
    image: "/automatic-curtain-slide.jpg",
    video: null,
    link: "https://drive.google.com/file/d/1IxKnc4m9l2Dq9m3ryig5BK3SPXJ1XU7T/view?usp=sharing",
    github: null,
    tech: ["Arduino IDE", "IoT"],
    demoLabel: "View Paper",
  },
];

const CATEGORIES = [
  {
    id: "web",
    label: "Web Developer",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 19h8M11 16v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 9l2 2-2 2M11 13h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    color: "#ff7fec",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="3" stroke="#ff7fec" strokeWidth="1.5"/>
        <circle cx="4" cy="5" r="1.5" stroke="#ff7fec" strokeWidth="1.2"/>
        <circle cx="18" cy="5" r="1.5" stroke="#ff7fec" strokeWidth="1.2"/>
        <circle cx="4" cy="17" r="1.5" stroke="#ff7fec" strokeWidth="1.2"/>
        <circle cx="18" cy="17" r="1.5" stroke="#ff7fec" strokeWidth="1.2"/>
        <path d="M5.5 5.5L8.5 8.5M13.5 13.5L16.5 16.5M16.5 5.5L13.5 8.5M8.5 13.5L5.5 16.5" stroke="#ff7fec" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    id: "iot",
    label: "Internet of Things",
    color: "#ff5500",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 3v12M7 11l4 4 4-4" stroke="#ff5500" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 17h12" stroke="#ff5500" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M3 8c0-3.5 3.6-5 8-5s8 1.5 8 5" stroke="#ff5500" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 2"/>
      </svg>
    ),
  },
];

const ProjectsSection = ({ activeCategory, onCategoryChange }) => {
  const sectionRef = useRef(null);

  const handleTab = (id) => {
    onCategoryChange(id);
    // Keep the section in view without scrolling to top
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 72) {
        sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const filtered = ALL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" ref={sectionRef} className="max-w-6xl mx-auto px-8 py-12">
      {/* Section heading */}
      <h2 className="text-center text-white text-2xl font-light mb-8 tracking-wide">Projects</h2>

      {/* Category tabs */}
      <div
        className="flex items-center justify-center gap-2 mb-1 border-b"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleTab(cat.id)}
            className={`cat-tab${activeCategory === cat.id ? " active" : ""}`}
          >
            <span className={activeCategory === cat.id ? "" : "opacity-50"}>
              {cat.icon}
            </span>
            <span className="text-sm">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div className="mt-8">
        {filtered.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
