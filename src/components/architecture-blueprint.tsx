"use client";

import { motion } from "framer-motion";
import type { BlueprintKind } from "@/lib/mdx";
import { cn } from "@/lib/utils";

interface BlueprintNode {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: "cyan" | "emerald" | "indigo";
}

interface BlueprintEdge {
  d: string;
  accent?: "cyan" | "emerald" | "indigo";
}

interface BlueprintConfig {
  badge: string;
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
}

const BLUEPRINTS: Record<BlueprintKind, BlueprintConfig> = {
  formatter: {
    badge: "ZERO-DEPS PIPELINE",
    nodes: [
      { x: 18, y: 58, w: 92, h: 52, label: "Raw Input", sub: "paste / edit", accent: "cyan" },
      { x: 146, y: 58, w: 108, h: 52, label: "Cursor Engine", sub: "offset math", accent: "indigo" },
      { x: 290, y: 26, w: 92, h: 46, label: "Formatter", sub: "4-4-4 / ₹", accent: "cyan" },
      { x: 290, y: 96, w: 92, h: 46, label: "Checksum", sub: "D₅ / Mod-36", accent: "emerald" },
    ],
    edges: [
      { d: "M 110 84 L 146 84", accent: "cyan" },
      { d: "M 254 74 C 272 74 272 49 290 49", accent: "indigo" },
      { d: "M 254 94 C 272 94 272 119 290 119", accent: "emerald" },
    ],
  },
  vetaxis: {
    badge: "CLINIC + FIELD OPS",
    nodes: [
      { x: 18, y: 58, w: 94, h: 52, label: "Flutter App", sub: "Play Store", accent: "emerald" },
      { x: 150, y: 58, w: 96, h: 52, label: "Go REST API", sub: "auth · billing", accent: "cyan" },
      { x: 286, y: 26, w: 96, h: 46, label: "PostgreSQL", sub: "rx · stock", accent: "indigo" },
      { x: 286, y: 96, w: 96, h: 46, label: "AWS Cloud", sub: "field tasks", accent: "emerald" },
    ],
    edges: [
      { d: "M 112 84 L 150 84", accent: "emerald" },
      { d: "M 246 74 C 266 74 266 49 286 49", accent: "cyan" },
      { d: "M 246 94 C 266 94 266 119 286 119", accent: "emerald" },
    ],
  },
  veerangana: {
    badge: "SAFETY RESPONSE FLOW",
    nodes: [
      { x: 18, y: 58, w: 94, h: 52, label: "Panic / SOS", sub: "1-tap trigger", accent: "indigo" },
      { x: 150, y: 26, w: 98, h: 46, label: "GPS + SMS", sub: "live coords", accent: "cyan" },
      { x: 150, y: 96, w: 98, h: 46, label: "AV Capture", sub: "evidence log", accent: "emerald" },
      { x: 288, y: 58, w: 94, h: 52, label: "Contacts", sub: "helplines", accent: "indigo" },
    ],
    edges: [
      { d: "M 112 74 C 132 74 132 49 150 49", accent: "cyan" },
      { d: "M 112 94 C 132 94 132 119 150 119", accent: "emerald" },
      { d: "M 248 49 C 268 49 268 74 288 74", accent: "indigo" },
      { d: "M 248 119 C 268 119 268 94 288 94", accent: "indigo" },
    ],
  },
  trovia: {
    badge: "CHECKOUT → TICKET",
    nodes: [
      { x: 18, y: 58, w: 92, h: 52, label: "React 19", sub: "discovery UI", accent: "cyan" },
      { x: 146, y: 58, w: 102, h: 52, label: "Razorpay", sub: "Cloud Func", accent: "emerald" },
      { x: 286, y: 26, w: 96, h: 46, label: "Firestore", sub: "orders", accent: "indigo" },
      { x: 286, y: 96, w: 96, h: 46, label: "QR / PDF", sub: "instant pass", accent: "cyan" },
    ],
    edges: [
      { d: "M 110 84 L 146 84", accent: "cyan" },
      { d: "M 248 74 C 266 74 266 49 286 49", accent: "indigo" },
      { d: "M 248 94 C 266 94 266 119 286 119", accent: "emerald" },
    ],
  },
  scribble: {
    badge: "REAL-TIME WEBSOCKETS",
    nodes: [
      { x: 18, y: 58, w: 94, h: 52, label: "Paint Canvas", sub: "Flutter touch", accent: "emerald" },
      { x: 150, y: 58, w: 98, h: 52, label: "Socket.IO", sub: "Express 5", accent: "cyan" },
      { x: 286, y: 26, w: 96, h: 46, label: "Room Sync", sub: "strokes/chat", accent: "emerald" },
      { x: 286, y: 96, w: 96, h: 46, label: "MongoDB", sub: "state store", accent: "indigo" },
    ],
    edges: [
      { d: "M 112 84 L 150 84", accent: "emerald" },
      { d: "M 248 74 C 266 74 266 49 286 49", accent: "cyan" },
      { d: "M 248 94 C 266 94 266 119 286 119", accent: "indigo" },
    ],
  },
  tnp: {
    badge: "14-MEMBER PLATFORM",
    nodes: [
      { x: 18, y: 58, w: 94, h: 52, label: "Students", sub: "Flutter app", accent: "indigo" },
      { x: 150, y: 58, w: 96, h: 52, label: "Golang API", sub: "workflows", accent: "cyan" },
      { x: 286, y: 26, w: 96, h: 46, label: "Firebase", sub: "push alerts", accent: "emerald" },
      { x: 286, y: 96, w: 96, h: 46, label: "Recruiters", sub: "dashboards", accent: "indigo" },
    ],
    edges: [
      { d: "M 112 84 L 150 84", accent: "indigo" },
      { d: "M 246 74 C 266 74 266 49 286 49", accent: "emerald" },
      { d: "M 246 94 C 266 94 266 119 286 119", accent: "cyan" },
    ],
  },
};

const COLOR_MAP = {
  cyan: "var(--accent-cyan)",
  emerald: "var(--accent-emerald)",
  indigo: "var(--accent-indigo)",
};

export function ArchitectureBlueprint({
  kind,
  className,
}: {
  kind: BlueprintKind;
  className?: string;
}) {
  const config = BLUEPRINTS[kind];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="relative flex items-center justify-between px-1 pb-1.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)]">
          {config.badge}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--fg-muted)]">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
          spec
        </span>
      </div>

      <svg
        viewBox="0 0 400 168"
        className="relative h-auto w-full"
        role="img"
        aria-label={`${config.badge} architecture diagram`}
      >
        {config.edges.map((edge, idx) => (
          <g key={edge.d}>
            <path
              d={edge.d}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <motion.path
              d={edge.d}
              fill="none"
              stroke={COLOR_MAP[edge.accent ?? "cyan"]}
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, delay: 0.15 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle r="3" fill={COLOR_MAP[edge.accent ?? "cyan"]}>
              <animateMotion
                dur={`${2.6 + idx * 0.4}s`}
                repeatCount="indefinite"
                path={edge.d}
              />
            </circle>
          </g>
        ))}

        {config.nodes.map((node, idx) => {
          const stroke = COLOR_MAP[node.accent ?? "cyan"];
          return (
            <motion.g
              key={node.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="10"
                fill="var(--bg-elevated)"
                stroke={stroke}
                strokeOpacity="0.48"
                strokeWidth="1.25"
              />
              <circle cx={node.x + node.w - 10} cy={node.y + 10} r="2.2" fill={stroke} />
              <text
                x={node.x + node.w / 2}
                y={node.y + (node.sub ? 26 : 30)}
                textAnchor="middle"
                fill="var(--fg)"
                className="font-sans text-[10.5px] font-semibold"
              >
                {node.label}
              </text>
              {node.sub ? (
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 40}
                  textAnchor="middle"
                  fill="var(--fg-muted)"
                  className="font-mono text-[8.5px]"
                >
                  {node.sub}
                </text>
              ) : null}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
