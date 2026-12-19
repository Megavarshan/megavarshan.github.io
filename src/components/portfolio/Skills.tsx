import { useState } from "react";
import { Section } from "./Section";
import { skillCategories, type SkillCategory } from "@/data/profile";
import { Cpu, Code2, Database, Cloud, Rocket, Radio, CheckCircle2 } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  data: Database,
  cloud: Cloud,
  "ai-ml": Cpu,
  engineering: Rocket,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>("ai-ml");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const byId = Object.fromEntries(skillCategories.map((c) => [c.id, c])) as Record<
    string,
    SkillCategory
  >;

  const inputLayers = [byId["programming"], byId["data"], byId["cloud"]].filter(Boolean);
  const coreLayer = byId["ai-ml"];
  const outputLayer = byId["engineering"];
  const activeCategory = byId[selectedId] ?? coreLayer;
  const totalSkills = skillCategories.reduce((acc, c) => acc + c.skills.length, 0);

  return (
    <Section
      id="skills"
      eyebrow="Neural Stack Architecture"
      title={
        <>
          Technical <span className="text-gradient">Skills</span>.
        </>
      }
      intro="An interactive system blueprint mapping how foundations, data pipelines, and cloud platforms feed into my core AI engine and production delivery."
    >
      {/* Blueprint Shell */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#040915]/90 backdrop-blur-2xl shadow-[0_24px_80px_-30px_rgba(0,0,0,0.85)]">
        {/* Subtle blueprint dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Blueprint Top Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-purple-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs text-white/60">
              architecture://megavarshan/ai-stack
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-white/50">
            <span>{skillCategories.length} layers</span>
            <span>·</span>
            <span>{totalSkills} capabilities</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[var(--neon)]">
              <Radio className="h-3 w-3 animate-pulse" />
              Click any node to inspect
            </span>
          </div>
        </div>

        {/* Interactive Graph Canvas */}
        <div className="relative z-10 p-5 sm:p-8">
          {/* Desktop Animated Signal Pathways SVG */}
          <svg
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden lg:block h-full w-full z-0"
          >
            <defs>
              <filter id="signal-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {[
              { id: "p-prog", d: "M 315 100 C 375 100, 365 250, 410 250", color: "#22d3ee", active: selectedId === "programming" || selectedId === "ai-ml", dur: "2.8s" },
              { id: "p-data", d: "M 315 250 C 365 250, 365 250, 410 250", color: "#f97316", active: selectedId === "data" || selectedId === "ai-ml", dur: "2.4s" },
              { id: "p-cloud", d: "M 315 400 C 375 400, 365 250, 410 250", color: "#3b82f6", active: selectedId === "cloud" || selectedId === "ai-ml", dur: "3.1s" },
              { id: "p-out", d: "M 620 262 L 705 262", color: "#10b981", active: selectedId === "ai-ml" || selectedId === "engineering", dur: "1.9s" },
            ].map((wire) => (
              <g key={wire.id}>
                <path
                  id={wire.id}
                  d={wire.d}
                  fill="none"
                  stroke={wire.color}
                  strokeWidth={wire.active ? 2.5 : 1.5}
                  strokeDasharray="6 6"
                  opacity={wire.active ? 0.75 : 0.25}
                />
                <circle r={wire.active ? 4 : 2.5} fill={wire.color} filter="url(#signal-glow)">
                  <animateMotion dur={wire.dur} repeatCount="indefinite">
                    <mpath href={`#${wire.id}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}
          </svg>

          {/* 3-Column Responsive Architecture Layout */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            {/* COL 1: INPUT LAYERS (Programming, Data, Cloud) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 px-1">
                01 / Foundations & Infra
              </div>
              {inputLayers.map((cat) => (
                <LayerNode
                  key={cat.id}
                  cat={cat}
                  isSelected={selectedId === cat.id}
                  onSelect={() => setSelectedId(cat.id)}
                  onHoverSkill={setHoveredSkill}
                  portRight
                />
              ))}
            </div>

            {/* COL 2: CENTRAL NEURAL ENGINE (AI / ML / GenAI) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-purple-300/70 px-1 lg:text-center">
                02 / Intelligence Core
              </div>
              {coreLayer && (
                <LayerNode
                  cat={coreLayer}
                  isSelected={selectedId === coreLayer.id}
                  onSelect={() => setSelectedId(coreLayer.id)}
                  onHoverSkill={setHoveredSkill}
                  featured
                  portLeft
                  portRight
                />
              )}
            </div>

            {/* COL 3: OUTPUT / PRODUCTION DELIVERY */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300/70 px-1 lg:text-right">
                03 / Production Delivery
              </div>
              {outputLayer && (
                <LayerNode
                  cat={outputLayer}
                  isSelected={selectedId === outputLayer.id}
                  onSelect={() => setSelectedId(outputLayer.id)}
                  onHoverSkill={setHoveredSkill}
                  portLeft
                />
              )}
            </div>
          </div>
        </div>

        {/* Live Signal Trace Footer */}
        <div className="relative z-10 border-t border-white/10 bg-black/40 px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0 animate-pulse"
              style={{
                backgroundColor: activeCategory.accent,
                boxShadow: `0 0 10px ${activeCategory.accent}`,
              }}
            />
            <div className="text-xs sm:text-sm text-white/85 truncate">
              <span className="font-mono text-white/45 mr-2">ACTIVE NODE:</span>
              <span className="font-semibold text-white">
                {hoveredSkill ? `${hoveredSkill} (${activeCategory.title})` : activeCategory.title}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
              Proven in:
            </span>
            {activeCategory.appliedIn.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5 text-[11px] text-white/80"
              >
                <CheckCircle2
                  className="h-3 w-3 shrink-0"
                  style={{ color: activeCategory.accent }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function LayerNode({
  cat,
  isSelected,
  onSelect,
  onHoverSkill,
  featured = false,
  portLeft = false,
  portRight = false,
}: {
  cat: SkillCategory;
  isSelected: boolean;
  onSelect: () => void;
  onHoverSkill: (skill: string | null) => void;
  featured?: boolean;
  portLeft?: boolean;
  portRight?: boolean;
}) {
  const Icon = iconMap[cat.id] ?? Cpu;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`relative rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
        featured ? "bg-[#0b1224]/95 py-6" : "bg-[#080f1f]/90"
      } ${
        isSelected
          ? "border-white/35 shadow-[0_0_35px_-12px_var(--node-accent)]"
          : "border-white/10 hover:border-white/25"
      }`}
      style={{ "--node-accent": cat.accent } as React.CSSProperties}
    >
      {/* Left Connection Port (Desktop) */}
      {portLeft && (
        <span
          className="hidden lg:block absolute top-1/2 -left-1.5 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-[#040915]"
          style={{
            backgroundColor: isSelected ? cat.accent : "#475569",
            boxShadow: isSelected ? `0 0 10px ${cat.accent}` : "none",
          }}
        />
      )}

      {/* Right Connection Port (Desktop) */}
      {portRight && (
        <span
          className="hidden lg:block absolute top-1/2 -right-1.5 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-[#040915]"
          style={{
            backgroundColor: isSelected ? cat.accent : "#475569",
            boxShadow: isSelected ? `0 0 10px ${cat.accent}` : "none",
          }}
        />
      )}

      {/* Node Header */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04]"
            style={{ color: cat.accent }}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-semibold text-white truncate">
              {cat.title}
            </h3>
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/45 truncate">
              {cat.subtitle}
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] rounded-md bg-white/[0.05] px-2 py-0.5 text-white/60 shrink-0">
          {cat.skills.length}
        </span>
      </div>

      {/* Skill Chips */}
      <div className="flex flex-wrap gap-1.5">
        {cat.skills.map((skill) => (
          <span
            key={skill}
            onMouseEnter={() => {
              onSelect();
              onHoverSkill(skill);
            }}
            onMouseLeave={() => onHoverSkill(null)}
            className={`rounded-md border px-2 py-1 text-[11px] sm:text-xs font-medium transition-all hover:scale-105 ${cat.badgeClass}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
