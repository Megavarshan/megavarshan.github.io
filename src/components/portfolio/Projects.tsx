import { useState } from "react";
import { Section } from "./Section";
import { GlowCard } from "./GlowCard";
import { projects, type ProjectItem } from "@/data/profile";
import {
  TrafficCone,
  Languages,
  Github,
  ExternalLink,
  ShieldAlert,
  Activity,
  Layers,
  Sparkles,
  X,
  ArrowUpRight,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

const iconMap = {
  crm: Activity,
  disaster: ShieldAlert,
  traffic: TrafficCone,
  nlp: Languages,
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const askBotAboutProject = (project: ProjectItem) => {
    setSelectedProject(null);
    window.dispatchEvent(
      new CustomEvent("open-meg-ai", {
        detail: {
          prompt: `Tell me more about the architecture and technical decisions behind "${project.title}".`,
        },
      })
    );
  };

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title={
        <>
          Selected <span className="text-gradient">AI systems</span> shipped end-to-end.
        </>
      }
      intro="Production-oriented systems spanning enterprise RAG & CRM intelligence, multi-agent disaster command, reinforcement learning traffic control, and multilingual Indic NLP."
    >
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 mt-4">
        {projects.map((p) => {
          const Icon = iconMap[p.iconKey];
          return (
            <GlowCard
              key={p.id}
              className="relative flex flex-col bg-[#070d1c]/90 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--neon)]/40 group"
            >
              {/* Visual Banner */}
              <div className={`relative h-28 w-full bg-gradient-to-br ${p.color} border-b border-white/10 p-5 flex flex-col justify-between overflow-hidden`}>
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.25) 1px, transparent 1px)`,
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] text-white/85">
                    {p.category}
                  </span>
                  {p.demoLink && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-white/80">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--neon)] shrink-0" />
                    <span className="truncate">{p.highlight}</span>
                  </div>
                  <div className="text-white/25 group-hover:text-white/50 transition-colors shrink-0 ml-2">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[var(--neon)] transition-colors leading-snug">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs font-mono text-muted-foreground">
                  {p.subtitle}
                </p>

                <ul className="mt-4 space-y-2.5 flex-1">
                  {p.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="font-mono text-[var(--neon)] mt-0.5 shrink-0">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/[0.04] border border-white/10 px-2.5 py-1 font-mono text-[11px] text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                  {p.demoLink && (
                    <a
                      href={p.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo of ${p.title}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--cyan-glow)] px-3.5 py-2 text-xs font-semibold text-[#04101f] transition hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={p.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View GitHub repository for ${p.title}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-mono text-[var(--neon)] hover:bg-[var(--neon)]/10 transition-colors"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Architecture
                  </button>
                </div>
              </div>
            </GlowCard>
          );
        })}
      </div>

      {/* Project Architecture Modal */}
      <Dialog.Root
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 outline-none">
            {selectedProject && (
              <div className="relative max-h-[85vh] overflow-y-auto rounded-3xl bg-[#050c1d]/95 border border-white/15 p-6 sm:p-8 shadow-[0_0_80px_-20px_var(--neon)] backdrop-blur-2xl">
                <Dialog.Close
                  aria-label="Close project details"
                  className="absolute right-5 top-5 rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </Dialog.Close>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 font-mono text-[11px] text-[var(--neon)]">
                  {selectedProject.category}
                </span>

                <Dialog.Title className="mt-3 font-display text-2xl font-bold text-white pr-8">
                  {selectedProject.title}
                </Dialog.Title>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedProject.highlight}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                    System Flow & Architecture
                  </h4>
                  <ol className="space-y-3">
                    {selectedProject.architecture.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-sm text-slate-200"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--neon)]/15 font-mono text-xs font-bold text-[var(--neon)]">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/[0.05] border border-white/10 px-2.5 py-1 font-mono text-xs text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {selectedProject.demoLink && (
                    <a
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[var(--neon)] to-[var(--cyan-glow)] px-4 py-2.5 text-xs font-semibold text-[#04101f]"
                    >
                      Open Live Demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <button
                    onClick={() => askBotAboutProject(selectedProject)}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-[var(--neon)]/40 bg-[var(--neon)]/10 px-4 py-2.5 text-xs font-medium text-[var(--neon)] hover:bg-[var(--neon)]/20 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ask Meg.AI
                  </button>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  );
}
