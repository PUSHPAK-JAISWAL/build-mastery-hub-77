import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "motion/react";
import { useState, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Star,
  GitFork,
  ExternalLink,
  Github,
  Code2,
  Mic,
  BookOpen,
  Layers,
  Loader2,
  Trophy,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RevCraft — Take the Stage. Master Your Stack." },
      {
        name: "description",
        content:
          "RevCraft: interview-focused engineering challenges. Rebuild production-inspired projects from memory and drop the mic on your next interview.",
      },
      { property: "og:title", content: "RevCraft — Take the Stage" },
      {
        property: "og:description",
        content:
          "Master your stack, one project at a time. Live GitHub challenges, philosophy, and problem statements.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RevCraft — Take the Stage" },
      {
        name: "twitter:description",
        content:
          "Interview-ready engineering challenges. Live from the RevCraft org.",
      },
    ],
  }),
  component: Index,
});

const ORG = "RevCraft";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  Java: "#f89820",
  Kotlin: "#a97bff",
  Go: "#00add8",
  Rust: "#dea584",
  Solidity: "#aa6746",
  "C++": "#f34b7d",
  Ruby: "#cc342d",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Swift: "#f05138",
};

async function fetchRepos(): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/orgs/${ORG}/repos?per_page=100&sort=updated`,
  );
  if (!res.ok) throw new Error("Failed to load repositories");
  const data = (await res.json()) as Repo[];
  return data
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count);
}

async function fetchReadme(): Promise<string> {
  const candidates = [
    `https://raw.githubusercontent.com/${ORG}/RevCraft/main/README.md`,
    `https://raw.githubusercontent.com/${ORG}/RevCraft/master/README.md`,
    `https://raw.githubusercontent.com/${ORG}/.github/main/profile/README.md`,
  ];
  for (const url of candidates) {
    const r = await fetch(url);
    if (r.ok) return r.text();
  }
  throw new Error("README not found");
}

type TabKey = "stage" | "loop" | "challenges" | "stack" | "readme";
const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "stage", label: "Stage", icon: Mic },
  { key: "loop", label: "The Loop", icon: Trophy },
  { key: "challenges", label: "Challenges", icon: Code2 },
  { key: "stack", label: "Stack", icon: Layers },
  { key: "readme", label: "Problems", icon: BookOpen },
];

function Index() {
  const [tab, setTab] = useState<TabKey>("stage");

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-background text-foreground md:h-[100dvh]">
      <StageBackdrop />
      <Header />
      <main className="relative z-10 flex-1 min-h-0">
        <AnimatePresence mode="wait">
          <motion.section
            key={tab}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto h-full w-full max-w-7xl px-5 pb-4 pt-2 md:px-10"
          >
            {tab === "stage" && <StagePanel onGo={setTab} />}
            {tab === "loop" && <LoopPanel />}
            {tab === "challenges" && <ChallengesPanel />}
            {tab === "stack" && <StackPanel />}
            {tab === "readme" && <ReadmePanel />}
          </motion.section>
        </AnimatePresence>
      </main>
      <TabBar tab={tab} setTab={setTab} />
    </div>
  );
}

/* ─────────── Stage backdrop (curtain + spotlights + bulbs) ─────────── */

function StageBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {/* deep radial floor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,oklch(0.28_0.15_25/0.55),transparent_60%)]" />
      {/* red velvet curtain sides */}
      <div className="absolute inset-y-0 left-0 w-[18vw] origin-top animate-curtain bg-[repeating-linear-gradient(90deg,oklch(0.22_0.14_25)_0px,oklch(0.32_0.18_25)_18px,oklch(0.18_0.12_25)_36px)] opacity-70 [mask-image:linear-gradient(90deg,black,transparent)]" />
      <div className="absolute inset-y-0 right-0 w-[18vw] origin-top animate-curtain bg-[repeating-linear-gradient(90deg,oklch(0.18_0.12_25)_0px,oklch(0.32_0.18_25)_18px,oklch(0.22_0.14_25)_36px)] opacity-70 [mask-image:linear-gradient(270deg,black,transparent)]" />
      {/* two spotlight cones */}
      <div
        className="absolute -top-40 left-[15%] h-[120vh] w-[38vw] origin-top animate-spotlight rounded-b-[50%] blur-2xl"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, oklch(0.85 0.15 85 / 0.35), transparent 40%)",
        }}
      />
      <div
        className="absolute -top-40 right-[15%] h-[120vh] w-[38vw] origin-top animate-spotlight rounded-b-[50%] blur-2xl [animation-delay:-3s]"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, oklch(0.65 0.24 25 / 0.35), transparent 40%)",
        }}
      />
      {/* marquee bulbs top */}
      <div className="absolute inset-x-0 top-0 flex justify-around px-4 pt-1">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full text-[oklch(0.85_0.15_85)] animate-bulb"
            style={{
              backgroundColor: "currentColor",
              animationDelay: `${(i % 6) * 0.18}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-grid opacity-25" />
      {/* film grain / vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.05_0.02_25/0.7)_100%)]" />
    </div>
  );
}

/* ─────────── Logo (redesigned, still says RevCraft) ─────────── */

function MicLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6d97a" />
          <stop offset="50%" stopColor="#e0b64a" />
          <stop offset="100%" stopColor="#8a6a1e" />
        </linearGradient>
        <linearGradient id="red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff4d4d" />
          <stop offset="100%" stopColor="#8a0f1a" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#ffe28a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffe28a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="24" r="22" fill="url(#glow)" />
      {/* mic head */}
      <rect x="22" y="8" width="20" height="30" rx="10" fill="url(#red)" stroke="url(#gold)" strokeWidth="1.5" />
      {/* mic grille lines */}
      {[13, 18, 23, 28, 33].map((y) => (
        <line key={y} x1="24" y1={y} x2="40" y2={y} stroke="#f6d97a" strokeOpacity="0.55" strokeWidth="0.6" />
      ))}
      {/* U-arc */}
      <path d="M16 30 A16 16 0 0 0 48 30" fill="none" stroke="url(#gold)" strokeWidth="2.2" strokeLinecap="round" />
      {/* stem */}
      <line x1="32" y1="46" x2="32" y2="56" stroke="url(#gold)" strokeWidth="2.4" strokeLinecap="round" />
      {/* base */}
      <ellipse cx="32" cy="58" rx="14" ry="3" fill="url(#gold)" />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <MicLogo className="h-8 w-8 drop-shadow-[0_2px_10px_oklch(0.82_0.15_85/0.55)]" />
      <span className="text-lg font-bold tracking-tight">
        Rev<span className="text-gradient-brand">Craft</span>
      </span>
    </span>
  );
}

/* ─────────── Header ─────────── */

function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative z-20 flex items-center justify-between px-5 pt-4 md:px-10 md:pt-5"
    >
      <Wordmark />
      <a
        href={`https://github.com/${ORG}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85/0.35)] bg-black/30 px-3.5 py-1.5 text-xs font-semibold text-gold backdrop-blur transition hover:border-[oklch(0.82_0.15_85/0.9)] hover:glow-gold sm:text-sm"
      >
        <Github className="h-4 w-4" /> GitHub
      </a>
    </motion.header>
  );
}

/* ─────────── Stage panel (landing) ─────────── */

function StagePanel({ onGo }: { onGo: (t: TabKey) => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 py-4 text-center md:gap-8">
      <motion.div
        initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="relative"
      >
        <div className="absolute inset-0 -z-10 animate-float-slow rounded-full bg-[radial-gradient(circle,oklch(0.82_0.15_85/0.45),transparent_65%)] blur-2xl" />
        <MicLogo className="h-32 w-32 md:h-40 md:w-40 animate-float-slow" />
      </motion.div>

      <motion.h1
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="max-w-4xl text-4xl font-black leading-[1.02] tracking-tight md:text-6xl lg:text-7xl"
      >
        Master your stack.
        <br />
        <span className="text-gradient-brand">Drop the mic.</span>
      </motion.h1>

      <motion.p
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.28, duration: 0.6 }}
        className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
      >
        Interview-focused engineering challenges. Rebuild production-inspired
        projects from memory. Then walk on stage ready.
      </motion.p>

      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <button
          onClick={() => onGo("challenges")}
          className="group inline-flex items-center gap-2 rounded-full bg-[image:linear-gradient(135deg,oklch(0.65_0.24_25),oklch(0.5_0.22_20))] px-6 py-3 text-sm font-bold text-white glow-brand transition hover:scale-[1.03]"
        >
          Take the stage
        </button>
        <button
          onClick={() => onGo("readme")}
          className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.15_85/0.4)] bg-black/30 px-6 py-3 text-sm font-bold text-gold backdrop-blur transition hover:glow-gold"
        >
          Read the problems
        </button>
      </motion.div>

      <MarqueeStrip />
    </div>
  );
}

function MarqueeStrip() {
  const words = [
    "LEARN",
    "BUILD",
    "BREAK",
    "DEBUG",
    "REBUILD",
    "MASTER",
  ];
  const row = [...words, ...words, ...words];
  return (
    <div className="mt-4 w-full max-w-3xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────── Loop panel ─────────── */

function LoopPanel() {
  const steps = [
    { word: "Learn", body: "Study the tech. Read the docs. Watch the talks." },
    { word: "Build", body: "Ship the project. From empty folder to running app." },
    { word: "Break", body: "Push it until it fails. Load, edge cases, chaos." },
    { word: "Debug", body: "Read stack traces. Instrument. Understand the why." },
    { word: "Rebuild", body: "From scratch. No solution open. From memory." },
    { word: "Master", body: "Explain it on a whiteboard. Drop the mic." },
  ];
  return (
    <div className="flex h-full flex-col justify-center py-4">
      <motion.h2
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-6 text-center text-3xl font-black tracking-tight md:text-5xl"
      >
        The Loop
      </motion.h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.word}
            initial={{ y: 30, opacity: 0, rotateX: -15 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 120, damping: 16 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group relative overflow-hidden rounded-2xl border border-[oklch(0.82_0.15_85/0.25)] bg-black/40 p-5 backdrop-blur-xl"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.82_0.15_85/0.8)] to-transparent" />
            <div className="mb-3 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[oklch(0.82_0.15_85/0.15)] font-mono text-sm font-bold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xl font-black tracking-tight">{s.word}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-[oklch(0.62_0.22_25/0.25)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
        Rebuild without the solution. That is interview-ready.
      </p>
    </div>
  );
}

/* ─────────── Challenges panel (repos) ─────────── */

function ChallengesPanel() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["repos", ORG],
    queryFn: fetchRepos,
    staleTime: 60_000,
  });

  return (
    <div className="flex h-full flex-col py-2">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3 px-1">
        <h2 className="text-2xl font-black tracking-tight md:text-3xl">
          Challenge <span className="text-gradient-brand">Catalog</span>
        </h2>
        <a
          href={`https://github.com/orgs/${ORG}/repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
        >
          Full list <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        {isLoading && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-border/40 bg-card/40"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-center text-sm">
            Couldn't load repositories. GitHub API may be rate-limited.
          </div>
        )}

        {data && data.length === 0 && (
          <div className="rounded-2xl border border-border/40 bg-card/40 p-10 text-center text-muted-foreground">
            No public repositories yet. Check back soon.
          </div>
        )}

        {data && data.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function RepoCard({ repo, index }: { repo: Repo; index: number }) {
  const langColor = repo.language ? LANG_COLORS[repo.language] ?? "#c9a24c" : "#c9a24c";
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="group relative flex h-full flex-col rounded-2xl border border-[oklch(0.32_0.05_30/0.6)] bg-black/40 p-4 backdrop-blur-xl transition hover:border-[oklch(0.82_0.15_85/0.7)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.82_0.15_85/0.6)] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[oklch(0.62_0.22_25/0.25)] text-gold">
            <Code2 className="h-4 w-4" />
          </span>
          <h3 className="truncate text-sm font-bold tracking-tight">{repo.name}</h3>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition group-hover:text-gold" />
      </div>
      <p className="mb-3 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
        {repo.description || "No description provided."}
      </p>
      <div className="mt-auto flex items-center gap-3 text-[11px] text-muted-foreground">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: langColor }} />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star className="h-3 w-3" /> {repo.stargazers_count}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="h-3 w-3" /> {repo.forks_count}
        </span>
      </div>
    </motion.a>
  );
}

/* ─────────── Stack panel ─────────── */

const STACK = [
  { group: "Backend", items: ["Node.js", "Express", "NestJS", "FastAPI", "Spring Boot"] },
  { group: "AI / ML", items: ["OpenAI", "LangChain", "Vector DBs", "RAG", "Embeddings"] },
  { group: "Blockchain", items: ["Solidity", "Hardhat", "Ethers.js", "Foundry"] },
  { group: "Mobile", items: ["React Native", "Kotlin", "Swift", "Expo"] },
  { group: "Databases", items: ["Postgres", "MongoDB", "Redis", "SQLite"] },
  { group: "Distributed", items: ["Kafka", "BullMQ", "gRPC", "WebSockets"] },
  { group: "DevOps", items: ["Docker", "Compose", "GitHub Actions", "Nginx"] },
  { group: "Frontend", items: ["React", "Next.js", "TanStack", "Tailwind"] },
];

function StackPanel() {
  return (
    <div className="flex h-full flex-col py-2">
      <motion.h2
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-4 text-2xl font-black tracking-tight md:text-3xl"
      >
        The <span className="text-gradient-brand">Stack</span>
      </motion.h2>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((g, gi) => (
            <motion.div
              key={g.group}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: gi * 0.05 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-[oklch(0.32_0.05_30/0.6)] bg-black/40 p-4 backdrop-blur"
            >
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
                {g.group}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it, i) => (
                  <motion.span
                    key={it}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: gi * 0.05 + i * 0.03 }}
                    whileHover={{ scale: 1.08 }}
                    className="rounded-full border border-[oklch(0.82_0.15_85/0.25)] bg-[oklch(0.82_0.15_85/0.08)] px-2.5 py-1 text-[11px] font-medium text-foreground/90"
                  >
                    {it}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── README panel (fetched from RevCraft/RevCraft) ─────────── */

function ReadmePanel() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["readme"],
    queryFn: fetchReadme,
    staleTime: 5 * 60_000,
  });

  const markdown = useMemo(() => data ?? "", [data]);

  return (
    <div className="flex h-full flex-col py-2">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-2xl font-black tracking-tight md:text-3xl">
          Problem <span className="text-gradient-brand">Statements</span>
        </h2>
        <a
          href={`https://github.com/${ORG}/RevCraft`}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-gold hover:underline"
        >
          Source ↗
        </a>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-[oklch(0.32_0.05_30/0.5)] bg-black/40 p-5 backdrop-blur-xl md:p-7">
        {isLoading && (
          <div className="flex items-center justify-center py-10 text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading README…
          </div>
        )}
        {error && (
          <p className="text-sm text-muted-foreground">
            Couldn't load the README. Try{" "}
            <a
              className="text-gold underline"
              href={`https://github.com/${ORG}/RevCraft`}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        )}
        {data && (
          <article className="prose-stage">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
          </article>
        )}
      </div>
    </div>
  );
}

/* ─────────── Bottom tab bar ─────────── */

function TabBar({ tab, setTab }: { tab: TabKey; setTab: (t: TabKey) => void }) {
  return (
    <nav className="relative z-20 px-3 pb-4 pt-2 md:px-10 md:pb-6">
      <div className="mx-auto flex max-w-3xl items-center justify-around gap-1 rounded-full border border-[oklch(0.82_0.15_85/0.3)] bg-black/60 p-1.5 backdrop-blur-xl">
        {TABS.map((t) => {
          const active = tab === t.key;
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="relative flex flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-bold uppercase tracking-wider transition sm:text-xs"
            >
              {active && (
                <motion.span
                  layoutId="tabpill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[image:linear-gradient(135deg,oklch(0.65_0.24_25),oklch(0.5_0.22_20))] glow-brand"
                />
              )}
              <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-gold"}`} />
              <span className={active ? "text-white" : "text-muted-foreground"}>
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
