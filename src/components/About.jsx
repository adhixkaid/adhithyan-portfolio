import { Image } from "@/components/ui/image";
import SectionHeading from "@/components/SectionHeading";

const PHOTO =
  "https://base44.app/api/apps/6b2a9d27c3138e02bcf543ad/files/mp/public/6b2a9d27c3138e02bcf543ad/61ce73b378c15b7d9986ebea72569b1e_adhithiyan-profile.jpg";

const stats = [
  {
    value: "3rd Year",
    label: "B.Tech E&CE",
    detail: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
  },
  {
    value: "3+",
    label: "Core Projects",
    detail: "Framgrow.ai, RFID attendance, ML phishing detection",
  },
  {
    value: "Internship",
    label: "PLCs",
    detail: "Caparo Engineering India Limited",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#0A0A0B] md:scroll-mt-20"
    >
      <div className="px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
          <div className="relative">
            <div className="relative overflow-hidden border border-white/10">
              <Image
                src={PHOTO}
                alt="Adhithiyan Anandan"
                fittingType="fill"
                className="aspect-[4/5] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/40 via-transparent to-transparent"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -left-px -top-px h-8 w-8 border-l-2 border-t-2 border-primary"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px h-8 w-8 border-b-2 border-r-2 border-primary"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="About me"
              title="Software, hardware and security"
              accent="."
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              I&apos;m a 3rd-year B.Tech Electronics and Computer Engineering
              student at B.S. Abdur Rahman Crescent Institute of Science and
              Technology, with hands-on experience across software, hardware and
              cybersecurity.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              My work includes Framgrow.ai, an RFID-based attendance system, and
              machine learning models that detect phishing, scams and malicious
              links. I&apos;ve also completed an industrial internship on PLCs at
              Caparo Engineering India Limited.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3 md:mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-primary/40 md:p-7"
            >
              <p className="font-heading text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-[1.75rem]">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
                {stat.label}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}