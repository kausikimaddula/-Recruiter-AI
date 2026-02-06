import Image from "next/image";
import { Flowcharts } from "@/components/Flowcharts";
import { LogoMarquee } from "@/components/LogoMarquee";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { ThemeToggle } from "@/components/ThemeToggle";

type Metric = {
  label: string;
  value: string;
  description: string;
  score: number; // 0..100 for outline width
  color: "accent1" | "accent2" | "accent3" | "primary";
};

function borderClass(color: Metric["color"]) {
  switch (color) {
    case "accent1":
      return "border-[color:var(--ra-accent-1)]";
    case "accent2":
      return "border-[color:var(--ra-accent-2)]";
    case "accent3":
      return "border-[color:var(--ra-accent-3)]";
    case "primary":
      return "border-[color:var(--ra-primary)]";
  }
}

function fillClass(color: Metric["color"]) {
  switch (color) {
    case "accent1":
      return "bg-[color:var(--ra-accent-1)]";
    case "accent2":
      return "bg-[color:var(--ra-accent-2)]";
    case "accent3":
      return "bg-[color:var(--ra-accent-3)]";
    case "primary":
      return "bg-[color:var(--ra-primary)]";
  }
}

function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: React.ReactNode;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ra-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ra-bg)]";
  if (variant === "primary") {
    return (
      <a
        href={href}
        className={
          base +
          " bg-[color:var(--ra-primary)] text-white hover:brightness-110"
        }
      >
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      className={
        base +
        " border border-black/15 bg-white/30 text-black backdrop-blur hover:bg-black/5 dark:border-white/20 dark:bg-black/20 dark:text-white dark:hover:bg-white/10"
      }
    >
      {children}
    </a>
  );
}

function ConversationBubble({
  avatarSrc,
  name,
  title,
  quote,
  className,
}: {
  avatarSrc: string;
  name: string;
  title: string;
  quote: string;
  className: string;
}) {
  return (
    <div
      className={
        "rounded-2xl border border-black/10 bg-white/80 p-4 shadow-md backdrop-blur dark:border-white/10 dark:bg-black/35 " +
        className
      }
    >
      <div className="flex items-center gap-3">
        <Image
          src={avatarSrc}
          alt={name}
          width={40}
          height={40}
          className="size-10 rounded-full"
        />
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-black dark:text-white">
            {name}
          </div>
          <div className="truncate text-xs text-[color:var(--ra-muted-2)] dark:text-[color:var(--ra-dark-secondary)]">
            {title}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
        “{quote}”
      </p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="group rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-black/30">
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-[color:var(--ra-light-primary-bg)] text-[color:var(--ra-primary)] ring-1 ring-black/5 transition group-hover:brightness-105 dark:bg-white/10 dark:ring-white/10">
          {icon}
        </div>
        <div className="text-base font-bold text-black dark:text-white">
          {title}
        </div>
      </div>
      <p className="mt-3 text-sm leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
        {body}
      </p>
    </div>
  );
}

function StatCard({
  value,
  label,
  description,
}: {
  value: string;
  label: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
      <div className="text-4xl font-black tracking-tight text-white sm:text-5xl">
        {value}
      </div>
      <div className="mt-2 text-sm font-semibold text-white/85">{label}</div>
      <div className="mt-3 text-sm leading-7 text-white/70">{description}</div>
    </div>
  );
}

export default function Home() {
  const metrics: Metric[] = [
    {
      label: "Faster Screening",
      value: "10x",
      description:
        "AI parses and ranks 250+ applications per day vs 25 manually",
      score: 70,
      color: "primary",
    },
    {
      label: "Faster Time-to-Hire",
      value: "70%",
      description: "Average hiring timeline drops from 42 days to just 12 days",
      score: 85,
      color: "accent3",
    },
    {
      label: "More Interview Capacity",
      value: "25x",
      description:
        "AI conducts 200+ automated screening interviews daily vs 8 manual calls",
      score: 92,
      color: "accent1",
    },
    {
      label: "Application Completion",
      value: "95%",
      description:
        "Smart application forms reduce candidate drop-off dramatically",
      score: 95,
      color: "accent2",
    },
    {
      label: "More Qualified Applications",
      value: "89%",
      description:
        "AI job description optimizer attracts higher-quality candidate pipelines",
      score: 89,
      color: "accent1",
    },
    {
      label: "Lower Recruitment Costs",
      value: "80%",
      description:
        "vs traditional recruiting agencies and multiple software subscriptions",
      score: 80,
      color: "accent3",
    },
    {
      label: "Reduction in Bad Hires",
      value: "50%",
      description:
        "AI skills assessment and matching improves hiring accuracy dramatically",
      score: 55,
      color: "primary",
    },
  ];

  const faqs: FAQItem[] = [
    {
      q: "How does AI screening work?",
      a: "RecruiterAI reads resumes, identifies skills and experience signals, and ranks applicants against your role requirements. You can customize the rubric so the AI matches what your team cares about.",
    },
    {
      q: "Does RecruiterAI integrate with our existing ATS?",
      a: "Yes. RecruiterAI is designed to sync candidate status, notes, and interview scheduling with popular ATS tools. If you use a custom system, we can support integrations through webhooks and APIs.",
    },
    {
      q: "What’s the pricing structure?",
      a: "Pricing is based on your hiring volume and the automation modules you enable (screening, scheduling, assessments, outreach). Start with a free trial and upgrade when you’re ready.",
    },
    {
      q: "How long does setup take?",
      a: "Most teams can launch in minutes. Build your workflow, import job roles, connect email/calendar, and publish. For multi-stage workflows, you can iterate as you hire.",
    },
    {
      q: "Is candidate data secure?",
      a: "RecruiterAI follows security best practices for data encryption, access controls, and audit logging. You control retention and permissions, and candidate data stays protected end-to-end.",
    },
  ];

  return (
    <div className="min-h-screen bg-[color:var(--ra-bg)] text-[color:var(--ra-fg)]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[color:var(--ra-bg)]/80 shadow-[0_1px_0_rgba(0,0,0,0.03)] backdrop-blur dark:border-white/10 dark:shadow-none">
        <div className="ra-container flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-[color:var(--ra-primary)] text-sm font-black text-white">
              RA
            </span>
            <span className="text-sm font-extrabold tracking-tight">RecruiterAI</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)] md:flex">
            <a className="hover:text-[color:var(--ra-primary)]" href="#how">
              How it works
            </a>
            <a className="hover:text-[color:var(--ra-primary)]" href="#results">
              Results
            </a>
            <a className="hover:text-[color:var(--ra-primary)]" href="#reach">
              Integrations
            </a>
            <a className="hover:text-[color:var(--ra-primary)]" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden sm:block">
              <ButtonLink href="#final-cta" variant="primary">
                Start Free Trial
              </ButtonLink>
            </div>
          </div>
        </div>
      </header>

      {/* Section 1: Hero + pain conversations */}
      <section className="relative overflow-hidden ra-grid">
        <div className="pointer-events-none absolute inset-0 ra-hero-glow" />
        <div className="ra-container relative py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold text-[color:var(--ra-muted)] shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/35 dark:text-white/80">
              <span className="inline-block size-2 rounded-full bg-[color:var(--ra-primary)]" />
              AI-powered recruiting platform
            </div>

            <h1 className="mt-6 text-balance text-4xl font-black tracking-tight text-black dark:text-white sm:text-5xl lg:text-6xl">
              Every Hire, Faster and Better
            </h1>
            <p className="mt-5 text-pretty text-lg leading-8 text-[color:var(--ra-muted)] dark:text-white/75">
              Stop losing great candidates to slow, manual hiring processes. Let AI handle screening,
              scheduling, and decisions.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="#final-cta" variant="primary">
                Start Hiring Smarter
              </ButtonLink>
              <ButtonLink href="#how" variant="secondary">
                See How It Works
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[color:var(--ra-muted-2)] dark:text-white/60">
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1 dark:border-white/10 dark:bg-black/20">
                Founder-friendly workflows
              </span>
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1 dark:border-white/10 dark:bg-black/20">
                HR-grade auditability
              </span>
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1 dark:border-white/10 dark:bg-black/20">
                Calendar + email automation
              </span>
            </div>
          </div>

          {/* Overlapping pain-point cards for depth */}
          <div className="relative mx-auto mt-12 max-w-5xl">
            <div className="hidden lg:block">
              <div className="pointer-events-none absolute left-0 top-6 h-24 w-24 rounded-full bg-[color:var(--ra-accent-1)]/35 blur-2xl" />
              <div className="pointer-events-none absolute right-10 top-0 h-28 w-28 rounded-full bg-[color:var(--ra-accent-2)]/30 blur-2xl" />
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <ConversationBubble
                  avatarSrc="/avatars/sarah.svg"
                  name="Sarah K."
                  title="Founder at TechStart"
                  quote="Candidates wait 3 weeks for replies while I'm juggling everything. We're losing great talent to competitors."
                  className="ra-float ra-float--y-12 ra-float--dur-8 ra-float--delay-1"
                />
              </div>
              <div className="lg:col-span-4">
                <ConversationBubble
                  avatarSrc="/avatars/rahul.svg"
                  name="Rahul M."
                  title="Hiring Manager at GrowthCo"
                  quote="Posted on LinkedIn. Got 200 applications. Skimmed through 20. Hired on gut feeling. They quit in 2 months."
                  className="ra-float ra-float--y-8 ra-float--dur-6 ra-float--delay-2"
                />
              </div>
              <div className="lg:col-span-4">
                <ConversationBubble
                  avatarSrc="/avatars/amit.svg"
                  name="Amit T."
                  title="Head of HR at ScaleUp"
                  quote="Our best candidate accepted another offer while we were still scheduling interviews. This keeps happening."
                  className="ra-float ra-float--y-12 ra-float--dur-6 ra-float--delay-3"
                />
              </div>

              <div className="lg:col-span-8 lg:col-start-3">
                <ConversationBubble
                  avatarSrc="/avatars/priya.svg"
                  name="Priya S."
                  title="CEO at InnovateLabs"
                  quote="I'm the CEO, product lead, AND now doing HR? There's zero time to read 200 resumes properly."
                  className="ra-float ra-float--y-8 ra-float--dur-8 ra-float--delay-1"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How RecruiterAI solves this */}
      <section id="how" className="py-16 sm:py-20">
        <div className="ra-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
              AI Recruiting Software That Works Like Your Own HR Team
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
              Build custom hiring workflows in minutes. No coding required.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <FeatureCard
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M4 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm12 14h4v-9h-4v9ZM6 5v14h8V5H6Z"
                  />
                </svg>
              }
              title="AI Resume Screening"
              body="Automatically parse, score, and rank applicants using a custom rubric—so you review the right people first."
            />
            <FeatureCard
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v3H2V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm15 10v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-7h20ZM6 16a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2H6Z"
                  />
                </svg>
              }
              title="Smart Interview Scheduling"
              body="Auto-send screening questions, share calendar links, and follow up—without losing candidates to delays."
            />
            <FeatureCard
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 2a7 7 0 0 1 7 7v2.1a3 3 0 0 1 2 2.83V18a3 3 0 0 1-3 3h-3.1a3 3 0 0 1-5.8 0H6a3 3 0 0 1-3-3v-4.07A3 3 0 0 1 5 11.1V9a7 7 0 0 1 7-7Zm0 2a5 5 0 0 0-5 5v2h10V9a5 5 0 0 0-5-5Zm0 15a1 1 0 0 0-.87.5h1.74A1 1 0 0 0 12 19Z"
                  />
                </svg>
              }
              title="Hiring Decision Automation"
              body="Use AI-assisted scoring and structured stages to improve quality, reduce bias, and ship offers faster."
            />
          </div>

          <div className="mt-12">
            <div className="mx-auto mb-6 max-w-3xl text-center">
              <div className="text-xs font-semibold tracking-wide text-[color:var(--ra-muted-2)] dark:text-[color:var(--ra-dark-secondary)]">
                WORKFLOW EXAMPLES
              </div>
              <h3 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-black dark:text-white">
                Automation that matches how you hire
              </h3>
            </div>
            <Flowcharts />
          </div>
        </div>
      </section>

      {/* Section 3: Impact & Results */}
      <section id="results" className="relative overflow-hidden bg-black py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_circle_at_50%_0%,rgba(59,130,246,0.28),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(177,151,252,0.20),transparent_55%)]" />

        <div className="ra-container relative">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              The RecruiterAI Advantage
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-white/70">
              Enterprise-ready speed, consistency, and measurable outcomes.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <StatCard
              value="10x"
              label="Faster Screening"
              description="AI parses and ranks 250+ applications per day vs 25 manually."
            />
            <StatCard
              value="70%"
              label="Faster Time-to-Hire"
              description="Average hiring timeline drops from 42 days to just 12 days."
            />
            <StatCard
              value="80%"
              label="Reduced Hiring Costs"
              description="Lower costs vs agencies and multiple recruiting subscriptions."
            />
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-2xl bg-white/5 p-4">
                  <div className="text-xs font-semibold text-white/60">{m.label}</div>
                  <div className="mt-2 text-2xl font-extrabold text-white">
                    {m.value}
                  </div>
                  <div
                    className={
                      "mt-4 h-10 w-full overflow-hidden rounded-xl border-2 bg-transparent " +
                      borderClass(m.color)
                    }
                    aria-hidden="true"
                  >
                    <div
                      className={"h-full rounded-xl " + fillClass(m.color)}
                      style={{ width: `${Math.max(0, Math.min(100, m.score))}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-6 text-white/65">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Hire from anywhere */}
      <section id="reach" className="py-16 sm:py-20">
        <div className="ra-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
              Hire From Anywhere
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
              RecruiterAI automatically syncs your job postings across all major platforms.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black/30">
            <LogoMarquee />
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section id="testimonials" className="py-16 sm:py-20">
        <div className="ra-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
              Teams Hiring Smarter
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
              Realistic stories from founders and hiring leads.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                avatar: "/avatars/rahul.svg",
                quote:
                  "We went from 6 weeks to hire a developer to just 10 days. RecruiterAI handled everything from screening to scheduling. Game changer for our 5-person startup.",
                name: "Rahul Mehta",
                title: "Founder",
                company: "TechStart Solutions",
              },
              {
                avatar: "/avatars/sarah.svg",
                quote:
                  "The workflow builder is the best part. We customized our process in minutes, and candidates now get updates instantly. Our acceptance rate improved within one hiring cycle.",
                name: "Sarah Kapoor",
                title: "Founder",
                company: "ScaleBridge",
              },
              {
                avatar: "/avatars/priya.svg",
                quote:
                  "RecruiterAI helped us stay consistent across interviews. The AI assessments and rubric-based scoring reduced noise and made hiring decisions clearer for the team.",
                name: "Priya Sharma",
                title: "CEO",
                company: "InnovateLabs",
              },
            ].map((t) => (
              <figure
                key={t.name}
                className={
                  "rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/30 ra-float " +
                  (t.name === "Rahul Mehta"
                    ? "ra-float--y-8 ra-float--dur-8 ra-float--delay-1"
                    : t.name === "Sarah Kapoor"
                      ? "ra-float--y-12 ra-float--dur-6 ra-float--delay-2 lg:translate-y-6"
                      : "ra-float--y-8 ra-float--dur-6 ra-float--delay-3")
                }
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="size-12 rounded-full"
                  />
                  <figcaption>
                    <div className="text-sm font-bold text-black dark:text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-[color:var(--ra-muted-2)] dark:text-[color:var(--ra-dark-secondary)]">
                      {t.title}, {t.company}
                    </div>
                  </figcaption>
                </div>
                <blockquote className="mt-4 text-sm leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                  “{t.quote}”
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section id="faq" className="py-16 sm:py-20">
        <div className="ra-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
              FAQ
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
              Everything you need to know before switching.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <section id="final-cta" className="py-16 sm:py-20">
        <div className="ra-container">
          <div className="relative overflow-hidden rounded-[32px] border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-black/30 sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_circle_at_50%_0%,rgba(59,130,246,0.25),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_10%_20%,rgba(177,151,252,0.22),transparent_55%)]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-black dark:text-white sm:text-4xl">
                Ready to Hire Better, Faster?
              </h2>
              <p className="mt-4 text-pretty text-base leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                Join 500+ companies hiring smarter with AI
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="#" variant="primary">
                  Start Free Trial
                </ButtonLink>
                <ButtonLink href="#" variant="secondary">
                  Schedule Demo
                </ButtonLink>
              </div>

              <p className="mt-6 text-xs leading-6 text-[color:var(--ra-muted-2)] dark:text-[color:var(--ra-dark-secondary)]">
                Tip: wire these buttons to your actual signup / calendar when you’re ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-[color:var(--ra-surface)] py-14 dark:border-white/10">
        <div className="ra-container">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-xl font-extrabold tracking-tight text-black dark:text-white">
                RecruiterAI
              </div>
              <p className="mt-4 max-w-xs text-sm leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                A clean workspace for tracking candidates and interviews.
              </p>
            </div>

            <div>
              <div className="text-sm font-bold text-black dark:text-white">
                Product
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                <a className="hover:text-[color:var(--ra-primary)]" href="#how">Features</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Pricing</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#reach">Integrations</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Case Studies</a>
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-black dark:text-white">
                Company
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                <a className="hover:text-[color:var(--ra-primary)]" href="#">About Us</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Careers</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Blog</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Contact</a>
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-black dark:text-white">
                Legal
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Privacy Policy</a>
                <a className="hover:text-[color:var(--ra-primary)]" href="#">Terms of Service</a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-black/10 pt-8 text-center text-sm text-[color:var(--ra-muted-2)] dark:border-white/10 dark:text-[color:var(--ra-dark-secondary)]">
            © {new Date().getFullYear()} RecruiterAI Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
