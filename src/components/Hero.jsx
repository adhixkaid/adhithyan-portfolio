import { ArrowDownRight, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0A0A0B]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="animate-grid-pan absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #F2F2F2 1px, transparent 1px), linear-gradient(to bottom, #F2F2F2 1px, transparent 1px)",
            backgroundSize: "120px 120px",
          }}
        />
        <div className="animate-drift absolute bottom-[-25%] left-1/2 h-[60vh] w-[85vw] -translate-x-1/2 rounded-full bg-[#D4FF00] opacity-[0.07] blur-[150px]" />
        <div className="animate-drift-slow absolute right-[-10%] top-[-20%] h-[45vh] w-[45vw] rounded-full bg-white opacity-[0.05] blur-[130px]" />
        <div className="grain absolute inset-0 opacity-[0.035] mix-blend-soft-light" />
        <div className="absolute inset-x-6 bottom-0 top-0 border-x border-white/[0.06] md:inset-x-10" />
      </div>

      <div className="relative z-10 w-full px-6 pb-24 pt-28 md:px-10 md:pb-28 md:pt-32">
        <div className="animate-fade-up flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Hi, I&apos;m
          </span>
        </div>

        <h1 className="animate-fade-up mt-6 font-heading text-[clamp(2.9rem,8.6vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-foreground">
          Adhithiyan
          <br />
          Anandan<span className="text-primary">.</span>
        </h1>

        <p className="animate-fade-up mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          B.Tech Electronics and Computer Engineering student at B.S. Abdur
          Rahman Crescent Institute of Science and Technology.
        </p>

        <div className="animate-fade-up mt-11 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="mailto:adhithiyan1977@gmail.com"
            className="group inline-flex min-h-[52px] items-center justify-center gap-3 bg-primary px-7 font-mono text-[11px] uppercase tracking-[0.24em] text-primary-foreground transition-colors duration-300 hover:bg-foreground"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Contact for work
          </a>
          <a
            href="#work"
            className="group inline-flex min-h-[52px] items-center justify-center gap-3 border border-white/15 px-7 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            View the portfolio
            <ArrowDownRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
