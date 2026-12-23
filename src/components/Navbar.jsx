import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#0A0A0B]/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="flex h-16 items-center justify-between px-6 md:h-20 md:px-10">
        <a
          href="#home"
          className="group flex items-center gap-3 text-foreground"
          aria-label="Adhithiyan Anandan — home"
        >
          <span className="h-2.5 w-2.5 bg-primary transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.32em]">
            Adhithiyan
          </span>
        </a>

        <ul className="hidden items-center gap-6 md:flex lg:gap-9">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:adhithiyan1977@gmail.com"
          className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-4 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground md:px-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Get in touch
        </a>
      </nav>
    </header>
  );
}