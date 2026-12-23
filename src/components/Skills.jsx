import {
  Brain,
  CircuitBoard,
  Code2,
  Cog,
  Cpu,
  Database,
  Network,
  Sparkles,
  Terminal,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const groups = [
  {
    title: "Programming & Core CS",
    icon: Terminal,
    skills: [
      { name: "C", level: "Foundational", icon: Code2 },
      { name: "Python", level: "Foundational", icon: Code2 },
      { name: "Data base", level: "Foundational", icon: Database },
      { name: "Computer Networks", level: null, icon: Network },
    ],
  },
  {
    title: "Hardware, VLSI & Industrial Automation",
    icon: CircuitBoard,
    skills: [
      {
        name: "VLSI / Verilog HDL (Xilinx Vivado)",
        level: null,
        icon: Cpu,
      },
      { name: "PCB Design & Layout", level: null, icon: CircuitBoard },
      { name: "PLC Basics (Industrial Automation)", level: null, icon: Cog },
    ],
  },
  {
    title: "AI & Workflow Tools",
    icon: Brain,
    skills: [
      { name: "Machine Learning", level: "Foundational", icon: Brain },
      { name: "Prompt Engineering", level: null, icon: Sparkles },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#0A0A0B] md:scroll-mt-20"
    >
      <div className="px-6 py-20 md:px-10 md:py-28">
        <SectionHeading eyebrow="Capabilities" title="Skills" accent="." />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {groups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div
                key={group.title}
                className="group flex flex-col border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-primary/40 md:p-7"
              >
                <div className="flex items-start gap-3">
                  <GroupIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-semibold leading-snug tracking-[-0.01em] text-foreground">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-6 flex flex-1 flex-col">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-4 border-t border-white/10 py-3.5 first:border-t-0 first:pt-0"
                      >
                        <span className="flex items-center gap-3">
                          <SkillIcon
                            className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                          <span className="text-sm text-foreground/90">
                            {skill.name}
                          </span>
                        </span>
                        {skill.level ? (
                          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                            {skill.level}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}