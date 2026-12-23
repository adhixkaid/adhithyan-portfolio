import { useState } from "react";
import { ArrowUpRight, Radio } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionHeading from "@/components/SectionHeading";

const GITHUB = "https://github.com/adhixkaid";

const projects = [
  {
    title: "FarmGrow AI",
    category: "Sustainable Tech",
    description:
      "A gamified platform for sustainable farming that empowers farmers with eco-friendly cultivation insights, interactive crop wellness challenges, and rewards.",
    tech: ["React", "Python", "ML", "Gamification"],
    image:
      "https://base44.app/api/apps/6b2a9d27c3138e02bcf543ad/files/mp/public/6b2a9d27c3138e02bcf543ad/f57a2ef9625418083d776c30e3ed739c_farmgrow-ai.png",
    imageAlt: "FarmGrow AI logo",
  },
  {
    title: "RFID Class Attendance System",
    category: "IoT & Hardware",
    description:
      "A smart IoT-based hardware-software solution using RFID readers, microcontroller integration, and a centralized database to automate student attendance tracking for classes.",
    tech: ["IoT", "Arduino/ESP32", "RFID", "Python", "MySQL"],
    image: null,
    imageAlt: "RFID attendance system",
  },
  {
    title: "ML-Based Phishing, Scam & Malicious Link Detection",
    category: "AI & Cybersecurity",
    description:
      "An intelligent cybersecurity system using Machine Learning models to analyze URLs, detect fraudulent patterns, and prevent phishing and scam attempts in real time.",
    tech: ["Machine Learning", "NLP", "Python", "Scikit-Learn", "FastAPI"],
    image:
      "https://base44.app/api/apps/6b2a9d27c3138e02bcf543ad/files/mp/public/6b2a9d27c3138e02bcf543ad/53d5c16728af927a1c175a60145b8ed7_meyvizhi.png",
    imageAlt: "Meyvizhi logo",
  },
];

const filters = ["All", "Sustainable Tech", "IoT & Hardware", "AI & Cybersecurity"];

function ProjectMedia({ project }) {
  if (!project.image) {
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#F5F5F3]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #0A0A0B 1px, transparent 1px), linear-gradient(to bottom, #0A0A0B 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative flex flex-col items-center gap-3 text-[#0A0A0B]/60">
          <Radio className="h-8 w-8" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
            IoT / Hardware
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#F5F5F3] p-8">
      <Image
        src={project.image}
        alt={project.imageAlt}
        fittingType="fit"
        className="max-h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = projects.filter(
    (project) => active === "All" || project.category === active
  );

  return (
    <section
      id="work"
      aria-label="Featured projects"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#0A0A0B] md:scroll-mt-20"
    >
      <div className="px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Selected work" title="Projects" accent="." />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const isActive = filter === active;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[40px] items-center border px-4 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-white/15 text-muted-foreground hover:border-primary/60 hover:text-primary"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-primary/40"
            >
              <ProjectMedia project={project} />

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-primary">
                  {project.category}
                </p>

                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug tracking-[-0.02em] text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <li
                      key={tag}
                      className="border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:text-primary"
                >
                  View Project
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}