import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4";

const projects: Gallery4Item[] = [
  {
    id: "openclaw-lead-automation",
    title: "OpenClaw Lead Automation",
    description:
      "Enterprise-grade B2B lead generation pipeline built in Python. Integrates Apollo.io for prospect discovery, Hunter.io for email verification, and the Gmail API for automated outreach sequences. Handles OAuth token management, rate limiting, and structured data parsing to deliver a fully hands-off prospecting workflow.",
    href: "#",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["Python", "Apollo.io API", "Hunter.io API", "Gmail API", "OAuth 2.0"],
    features: [
      "Automated prospect discovery via Apollo.io with filters for industry, role, and company size",
      "Email verification pipeline using Hunter.io to ensure deliverability before outreach",
      "Gmail API integration for personalised email sequencing and follow-up scheduling",
      "OAuth 2.0 token management with automatic refresh and secure credential storage",
      "Rate-limit handling and retry logic to stay within API quotas",
      "Structured CSV/JSON export of enriched lead data for CRM ingestion",
    ],
  },
  {
    id: "ai-script-writer",
    title: "AI Script Writer & Highlights Generator",
    description:
      "A multi-modal AI content pipeline that takes a topic and produces a complete video script using LLM APIs, then automatically extracts and clips highlight moments from long-form footage using audio transcription (Whisper) and video processing (MoviePy). Designed to cut content production time from hours to minutes.",
    href: "#",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["Python", "OpenAI API", "Whisper", "MoviePy", "FFmpeg"],
    features: [
      "LLM-powered script generation from a single topic prompt, with tone and length control",
      "Automatic speech-to-text transcription of long-form video using OpenAI Whisper",
      "Highlight extraction engine that scores segments by keyword density and energy level",
      "Automated video clip stitching with fade transitions using MoviePy and FFmpeg",
      "Batch processing support for generating multiple clips from a single source video",
      "Output ready for direct upload to YouTube Shorts, TikTok, or Instagram Reels",
    ],
  },
  {
    id: "ai-school-portal",
    title: "AI School Portal LLM",
    description:
      "An intelligent school management portal powered by a large language model. Students and teachers can query academic data, generate reports, and get instant answers to administrative questions through a natural language interface. Built with a Python backend, LLM integration, and a clean web frontend — replacing manual lookups with conversational AI.",
    href: "#",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["Python", "FastAPI", "LLM API", "React", "PostgreSQL"],
    features: [
      "Natural language query interface allowing students and staff to ask questions in plain English",
      "LLM connected to live school database — answers about grades, schedules, and attendance are always current",
      "Automated report generation (progress reports, attendance summaries) triggered via chat",
      "Role-based access control — students, teachers, and admins see different data scopes",
      "FastAPI backend with structured prompt engineering to keep LLM responses accurate and scoped",
      "React frontend with a clean chat UI and conversation history",
    ],
  },
  {
    id: "hand-gesture-mouse",
    title: "Hand Gesture Mouse Control",
    description:
      "Real-time computer vision system written in C# that replaces the physical mouse entirely. Uses a webcam feed processed frame-by-frame with OpenCV and MediaPipe to detect hand landmarks, map finger positions to cursor coordinates, and trigger OS-level click events. Runs at 30+ FPS with sub-100ms gesture response latency.",
    href: "#",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["C#", "OpenCV", "MediaPipe", "Windows API"],
    features: [
      "21-point hand landmark detection using MediaPipe at 30+ FPS on standard webcam hardware",
      "Cursor movement mapped from index fingertip position with smoothing to eliminate jitter",
      "Left click triggered by pinch gesture (thumb + index), right click by thumb + middle finger",
      "Scroll gesture detected by two-finger swipe motion in vertical direction",
      "OS-level input injection via Windows API — works across all applications",
      "Calibration mode to adapt sensitivity and gesture thresholds per user",
    ],
  },
  {
    id: "linkedin-automation",
    title: "LinkedIn Automation Agent",
    description:
      "An AI-driven browser automation agent that mimics human workflow on LinkedIn. Built with Selenium/Playwright, it handles session persistence, respects platform rate limits, and uses LLM-generated personalised messages for connection requests and follow-ups — enabling scalable outreach without triggering anti-bot detection.",
    href: "#",
    image: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["Python", "Playwright", "Selenium", "LLM API", "SQLite"],
    features: [
      "Human-like browsing behaviour — randomised delays, scroll patterns, and mouse movement simulation",
      "LLM-generated personalised connection messages based on target profile data",
      "Session persistence with cookie management to avoid repeated logins",
      "Daily action quotas and cooldown periods to stay within LinkedIn's rate limits",
      "SQLite-backed tracking of sent requests, accepted connections, and follow-up status",
      "Automated follow-up message scheduling for accepted connections",
    ],
  },
  {
    id: "stock-market",
    title: "Stock Market App",
    description:
      "A cross-platform Flutter application for real-time stock tracking built in Dart. Features live price feeds via WebSocket APIs, smooth candlestick chart visualisations, portfolio tracking with gain/loss calculations, and a clean Material Design UI. State is managed with Provider/Riverpod for predictable updates across screens.",
    href: "#",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["Flutter", "Dart", "WebSocket", "Riverpod", "REST API"],
    features: [
      "Live stock price updates via WebSocket with sub-second latency",
      "Interactive candlestick charts with pinch-to-zoom and time range selectors (1D, 1W, 1M, 1Y)",
      "Portfolio tracker with real-time gain/loss calculations and percentage change indicators",
      "Stock search and watchlist with persistent local storage",
      "Market news feed integrated alongside chart data for each ticker",
      "Runs natively on both iOS and Android from a single Dart codebase",
    ],
  },
  {
    id: "trading-card-vault",
    title: "Trading Card Vault",
    description:
      "A digital collection manager for trading card enthusiasts. Allows users to catalogue cards by set, rarity, and condition, track portfolio value against live market prices, and visually browse their collection through a grid gallery. Built with a focus on fast search, filtering, and a collector-first UI.",
    href: "#",
    image: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST API"],
    features: [
      "Card catalogue with support for set, rarity, condition, and edition metadata",
      "Live market price integration to display current card values and total collection worth",
      "Visual grid gallery with card image previews and hover detail overlays",
      "Fast full-text search and multi-filter system (set, rarity, price range, condition)",
      "Portfolio analytics showing value trends over time with chart history",
      "Import/export collection data via CSV for backup or trading with other collectors",
    ],
  },
];

export function ProjectsSection() {
  return (
    <Gallery4
      title="Projects"
      description="Real-world applications spanning AI automation, computer vision, mobile development, and intelligent agents."
      items={projects}
    />
  );
}
