import { LogoMark } from "./logo-mark";

const footerLinks = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" }
];

const systems = [
  "Business Systems",
  "LMS Platforms",
  "CRM Systems",
  "Automation Dashboards",
  "Business Websites"
];

export function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--line))] py-10">
      <div className="atc-container grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <LogoMark />
          <p className="mt-6 max-w-xl text-sm leading-7 text-[rgb(var(--muted))]">
            ATC Systems & Solutions engineers structured digital systems for businesses that need clarity, reliability, and scalable operations.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
            {systems.map((system) => (
              <span key={system}>{system}</span>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:justify-items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
            &copy; 2026 ATC Systems & Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
