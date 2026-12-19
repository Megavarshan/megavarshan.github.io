import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Sparkles,
  GraduationCap,
  FlaskConical,
  BrainCircuit,
} from "lucide-react";

const photo = "/megavarshan.jpeg";
const resume = "/resume.pdf";

const stats = [
  { label: "AI Projects", value: "12+" },
  { label: "Internships", value: "6" },
  { label: "Industry Certifications", value: "13" },
  {
    label: "LeetCode Solved",
    value: "880+",
    icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    link: "https://leetcode.com/megavarshan",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-between overflow-x-clip px-6 pt-24 pb-8"
    >
      {/* Top availability pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"
      >
        <span className="relative grid h-2 w-2 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--neon)] opacity-75" />
          <span className="h-2 w-2 rounded-full bg-[var(--neon)]" />
        </span>
        Available for SDE, AI/ML, Cloud and Data Engineering roles - 2026 & 2027
      </motion.div>

      {/* Main Split: Left original clean text | Right Creative 3D Orbital Portrait */}
      <div className="my-auto py-6 grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* LEFT — Classic clean layout (no tile boxes for credentials) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="flex flex-col items-start text-left"
        >
          {/* Clean Editorial Hero Name */}
          <h1 className="font-display font-bold leading-[0.98] tracking-[-0.035em] text-[clamp(2.75rem,6vw,5.25rem)] text-white">
            <span className="text-gradient">Mega Varshan</span>
          </h1>

          {/* Tagline */}
          <p className="mt-4 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Building intelligent systems that transform data into decisions
          </p>

          {/* Clean text credentials (no tile boxes) */}
          <div className="mt-5 space-y-2">
            <Credential icon={GraduationCap}>
              Final Year AI Undergrad at SRM University, Chennai 🎓
            </Credential>
            <Credential icon={FlaskConical}>
              Co-Founder at Foresight X Research Labs
            </Credential>
            <Credential icon={BrainCircuit}>
              AI Research Engineer and Data Scientist
            </Credential>
          </div>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--neon)] to-[var(--cyan-glow)] px-5 py-2.5 text-sm font-medium text-[oklch(0.13_0.02_270)] shadow-[var(--shadow-glow)] transition hover:shadow-[var(--shadow-glow-strong)]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={resume}
              download
              target="_blank"
              rel="noreferrer"
              className="glass-strong inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <Sparkles className="h-4 w-4" />
              Explore Experience
            </a>
          </div>
        </motion.div>

        {/* RIGHT — Upgraded Creative 3D Orbital Circular Portrait */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <CreativeOrbitalPortrait src={photo} />
        </motion.div>
      </div>

      {/* Bottom Stats — Compact & confined within the first viewport */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid w-full max-w-4xl grid-cols-2 gap-3 md:grid-cols-4"
      >
        {stats.map((s) => {
          const Content = (
            <>
              <div className="flex items-center justify-center gap-2 mb-0.5">
                {s.icon && (
                  <img
                    src={s.icon}
                    alt={s.label}
                    className="w-4 h-4 object-contain filter invert brightness-0"
                  />
                )}
                <div className="font-display text-2xl sm:text-3xl font-semibold text-gradient">
                  {s.value}
                </div>
              </div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
            </>
          );

          return s.link ? (
            <a
              key={s.label}
              href={s.link}
              target="_blank"
              rel="noreferrer"
              className="glass glow-border rounded-2xl px-3 py-3 text-center transition hover:bg-white/5 hover:-translate-y-1 block cursor-pointer"
            >
              {Content}
            </a>
          ) : (
            <div
              key={s.label}
              className="glass glow-border rounded-2xl px-3 py-3 text-center block"
            >
              {Content}
            </div>
          );
        })}
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes spin-reverse { to { transform: rotate(-360deg); } }
        @keyframes float-pill {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        .name-shimmer {
          background: linear-gradient(
            90deg,
            transparent 0%,
            oklch(0.78 0.18 200 / 0.15) 25%,
            oklch(0.7 0.22 295 / 0.12) 50%,
            oklch(0.82 0.19 195 / 0.15) 75%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: name-shimmer-move 3s ease-in-out infinite;
        }
        @keyframes name-shimmer-move {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  );
}

function Credential({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-center gap-3 font-sans text-[13px] font-medium tracking-wide text-foreground/80">
      <Icon className="h-3.5 w-3.5 text-[var(--neon)] shrink-0" />
      <span>{children}</span>
    </div>
  );
}

function CreativeOrbitalPortrait({ src }: { src: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 16,
      active: true,
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, active: false });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 [perspective:1000px]"
    >
      {/* Ambient dual-tone aura */}
      <div
        className="pointer-events-none absolute -inset-8 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(34,211,238,0.28), transparent 60%), radial-gradient(circle at 70% 75%, rgba(168,85,247,0.28), transparent 60%)",
          opacity: tilt.active ? 1 : 0.75,
        }}
      />

      {/* 3D Tilting Orbital Assembly */}
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Outer dashed tech radar ring */}
        <div
          className="pointer-events-none absolute -inset-7 rounded-full border border-dashed border-cyan-400/25"
          style={{ animation: "spin 42s linear infinite" }}
        />

        {/* Mid glowing satellite orbit track with 2 glowing orbiting planets */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-full border border-white/10"
          style={{ animation: "spin 18s linear infinite" }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#22d3ee]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_#a855f7]" />
        </div>

        {/* Tilted 3D Saturn-style Orbital Halo */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-full border border-purple-400/35"
          style={{
            transform: "rotateX(70deg) rotateY(-18deg)",
            animation: "spin-reverse 22s linear infinite",
          }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_#fff]" />
        </div>

        {/* Conic prism glowing circular frame */}
        <div className="relative h-full w-full rounded-full p-[3px] overflow-hidden shadow-[0_0_60px_-15px_rgba(34,211,238,0.45)]">
          <div
            className="pointer-events-none absolute -inset-6"
            style={{
              background:
                "conic-gradient(from 0deg, #22d3ee, transparent 110deg, #a855f7 210deg, transparent 310deg, #22d3ee)",
              animation: "spin 8s linear infinite",
            }}
          />

          {/* Circular Photo */}
          <div className="relative h-full w-full overflow-hidden rounded-full bg-[#050b18]">
            <img
              src={src}
              alt="Mega Varshan"
              loading="eager"
              className="h-full w-full object-cover [object-position:50%_22%] contrast-[1.05] transition-transform duration-500"
              style={{
                transform: tilt.active ? "scale(1.06)" : "scale(1)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[oklch(0.13_0.02_270)]/55 via-transparent to-transparent" />
          </div>
        </div>

        {/* Floating Interactive Domain Tags */}
        <FloatingTag className="-left-3 sm:-left-8 top-[16%]" delay="0s">
          Data
        </FloatingTag>
        <FloatingTag className="-right-3 sm:-right-7 top-[24%]" delay="1.2s">
          AI ML
        </FloatingTag>
        <FloatingTag className="-left-2 sm:-left-6 bottom-[18%]" delay="2.2s">
          Gen AI LLM
        </FloatingTag>
        <FloatingTag className="right-1 bottom-[8%]" delay="3.1s">
          Cloud
        </FloatingTag>
      </div>
    </div>
  );
}

function FloatingTag({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: string;
}) {
  return (
    <div
      className={`glass-strong glow-border absolute z-20 rounded-full px-3 py-1 font-mono text-[11px] font-medium text-white/90 shadow-lg backdrop-blur-xl transition-transform hover:scale-110 ${className}`}
      style={{
        animation: "float-pill 4.5s ease-in-out infinite",
        animationDelay: delay,
      }}
    >
      {children}
    </div>
  );
}
