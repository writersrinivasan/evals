import Link from "next/link";
import VisitTracker from "@/components/VisitTracker";

const sections = [
  {
    href: "/what-is-an-eval",
    emoji: "🔎",
    title: "What's an Eval?",
    blurb: "The core idea in under 5 minutes, with a before/after example.",
  },
  {
    href: "/taxonomy",
    emoji: "🗂️",
    title: "The Full Taxonomy",
    blurb: "27 eval types, filterable by dimension, method, and lifecycle stage.",
  },
  {
    href: "/agentic-deep-dive",
    emoji: "🕹️",
    title: "Agentic Deep Dive",
    blurb: "What's genuinely new about evaluating agents vs. plain chat — with a live trace inspector.",
  },
  {
    href: "/maturity-model",
    emoji: "📈",
    title: "Maturity Model",
    blurb: "6 levels, from 'vibes-based' to 'eval-driven org.' Take the quiz to find your level.",
  },
  {
    href: "/build-a-pipeline",
    emoji: "🧩",
    title: "Build a Pipeline",
    blurb: "Pick an agent type, get a recommended eval stack, and see why.",
  },
  {
    href: "/quiz",
    emoji: "🏆",
    title: "The Gauntlet Quiz",
    blurb: "10 scenario questions. Earn XP, unlock a badge.",
  },
];

export default function Home() {
  return (
    <div>
      <VisitTracker slug="home" xp={5} />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl">
          <div className="pill w-fit mb-5">🧪 for builders, trainers &amp; consultants alike</div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            Your agent <span className="text-gradient">said</span> it worked.
            <br />
            How would you actually <span className="text-gradient">know</span>?
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl">
            <strong className="text-foreground">Evals</strong> are how you turn &ldquo;seems to work&rdquo; into a
            number you can trust, defend, and improve. This is an interactive, gamified field guide to every kind
            of eval used in agentic AI — what it is, why it exists, and how much it should matter to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/what-is-an-eval" className="btn-primary rounded-xl px-6 py-3 font-medium">
              Start learning →
            </Link>
            <Link href="/taxonomy" className="btn-ghost rounded-xl px-6 py-3 font-medium">
              Jump to the full taxonomy
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-10">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="card p-5">
            <p className="text-3xl font-bold text-gradient">27</p>
            <p className="text-sm text-muted mt-1">distinct eval types cataloged, across 3 facets</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-bold text-gradient">6</p>
            <p className="text-sm text-muted mt-1">levels in the eval maturity model, vibes → eval-driven org</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-bold text-gradient">0</p>
            <p className="text-sm text-muted mt-1">external dependencies — everything here runs offline, in your browser</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <h2 className="text-2xl font-semibold mb-1">Pick where to start</h2>
        <p className="text-muted mb-6">Each section is short. Visit them all to level up.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="card p-5 hover:border-primary transition-colors group flex flex-col"
            >
              <span className="text-3xl mb-3 float inline-block">{s.emoji}</span>
              <h3 className="font-semibold group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-sm text-muted mt-1 flex-1">{s.blurb}</p>
              <span className="text-sm text-primary mt-3">Open →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="card-2 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
          <div>
            <h2 className="text-xl font-semibold">The one-sentence version</h2>
            <p className="text-muted mt-2 max-w-xl">
              If you can&apos;t measure whether your agent is getting better or worse, you&apos;re not improving it —
              you&apos;re just changing it, randomly, and hoping.
            </p>
          </div>
          <Link href="/glossary" className="btn-ghost rounded-xl px-5 py-3 font-medium whitespace-nowrap">
            Browse the glossary →
          </Link>
        </div>
      </section>
    </div>
  );
}
