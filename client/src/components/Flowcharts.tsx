"use client";

import { useMemo, useRef } from "react";
import { useInView } from "@/lib/useInView";

type NodeKind = "event" | "action" | "decision" | "outcome";

type FlowNode = {
  kind: NodeKind;
  title: string;
  subtitle?: string;
};

type FlowchartSpec = {
  label: string;
  title: string;
  benefit: string;
  nodes: FlowNode[];
};

function nodeStyles(kind: NodeKind) {
  switch (kind) {
    case "event":
      return "bg-[color:var(--ra-accent-1)] text-black";
    case "action":
      return "bg-[color:var(--ra-accent-2)] text-black";
    case "outcome":
      return "bg-[color:var(--ra-accent-3)] text-black";
    case "decision":
      return "bg-[color:var(--ra-primary)] text-white";
  }
}

function FlowNodeView({ node, index, active }: { node: FlowNode; index: number; active: boolean }) {
  const base =
    "relative w-full rounded-2xl px-4 py-3 shadow-sm ring-1 ring-white/10 transition duration-500 will-change-transform";

  const reveal = active
    ? "translate-y-0 opacity-100"
    : "translate-y-3 opacity-0";

  const transitionDelay = `${Math.min(index * 90, 540)}ms`;

  if (node.kind === "decision") {
    return (
      <div className="relative flex w-full items-center justify-center">
        <div
          className={
            "size-28 rotate-45 rounded-2xl shadow-sm transition duration-500 " +
            reveal +
            " " +
            nodeStyles(node.kind)
          }
          style={{ transitionDelay }}
        />
        <div
          className={
            "pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-sm font-semibold transition duration-500 " +
            reveal +
            ""
          }
          style={{ transitionDelay }}
        >
          <div className="-rotate-45">
            <div>{node.title}</div>
            {node.subtitle ? (
              <div className="mt-1 text-xs font-medium text-white/90">
                {node.subtitle}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={base + " " + nodeStyles(node.kind) + " " + reveal}
      style={{ transitionDelay }}
    >
      <div className="text-sm font-semibold">{node.title}</div>
      {node.subtitle ? (
        <div className="mt-1 text-xs font-medium opacity-90">{node.subtitle}</div>
      ) : null}
    </div>
  );
}

function Connector({ active, index }: { active: boolean; index: number }) {
  const reveal = active ? "opacity-100" : "opacity-0";
  const transitionDelay = `${Math.min(index * 90, 540)}ms`;
  return (
    <div
      className={
        "mx-auto my-2 h-6 w-px bg-white/35 transition duration-500 " +
        reveal
      }
      style={{ transitionDelay }}
      aria-hidden="true"
    />
  );
}

function FlowchartCard({ spec }: { spec: FlowchartSpec }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { threshold: 0.2, once: true });

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-gradient-to-b from-black to-[color:var(--ra-dark-secondary-bg)] p-6 shadow-lg ring-1 ring-white/10"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
            <span className="inline-block size-2 rounded-full bg-[color:var(--ra-accent-1)]" />
            {spec.label}
          </div>
          <h3 className="mt-3 text-lg font-semibold text-white">{spec.title}</h3>
        </div>
      </div>

      <div className="mt-6">
        {spec.nodes.map((node, i) => (
          <div key={i} className="flex flex-col items-center">
            <FlowNodeView node={node} index={i} active={inView} />
            {i < spec.nodes.length - 1 ? (
              <Connector active={inView} index={i} />
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-7 text-white/85">
        <span className="font-semibold text-white">Benefit:</span> {spec.benefit}
      </div>
    </div>
  );
}

export function Flowcharts() {
  const specs = useMemo<FlowchartSpec[]>(
    () => [
      {
        label: "Screen + Schedule",
        title: "Automated Candidate Screening & Interview Scheduling",
        benefit: "Screen 250+ applications in minutes vs. 8 hours manually",
        nodes: [
          { kind: "event", title: "New Application", subtitle: "Submitted" },
          { kind: "action", title: "AI Resume Screening", subtitle: "Ranks top 20%" },
          {
            kind: "action",
            title: "Auto-send screening questions",
            subtitle: "Email to qualified candidates",
          },
          {
            kind: "decision",
            title: "Qualification score",
            subtitle: "> 75%?",
          },
          {
            kind: "outcome",
            title: "YES → Auto-schedule interview",
            subtitle: "Calendar link",
          },
          {
            kind: "outcome",
            title: "NO → Thank you email",
            subtitle: "Keep in talent pool",
          },
          {
            kind: "action",
            title: "Interview scheduled",
            subtitle: "Reminder 24 hours before",
          },
        ],
      },
      {
        label: "Multi-stage Hiring",
        title: "Multi-Stage Interview Process Automation",
        benefit: "Reduce time-to-hire from 42 days to 12 days",
        nodes: [
          { kind: "event", title: "Candidate accepts invite" },
          {
            kind: "action",
            title: "Round 1: AI video interview",
            subtitle: "Technical screening + assessment",
          },
          {
            kind: "action",
            title: "AI scores responses",
            subtitle: "Custom rubric",
          },
          { kind: "decision", title: "Score", subtitle: "> 80%?" },
          {
            kind: "outcome",
            title: "YES → Auto-schedule Round 2",
            subtitle: "With hiring manager",
          },
          {
            kind: "action",
            title: "Hiring manager interview",
            subtitle: "Decision",
          },
          { kind: "decision", title: "Hire or Reject?" },
          {
            kind: "outcome",
            title: "HIRE → Offer letter",
            subtitle: "Welcome kit automatically",
          },
          {
            kind: "outcome",
            title: "REJECT → Personalized rejection",
            subtitle: "Future opportunities note",
          },
          {
            kind: "outcome",
            title: "NO → Auto-rejection email",
            subtitle: "Constructive feedback",
          },
        ],
      },
      {
        label: "Pipeline Nurture",
        title: "Passive Candidate Re-engagement System",
        benefit: "Build a qualified talent pipeline automatically - never start from zero",
        nodes: [
          {
            kind: "event",
            title: "Candidate rejected",
            subtitle: "Scored 60–74%",
          },
          {
            kind: "action",
            title: "Add to Future Talent database",
            subtitle: "Long-term nurturing",
          },
          { kind: "action", title: "Wait 3 months", subtitle: "Automated" },
          { kind: "decision", title: "New relevant role?" },
          {
            kind: "outcome",
            title: "YES → Personalized re-engagement",
            subtitle: "Mentions new role",
          },
          { kind: "decision", title: "Interested in applying?" },
          {
            kind: "outcome",
            title: "YES → Fast-track to interview",
            subtitle: "Skip initial screening",
          },
          {
            kind: "outcome",
            title: "NO RESPONSE → Continue in pool",
            subtitle: "Check next quarter",
          },
          {
            kind: "outcome",
            title: "NO → Check again next quarter",
            subtitle: "Automatically",
          },
        ],
      },
    ],
    [],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {specs.map((spec) => (
        <FlowchartCard key={spec.title} spec={spec} />
      ))}
    </div>
  );
}
