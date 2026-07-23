import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Star,
  GitFork,
  ExternalLink,
  Github,
  Code2,
  Sparkles,
  Zap,
  Terminal,
  ArrowRight,
  Circle,
} from "lucide-react";
import logoAsset from "@/assets/revcraft-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RevCraft — Build. Learn. Master." },
      {
        name: "description",
        content:
          "RevCraft is a collection of interview-focused engineering challenges. Revise modern stacks by rebuilding production-inspired projects from memory.",
      },
      { property: "og:title", content: "RevCraft — Build. Learn. Master." },
      {
        property: "og:description",
        content:
          "Master your stack, one project at a time. Backend, AI, blockchain, mobile — interview-ready challenges.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
  return data.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count);
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <BackgroundFX />
      <Nav />
      <Hero />
      <Stats />
      <Philosophy />
      <ReposSection />
      <TechStack />
      <Footer />
    </div>
  );
}

function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute left-1/2 top-0 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.55_0.24_275_/_0.25),transparent_70%)] animate-aurora" />
      <div className="absolute bottom-0 right-0 h-[40rem] w-[40rem] translate-x-1/3 translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,oklch(0.7_0.18_245_/_0.2),transparent_70%)] animate-aurora" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
    </div>
  );
}

function Nav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-40 border-b border-border/40 bg-background/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logoAsset.url} alt="RevCraft" className="h-9 w-9 rounded-md" />
          <span className="text-lg font-semibold tracking-tight">
            Rev<span className="text-gradient-brand">Craft</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#philosophy" className="transition hover:text-foreground">Philosophy</a>
          <a href="#challenges" className="transition hover:text-foreground">Challenges</a>
          <a href="#stack" className="transition hover:text-foreground">Stack</a>
        </nav>
        <a
          href={`https://github.com/${ORG}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-4 py-2 text-sm font-medium transition hover:border-primary/60 hover:bg-secondary"
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative">
      <motion.div
        style={{ y, opacity }}
        className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-32 text-center md:pt-36 md:pb-44"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Interview-ready engineering challenges
        </motion.div>

        <motion.img
          src={logoAsset.url}
          alt="RevCraft logo"
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 h-28 w-28 rounded-2xl animate-float-slow"
          style={{ filter: "drop-shadow(0 20px 40px oklch(0.55 0.24 275 / 0.5))" }}
        />

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
        >
          Master your stack,
          <br />
          <span className="text-gradient-brand">one project at a time.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          A collection of interview-focused engineering challenges. Revise modern
          technologies by rebuilding production-inspired projects — from memory.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#challenges"
            className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-brand)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:scale-[1.02]"
          >
            Explore challenges
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href={`https://github.com/${ORG}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:border-primary/60"
          >
            <Github className="h-4 w-4" /> Star on GitHub
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          Build · Learn · Master
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stats() {
  const { data } = useQuery({ queryKey: ["repos", ORG], queryFn: fetchRepos });
  const totalRepos = data?.length ?? 0;
  const totalStars = data?.reduce((s, r) => s + r.stargazers_count, 0) ?? 0;
  const langs = new Set(data?.map((r) => r.language).filter(Boolean) as string[]);

  const items = [
    { label: "Challenges", value: totalRepos || "—" },
    { label: "Total Stars", value: totalStars || "—" },
    { label: "Languages", value: langs.size || "—" },
    { label: "Categories", value: 9 },
  ];

  return (
    <section className="relative border-y border-border/40 bg-secondary/20 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-4xl font-bold tracking-tight text-gradient-brand md:text-5xl">
              {it.value}
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {it.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  const steps = ["Learn", "Build", "Break", "Debug", "Rebuild", "Master"];
  return (
    <section id="philosophy" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="grid gap-16 md:grid-cols-2 md:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Zap className="h-3 w-3 text-primary" /> Philosophy
          </div>
          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Real confidence comes from{" "}
            <span className="text-gradient-brand">rebuilding from memory.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Learning a technology once isn't enough. Each RevCraft challenge is a
            standalone, production-inspired project you can complete in hours —
            covering the concepts that show up in real engineering interviews.
          </p>
          <ul className="mt-8 space-y-3 text-muted-foreground">
            {[
              "Revise technologies before interviews",
              "Learn architecture through practice",
              "Strengthen debugging and problem-solving",
              "Understand engineering trade-offs",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Circle className="mt-1.5 h-2 w-2 flex-shrink-0 fill-current text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-[image:var(--gradient-brand-soft)] blur-3xl" />
          <div className="rounded-3xl border border-border/60 bg-card/40 p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Terminal className="h-3.5 w-3.5" /> the loop
            </div>
            <div className="space-y-3">
              {steps.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-4 rounded-xl border border-border/40 bg-secondary/30 px-4 py-3"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-semibold tracking-tight">{s}</span>
                  {i < steps.length - 1 && (
                    <ArrowRight className="ml-auto h-4 w-4 text-primary" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReposSection() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["repos", ORG],
    queryFn: fetchRepos,
  });

  return (
    <section id="challenges" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Code2 className="h-3 w-3 text-primary" /> Challenge Catalog
          </div>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Every repo. <span className="text-gradient-brand">Live from GitHub.</span>
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Auto-synced from the RevCraft organization. Pick a challenge, clone
            it, and rebuild it end-to-end.
          </p>
        </div>
        <a
          href={`https://github.com/orgs/${ORG}/repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          View all on GitHub <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-52 animate-pulse rounded-2xl border border-border/40 bg-card/40"
            />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-8 text-center">
          <p className="text-destructive-foreground">
            Couldn't load repositories right now. GitHub's API might be rate-limited.
          </p>
          <a
            href={`https://github.com/${ORG}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm underline"
          >
            Browse on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {data && data.length === 0 && (
        <div className="rounded-2xl border border-border/40 bg-card/40 p-12 text-center text-muted-foreground">
          No public repositories yet. Check back soon — challenges are on the way.
        </div>
      )}

      {data && data.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((repo, i) => (
            <RepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

function RepoCard({ repo, index }: { repo: Repo; index: number }) {
  const langColor = repo.language ? LANG_COLORS[repo.language] ?? "#8b8fa8" : "#8b8fa8";
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative flex h-full flex-col rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-xl transition hover:border-primary/50"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-2xl bg-[image:var(--gradient-brand-soft)]" />
      </div>

      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[image:var(--gradient-brand)] text-white shadow-[var(--shadow-glow)]">
            <Code2 className="h-4 w-4" />
          </div>
          <h3 className="truncate text-base font-semibold tracking-tight">
            {repo.name}
          </h3>
        </div>
        <ExternalLink className="h-4 w-4 flex-shrink-0 text-muted-foreground transition group-hover:text-primary" />
      </div>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {repo.description || "No description provided."}
      </p>

      {repo.topics && repo.topics.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/50 bg-secondary/40 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 border-t border-border/40 pt-4 text-xs text-muted-foreground">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: langColor }}
            />
            {repo.language}
          </div>
        )}
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5" />
          {repo.stargazers_count}
        </div>
        <div className="flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" />
          {repo.forks_count}
        </div>
        {repo.archived && (
          <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-[10px]">
            archived
          </span>
        )}
      </div>
    </motion.a>
  );
}

function TechStack() {
  const groups = [
    { title: "Backend", items: ["Spring Boot", "NestJS", "FastAPI", "VWeb"] },
    { title: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
    { title: "Mobile", items: ["Expo (React Native)"] },
    { title: "AI / ML", items: ["TensorFlow", "Scikit-learn", "LangChain", "LangGraph", "RAG", "Ollama"] },
    { title: "Blockchain", items: ["Solidity"] },
    { title: "DevOps", items: ["Docker", "Docker Compose", "GitHub Actions", "Nginx"] },
    { title: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "ChromaDB"] },
    { title: "Distributed", items: ["Redis", "Kafka", "BullMQ"] },
  ];
  return (
    <section id="stack" className="relative border-t border-border/40 bg-secondary/10">
      <div className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Terminal className="h-3 w-3 text-primary" /> The Stack
          </div>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Everything you'll <span className="text-gradient-brand">practice.</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur transition hover:border-primary/50"
            >
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gradient-brand">
                {g.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-border/40 bg-secondary/40 px-2 py-1 text-xs text-muted-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2.5">
          <img src={logoAsset.url} alt="RevCraft" className="h-7 w-7 rounded-md" />
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} RevCraft. Happy building 🚀
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href={`https://github.com/${ORG}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-foreground">
            <Github className="h-4 w-4" /> {ORG}
          </a>
          <span className="font-mono text-xs uppercase tracking-[0.3em]">
            Build · Learn · Master
          </span>
        </div>
      </div>
    </footer>
  );
}
