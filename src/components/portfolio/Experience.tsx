import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "./Section";
import { experiences } from "@/data/profile";
import { ChevronLeft, ChevronRight, LayoutList, Compass } from "lucide-react";

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const active = experiences[activeIndex];
  const isTricolor = active.borderVariant === "tricolor";
  const isCurrent = active.period.toLowerCase().includes("present");

  const goPrev = () =>
    setActiveIndex((i) => (i > 0 ? i - 1 : experiences.length - 1));
  const goNext = () =>
    setActiveIndex((i) => (i < experiences.length - 1 ? i + 1 : 0));

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          From <span className="text-gradient">research labs</span> to{" "}
          <span className="text-gradient">production AI</span>.
        </>
      }
      intro="6 internships across defense AI benchmarking, software-defined vehicles, computer vision, medical imaging, and enterprise automation."
    >
      <style>{`
        @keyframes tricolor-rotate {
          0% { --tricolor-angle: 0deg; }
          100% { --tricolor-angle: 360deg; }
        }
        @property --tricolor-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .tricolor-border {
          position: relative;
        }
        .tricolor-border::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 1.5rem;
          padding: 2px;
          background: linear-gradient(
            var(--tricolor-angle, 0deg),
            #FF9933 0%,
            #FF9933 25%,
            #FFFFFF 35%,
            #FFFFFF 50%,
            #138808 60%,
            #138808 75%,
            #FF9933 100%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: tricolor-rotate 4s linear infinite;
          opacity: 0.9;
          z-index: 1;
          pointer-events: none;
        }
      `}</style>

      {/* Mode Switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="font-mono text-xs text-white/50">
          {viewAll
            ? `Showing all ${experiences.length} milestones`
            : `Milestone 0${activeIndex + 1} / 0${experiences.length} · Click any node on the timeline`}
        </div>
        <button
          onClick={() => setViewAll((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-white/80 hover:border-[var(--neon)]/50 hover:text-white transition-colors"
        >
          {viewAll ? (
            <>
              <Compass className="h-3.5 w-3.5 text-[var(--neon)]" />
              Interactive Timeline
            </>
          ) : (
            <>
              <LayoutList className="h-3.5 w-3.5 text-[var(--neon)]" />
              View All ({experiences.length})
            </>
          )}
        </button>
      </div>

      {!viewAll ? (
        <div className="space-y-8">
          {/* Interactive Horizontal Chronological Track */}
          <div className="relative overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
            <div className="relative min-w-[680px] px-2 pt-3 pb-2">
              {/* Background Rail */}
              <div className="absolute left-8 right-8 top-[34px] h-[2px] bg-white/10" />
              {/* Active Progress Rail */}
              <div
                className="absolute left-8 top-[34px] h-[2px] bg-gradient-to-r from-[var(--neon)] to-[var(--violet-glow)] transition-all duration-500"
                style={{
                  width: `calc(${(activeIndex / (experiences.length - 1)) * 100}% - ${
                    activeIndex === experiences.length - 1 ? "4rem" : "0rem"
                  })`,
                }}
              />

              <div className="relative grid grid-cols-6 gap-2">
                {experiences.map((exp, idx) => {
                  const isSelected = idx === activeIndex;
                  const isPast = idx <= activeIndex;
                  return (
                    <button
                      key={exp.id}
                      onClick={() => setActiveIndex(idx)}
                      className="group flex flex-col items-center text-center focus:outline-none"
                    >
                      {/* Waypoint Node */}
                      <div
                        className={`relative z-10 grid h-11 w-11 place-items-center rounded-2xl border p-2 transition-all duration-300 ${
                          isSelected
                            ? "scale-110 bg-[#0b1529] border-white/60 shadow-[0_0_25px_-4px_var(--node-glow)]"
                            : isPast
                              ? "bg-[#070e1d] border-white/20 hover:border-white/40"
                              : "bg-[#050a16] border-white/10 opacity-70 hover:opacity-100 hover:border-white/30"
                        }`}
                        style={{ "--node-glow": exp.color } as React.CSSProperties}
                      >
                        <img
                          src={exp.logo}
                          alt={exp.org}
                          className="h-full w-full object-contain"
                        />
                        {isSelected && (
                          <span
                            className="absolute -bottom-1.5 h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: exp.color,
                              boxShadow: `0 0 8px ${exp.color}`,
                            }}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <div
                        className={`mt-3 font-display text-xs font-semibold leading-tight transition-colors line-clamp-1 ${
                          isSelected ? "text-white" : "text-white/60 group-hover:text-white/90"
                        }`}
                      >
                        {exp.org.replace("National Institute of Technology (NIT), ", "NIT ").replace(" · Griffin AI", "")}
                      </div>
                      <div
                        className="mt-0.5 font-mono text-[10px] tracking-wide"
                        style={{ color: isSelected ? exp.color : "rgba(255,255,255,0.4)" }}
                      >
                        {exp.period.split(" - ")[0]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Precision Dossier Card */}
          <div className={isTricolor ? "tricolor-border" : ""}>
            <div
              className={`relative overflow-hidden rounded-3xl border bg-[#050c1c]/90 backdrop-blur-2xl transition-colors duration-300 ${
                isTricolor ? "border-transparent" : "border-white/12"
              }`}
              style={{ "--item-color": active.color } as React.CSSProperties}
            >
              {/* Subtle top-left glow */}
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-20 transition-colors duration-500"
                style={{ backgroundColor: active.color }}
              />

              <div className="relative z-10 lg:h-[395px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="p-6 sm:p-8 lg:pr-24 h-full flex flex-col justify-center"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left 8 cols: Role + Precision Bullets */}
                      <div className="lg:col-span-8 space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-white/[0.04] border border-white/10 p-2">
                            <img
                              src={active.logo}
                              alt={active.org}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span
                                className="font-mono text-xs uppercase tracking-widest font-semibold"
                                style={{ color: active.color }}
                              >
                                {active.org}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/75">
                                {isCurrent && (
                                  <span
                                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                                    style={{ backgroundColor: active.color }}
                                  />
                                )}
                                {active.period}
                              </span>
                            </div>
                            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                              {active.role}
                            </h3>
                            {active.subtitle && (
                              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                                {active.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Numbered Precision Impact Points */}
                        <ol className="space-y-2.5">
                          {active.points.map((pt, i) => (
                            <li
                              key={pt}
                              className="flex items-start gap-3 rounded-xl bg-white/[0.025] border border-white/[0.06] px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                            >
                              <span
                                className="font-mono text-[11px] font-bold shrink-0 mt-0.5"
                                style={{ color: active.color }}
                              >
                                0{i + 1}
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Right 4 cols: Tech Stack */}
                      <div className="lg:col-span-4 flex flex-col justify-start lg:border-l lg:border-white/10 lg:pl-6">
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-3">
                          // Stack & Domain
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {active.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg bg-white/[0.05] border border-white/10 px-2.5 py-1 font-mono text-xs text-white/85"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Fixed Right-Side Vertical-Middle Controls (Desktop) */}
                <div className="hidden lg:flex flex-col items-center gap-2.5 absolute right-5 top-1/2 -translate-y-1/2 z-20 rounded-2xl border border-white/10 bg-[#071124]/90 backdrop-blur-md p-2 shadow-xl">
                  <button
                    onClick={goPrev}
                    aria-label="Previous internship"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 hover:border-[var(--neon)]/60 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[10px] text-white/55">
                    0{activeIndex + 1}/0{experiences.length}
                  </span>
                  <button
                    onClick={goNext}
                    aria-label="Next internship"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--neon)]/35 bg-[var(--neon)]/10 text-[var(--neon)] hover:bg-[var(--neon)] hover:text-[#04101f] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Mobile Controls */}
                <div className="flex lg:hidden items-center justify-between border-t border-white/10 bg-black/30 px-6 py-3">
                  <button
                    onClick={goPrev}
                    aria-label="Previous internship"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs text-white/55">
                    0{activeIndex + 1} / 0{experiences.length}
                  </span>
                  <button
                    onClick={goNext}
                    aria-label="Next internship"
                    className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--neon)]/35 bg-[var(--neon)]/10 text-[var(--neon)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Compact Precision All-View Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-white/10 bg-[#050c1c]/85 p-6 flex flex-col gap-4 hover:border-white/25 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.04] border border-white/10 p-2">
                    <img
                      src={exp.logo}
                      alt={exp.org}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {exp.role}
                    </h3>
                    <div
                      className="font-mono text-xs"
                      style={{ color: exp.color }}
                    >
                      {exp.org}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-white/50 shrink-0">
                  0{idx + 1} · {exp.period}
                </span>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-300 flex-1">
                {exp.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span style={{ color: exp.color }}>▸</span>
                    <span className="leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-white/[0.04] border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
