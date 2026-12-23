import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

const contacts = [
  {
    label: "Email",
    value: "adhithiyan1977@gmail.com",
    href: "mailto:adhithiyan1977@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "9363870307",
    href: "tel:9363870307",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "adhithiyan-anandan",
    href: "https://www.linkedin.com/in/adhithiyan-anandan/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "adhixkaid",
    href: "https://github.com/adhixkaid",
    icon: Github,
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/10 bg-[#0A0A0B] md:scroll-mt-20"
    >
      <div className="px-6 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <h2 className="font-heading text-[13vw] font-semibold uppercase leading-[0.86] tracking-[-0.03em] text-foreground md:text-[7.5vw]">
              Let&apos;s work
              <br />
              together
              <span className="text-primary">.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Reach me by email, phone, LinkedIn or GitHub — I&apos;d be glad to
              hear about what you&apos;re building.
            </p>
          </div>

          <div className="md:pt-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Contact
            </p>

            <ul className="mt-5 border-t border-white/10">
              {contacts.map((contact) => {
                const Icon = contact.icon;
                return (
                  <li key={contact.label} className="border-b border-white/10">
                    <a
                      href={contact.href}
                      {...(contact.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className="h-4 w-4 text-primary"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                          {contact.label}
                        </span>
                      </span>
                      <span className="flex items-center gap-2 break-all text-sm text-foreground transition-colors duration-300 group-hover:text-primary">
                        {contact.value}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 opacity-40 transition-opacity duration-300 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                Education
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/80">
                B.Tech Electronics and Computer Engineering, B.S. Abdur Rahman
                Crescent Institute of Science and Technology.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-white/10 px-6 py-8 md:mt-24 md:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted-foreground">
            © {year} Adhithiyan Anandan
          </p>

          <ul className="flex items-center gap-8">
            <li>
              <a
                href="#home"
                className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.26em] text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#home"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-foreground transition-colors duration-300 hover:text-primary"
              >
                Back to top
                <span aria-hidden="true">↑</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}