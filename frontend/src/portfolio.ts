export const profile = {
  email: "nrao1210@terpmail.umd.edu",
  github: "https://github.com/NRao0158",
  linkedin: "https://linkedin.com/in/nihalraoumdcs",
  availability: "U.S. Citizen · Open for Summer/Fall 2027 & Winter 2028",
  subtitle: "CS & Robotics @ UMD — Building 3D Perception & Fault-Tolerant Backend Systems",
};

export const research = {
  organization: "UMD Perception & Robotics Group",
  mentor: "Dr. Cornelia Fermüller",
  role: "Undergraduate Researcher",
  dates: "Sept. 2026 – Present",
  bullets: [
    "Implemented and tuned differentiable rendering and adaptive density control in PyTorch-based 3D Gaussian Splatting (3DGS) and event-aided radiance field pipelines for high-speed UAV reconstruction under motion blur and noisy VIO priors.",
    "Developed Python and OpenCV SE(3) pose-drift, motion-blur, and camera-calibration diagnostic tooling across 12+ autonomous drone flight sequences to isolate trajectory error, exposure blur, and sensor calibration mismatch during evaluation.",
    "Co-developed decoupled external memory retrieval and uncertainty-gated action reranking modules for frozen vision-language-action (VLA) manipulation policies, targeting long-horizon task recovery without full-policy retraining across rollouts.",
  ],
  stack: ["PyTorch", "3DGS", "OpenCV", "SE(3)", "VLA"],
};

export const advising = {
  organization: "BigThinkAI Club (UMD TerpAdvisr)",
  role: "Software Developer, Degree Requirements",
  dates: "Oct. 2026 – Dec. 2026",
  bullets: [
    "Co-developed a schema-validated 128-rule JSON knowledge base spanning all 5 UMD CS specializations, modeling boolean and credit-allocation constraints (all_of, any_of, n_of) integrated directly with the team's 355-course advising catalog.",
    "Translated UMD CS advising-office policy clarifications into machine-readable eligibility rules, resolving invalid Machine Learning and Quantum track rejections and validating rule updates through automated regression testing in continuous integration.",
  ],
  stack: ["JSON", "Schema validation", "Regression testing", "CI"],
};

export type Project = {
  id: string;
  name: string;
  category: string;
  date: string;
  description: string;
  metrics: { value: string; label: string }[];
  architecture: string[];
  stack: string[];
  bullets: string[];
  links: { label: string; url: string; primary?: boolean }[];
  note?: string;
};

export const featured: Project[] = [
  {
    id: "terpcop", name: "TerpCop", category: "Transactional systems", date: "Dec. 2026",
    description: "Transactional FastAPI/PostgreSQL auctions, retry-safe Supabase Storage publishing, and Gemini photo-to-listing drafts.",
    metrics: [{ value: "HTTP 409", label: "Concurrent bid conflicts" }, { value: "HTTP 403", label: "Authorization checks" }],
    architecture: ["React", "FastAPI", "PostgreSQL"],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase", "Gemini"],
    bullets: [
      "Implemented transactional auction and checkout workflows with FastAPI and PostgreSQL, handling concurrent-bid conflicts (HTTP 409), role-based authorization checks (HTTP 403), and idempotent retries across automated PostgreSQL integration tests.",
      "Built retry-safe multi-image listing publishing using FastAPI, PostgreSQL, and Supabase Storage with per-draft idempotency keys, JPEG validation and re-encoding, and automated orphan-upload cleanup under interrupted network requests.",
      "Integrated the Gemini multimodal vision pipeline with React and FastAPI to convert seller photos into structured listing titles, descriptions, categories, and automated market price suggestions across an authenticated campus marketplace.",
    ],
    links: [{ label: "Repo", url: "https://github.com/Yeezuzz/terpcop-demo", primary: true }, { label: "My Commits", url: "https://github.com/Yeezuzz/terpcop-demo/commits?author=NRao0158" }],
  },
  {
    id: "interceptiq", name: "InterceptIQ", category: "Event processing · ML", date: "Oct. 2026",
    description: "Containerized event processing with a transactional outbox, idempotent consumers, and time-split ML over 21,000 synthetic packages.",
    metrics: [{ value: "0.321 AP", label: "Shipment-risk prediction" }, { value: "2.1x", label: "Prevalence baseline" }],
    architecture: ["FastAPI", "PostgreSQL outbox", "RabbitMQ"],
    stack: ["Python", "FastAPI", "PostgreSQL", "RabbitMQ", "Docker", "scikit-learn", "Streamlit"],
    bullets: [
      "Built a containerized event-processing backend using FastAPI, PostgreSQL transactional outbox, and RabbitMQ idempotent consumers, validating full-stream replay deduplication, restart durability, and broker-outage recovery in integration tests.",
      "Trained a chronological time-split scikit-learn shipment-risk pipeline over 21,000 synthetic packages with cross-facility shift evaluation, achieving 0.321 average precision (2.1x prevalence baseline) served through an interactive Streamlit replay interface.",
    ],
    links: [{ label: "Repo", url: "https://github.com/NRao0158/interceptiq-shipment-risk" }, { label: "Live Demo", url: "https://nihal-interceptiq.streamlit.app/", primary: true }],
    note: "The live Streamlit prediction/replay demo is separate from the local Docker backend; the API, database, and queue are not publicly deployed.",
  },
  {
    id: "spaceboard", name: "SpaceBoard", category: "Real-time collaboration", date: "Nov. 2026",
    description: "Deployed multiplayer Markdown canvas with persistent spatial state, live cursors, concurrent edits, and Claude board recaps.",
    metrics: [{ value: "RecordRoom", label: "Persistent canvas state" }, { value: "PresenceRoom", label: "Live cursor presence" }],
    architecture: ["React", "WebSockets", "Durable Objects"],
    stack: ["React", "TypeScript", "WebSockets", "Durable Objects", "Claude"],
    bullets: [
      "Built and deployed a real-time multiplayer Markdown sticky-note canvas using WebSockets and Durable Objects (RecordRoom, PresenceRoom) supporting live cursor presence, persistent spatial state, and last-write-wins concurrent edit synchronization.",
      "Integrated authenticated user sessions and an Anthropic Claude summarization pipeline generating grounded board-wide recaps, validated across automated multi-client synchronization, concurrent-edit, and state-consistency integration test suites.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/NRao0158/spaceboard" }, { label: "Live Demo", url: "https://spaceboard-nihal.app.space/", primary: true }],
  },
  {
    id: "sentinel", name: "Sentinel", category: "Predictive maintenance", date: "Oct. 2026",
    description: "Causal predictive maintenance on 200 NASA C-MAPSS simulated turbofan engine histories, with engine-disjoint evaluation.",
    metrics: [{ value: "0.949 AP", label: "30-cycle failure prediction" }, { value: "66%", label: "RUL MAE reduction · 38.0 → 12.9 cycles" }],
    architecture: ["Telemetry", "Causal features", "Batch scoring"],
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "Streamlit"],
    bullets: [
      "Built a predictive-maintenance pipeline on NASA C-MAPSS simulated turbofan telemetry (200 engine histories) using causal sensor feature engineering, strict engine-disjoint splits, batch scoring, historical fleet replay, and threshold alerting.",
      "Achieved 0.949 average precision for 30-cycle imminent-failure prediction across 100 held-out test engines while reducing remaining-useful-life (RUL) mean absolute error by 66% versus median baseline (38.0 down to 12.9 cycles).",
    ],
    links: [{ label: "GitHub", url: "https://github.com/NRao0158/sentinel-predictive-maintenance", primary: true }],
  },
];

export const stackGroups = [
  { label: "Languages", items: ["Python", "C++", "Java", "TypeScript", "JavaScript", "SQL (PostgreSQL, CTEs, Window Functions)", "HTML/CSS"] },
  { label: "Robotics / CV / ML", items: ["PyTorch", "OpenCV", "3D Gaussian Splatting (3DGS)", "SE(3)", "VIO", "scikit-learn", "NumPy", "pandas", "Streamlit"] },
  { label: "Backend & Systems", items: ["FastAPI", "REST APIs", "WebSockets", "RabbitMQ", "React", "Vite", "Supabase", "Durable Objects", "SQLite", "Docker", "Linux", "Git", "GitHub Actions (CI/CD)", "pytest", "AWS Lambda"] },
];


export const certifications = ["Microsoft Azure AI Engineer (AI-102)"];
export const activities = ["UMD App Dev Club", "Do Quantum", "UMD Club Tennis"];
