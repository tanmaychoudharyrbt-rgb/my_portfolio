export const projectsData = [
  {
    id: "campussignal",
    number: "01",
    title: "CampusSignal",
    subtitle: "Slack Action Digest & Local AI Assistant",
    tagline: "Track 1: Best Open-Source AI Project · Hacktoberfest Hack Day, Pune",
    type: "Team Hackathon Project",
    period: "October 2024",
    status: "Completed / Hackathon Winner",
    github: "https://github.com/tanmaychoudharyrbt-rgb/Blue_Axolotls",
    demo: null,
    summary:
      "A local-first announcement intelligence pipeline that extracts actionable deadlines, exam notices, and required tasks from high-traffic Slack channels, synthesizing them into structured digests, variable-speed TTS voice notes, and calendar sync.",
    problem:
      "Students and university faculty frequently miss crucial notices—such as sudden assignment deadline changes, exam schedule alterations, and administrative requirements—because high-volume Slack channels drown critical updates in conversational noise.",
    solution:
      "CampusSignal ingests Slack messages via Socket Mode, applies hash-based deduplication, and processes content locally through an open-weight Qwen LLM using Ollama. It outputs structured JSON facts, urgency rankings, speed-adjustable voice digests (Kokoro TTS), and 1-click Google/Outlook calendar synchronization.",
    myContribution: [
      "Engineered real-time Slack Socket Mode integration and event listener architecture.",
      "Built message deduplication engine (exact & hash-based) to eliminate duplicate announcements.",
      "Developed keyword taxonomy, categorization tagging, and initial notification trigger systems.",
      "Created the initial Streamlit dashboard interface and structured SQLite persistence layer.",
      "Debugged asynchronous message processing and resolved payload repetition in the listener loop."
    ],
    technologies: [
      "Python",
      "Slack Socket Mode",
      "Ollama (Qwen LLM)",
      "Streamlit",
      "SQLite",
      "Kokoro TTS",
      "Google & Outlook Calendar APIs"
    ],
    highlights: [
      "Zero-cloud inference using local open-weight LLMs to safeguard university privacy",
      "Ovular audio player component with 0.25x - 3.0x variable playback speed",
      "Deterministic structured schema extraction with zero hallucinated dates",
      "Awarded Best Open-Source AI Project (Track 1) at Hacktoberfest Pune"
    ]
  },
  {
    id: "perplexity-explorer",
    number: "02",
    title: "Perplexity Explorer",
    subtitle: "Tactile Paper Portfolio & Procedural Physics Concept",
    tagline: "Creative Development & Interactive Mathematics Experiment",
    type: "Personal Creative Experiment",
    period: "2024",
    status: "Active Research",
    github: "https://github.com/tanmaychoudharyrbt-rgb/Perplexity-Explorer",
    demo: null,
    summary:
      "An experimental, tactile browser experience exploring procedural canvas physics, dynamic water caustics, real-time Web Audio API frequency synthesis, and SVG paper-grain displacement filters.",
    problem:
      "Modern web portfolios have largely converged on homogeneous SaaS-card layouts. I wanted to experiment with how tactile physical materials, fluid dynamics, and procedural audio can create a deeply memorable digital object.",
    solution:
      "Engineered a dynamic canvas liquid intro with particle wave simulation, realistic stationery textures using SVG turbulence filters (`feTurbulence`, `feDiffuseLighting`), an interactive animated companion with state machines, and real-time audio generation without external sound assets.",
    myContribution: [
      "Architected procedural canvas particle fluid splash and ripple caustics.",
      "Built custom Web Audio synthesizer for tactile click and splash audio feedback.",
      "Implemented realistic paper cardstock textures using SVG displacement shaders.",
      "Authored interactive character physics and responsive layout engine."
    ],
    technologies: [
      "TypeScript",
      "Canvas 2D API",
      "Web Audio API",
      "SVG Filter Shaders",
      "CSS 3D Transforms"
    ],
    highlights: [
      "100% procedural sound design generated mathematically in real time",
      "Zero heavy 3D engine overhead—pure 60fps canvas math and SVG shaders",
      "Tactile skeuomorphic details including torn washi tape, stamps, and binder margins"
    ]
  },
  {
    id: "dom-examples",
    number: "03",
    title: "MDN dom-examples",
    subtitle: "Systems & AI Open-Source Contributions",
    tagline: "Contributing to Upstream Web Platform Standards & DOM APIs",
    type: "Open Source Contribution",
    period: "2024",
    status: "Contributed (Fork: ~10 Tasks)",
    github: "https://github.com/tanmaychoudharyrbt-rgb/dom-examples",
    upstream: "https://github.com/S-AI-Projects/dom-examples",
    summary:
      "Active open-source contributions to MDN DOM and Web API demonstration examples under the Systems & AI project, resolving implementation quirks, verifying test suites, and enhancing accessibility.",
    problem:
      "Web API reference examples must adhere to rigorous browser standards, accurate parameter handling, and modern accessibility guidelines so that thousands of developers learning web standards get error-free code.",
    solution:
      "Navigated large existing legacy codebases, analyzed automated course test harnesses (`tests/course`), fixed syntax and runtime bugs, and contributed clean, modular pull requests.",
    myContribution: [
      "Resolved duplicate ScrollToOptions initialization edge cases in window scrolling examples.",
      "Authored keyboard accessibility verification tests for CSS Painting API demonstrations.",
      "Validated DOM event bubbling behavior across multiple sample applications.",
      "Collaborated via structured Git branch workflows (`pr-51`, `pr-52`, `pr-53`), passing automated regression test suites."
    ],
    technologies: [
      "JavaScript (ESNext)",
      "DOM & Web APIs",
      "CSS Painting API",
      "Automated Testing Suites",
      "Git & GitHub Workflows"
    ],
    highlights: [
      "Hands-on experience reading and modifying unfamiliar enterprise codebases",
      "Deep understanding of browser DOM specification edge cases and accessibility",
      "Practiced disciplined Git branching, PR etiquette, and commit history management"
    ]
  }
];
