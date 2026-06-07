import { AnimatedBackground } from "@/components/animated-background";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroHeadline } from "@/components/hero-headline";
import { MetricValue } from "@/components/metric-value";
import { MetricsBars } from "@/components/metrics-bars";
import { ModularSymbol } from "@/components/modular-symbol";
import { LineReveal, SectionReveal } from "@/components/section-reveal";

const capabilities = [
  "Systems Design",
  "Software Development",
  "Business Automation",
  "Web Solutions",
  "Internal Dashboards",
  "Process Optimization"
];

const solutions = [
  {
    label: "Academic LMS Platform",
    href: "/showcase/lms",
    summary: "Learning portals, assessments, submissions, grades, and academic operations."
  },
  {
    label: "E-Commerce Platform",
    href: "/solutions/ecommerce",
    summary: "Product catalogs, checkout paths, order operations, and customer-facing sales flows."
  },
  {
    label: "CRM & Lead Management System",
    href: "/showcase/crm",
    summary: "Lead capture, customer profiles, follow-ups, source tracking, and pipelines."
  },
  {
    label: "Service Quotation & Scheduling System",
    href: "/showcase/quotation-system",
    summary: "Inquiry intake, itemized estimates, approvals, schedules, and job status."
  },
  {
    label: "Automation Dashboard",
    href: "/showcase/automation-dashboard",
    summary: "Workflow automations, reports, task status, alerts, and operational visibility."
  },
  {
    label: "Professional Business Website",
    href: "/showcase/business-website",
    summary: "Premium company websites built for clarity, trust, inquiries, and growth."
  }
];

const process = [
  ["01", "Discover"],
  ["02", "Design"],
  ["03", "Build"],
  ["04", "Deploy"],
  ["05", "Optimize"]
];

const metrics = [
  {
    kind: "percent" as const,
    label: "Manual Work Reduction",
    bars: [38, 54, 71, 88]
  },
  {
    kind: "records" as const,
    label: "Records Processed",
    bars: [24, 48, 64, 92]
  },
  {
    kind: "reliability" as const,
    label: "Operational Reliability",
    bars: [46, 62, 80, 100]
  }
];

const proofPoints = [
  ["01", "System-first thinking", "Every page, dashboard, and workflow is treated as part of one maintainable operating architecture."],
  ["02", "Business process clarity", "ATC translates scattered manual work into structured interfaces, statuses, roles, and repeatable flows."],
  ["03", "Operational reliability", "The design language emphasizes clear states, traceable actions, and systems that teams can trust daily."]
];

const trustSignals = [
  "Software Development",
  "Business Systems",
  "Internal Platforms",
  "LMS Platforms",
  "CRM Systems",
  "Automation Solutions"
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative flex min-h-screen items-center border-b border-[rgb(var(--line))] pt-28">
          <AnimatedBackground />
          <div className="atc-container relative z-10 grid items-center gap-12 pb-16 md:grid-cols-[1.08fr_0.92fr] md:pb-0">
            <SectionReveal>
              <HeroHeadline />
              <p className="mt-8 max-w-2xl text-lg leading-8 text-[rgb(var(--muted))] md:text-xl">
                ATC Systems & Solutions designs software, automation platforms,
                websites, and operational systems that transform complex workflows
                into scalable digital infrastructure.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                {["Business Systems", "Internal Platforms", "Automation", "Web Infrastructure"].map((item) => (
                  <span key={item} className="border-l border-[rgb(var(--foreground)/0.35)] pl-3">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                >
                  <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                  <span className="relative">Start a Project</span>
                </a>
                <a
                  href="#solutions"
                  className="focus-ring group relative border border-[rgb(var(--line))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[rgb(var(--foreground))]"
                >
                  View Solutions
                  <span className="absolute inset-x-4 bottom-3 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </a>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.18} className="hidden justify-end md:flex">
              <ModularSymbol />
            </SectionReveal>
          </div>
        </section>

        <section id="capabilities" className="py-24 md:py-32">
          <div className="atc-container">
            <SectionIntro
              label="Capabilities"
              title="Structured services for digital infrastructure."
              supportingText="ATC builds the planning, interface, workflow, and software layers businesses need to move from manual operations into reliable systems."
            />
            <div className="mt-16 border-t border-[rgb(var(--line))]">
              {capabilities.map((item, index) => (
                <SectionReveal key={item} delay={index * 0.05}>
                  <div className="group relative grid gap-4 border-b border-[rgb(var(--line))] py-8 transition-colors duration-500 hover:border-[rgb(var(--foreground))] md:grid-cols-[160px_1fr] md:items-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))] transition-colors duration-500 group-hover:text-[rgb(var(--foreground))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-4xl font-black uppercase leading-none tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:text-6xl">
                      {item}
                    </h3>
                    <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="border-y border-[rgb(var(--line))] bg-[rgb(var(--soft)/0.42)] py-24 md:py-32">
          <div className="atc-container grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionIntro
                label="Solutions"
                title="Solutions We Engineer"
                supportingText="Explore interactive examples of the platforms, systems, and digital solutions ATC can build for businesses."
              />
            </SectionReveal>
            <div className="grid border-t border-[rgb(var(--line))] sm:grid-cols-2">
              {solutions.map((solution, index) => (
                <SectionReveal key={solution.label} delay={index * 0.04}>
                  <a
                    href={solution.href}
                    aria-label={`View ${solution.label} showcase`}
                    className={`focus-ring group relative block min-h-44 border-b border-[rgb(var(--line))] py-8 transition-colors duration-500 hover:border-[rgb(var(--foreground))] sm:border-r ${
                      index % 2 === 1 ? "sm:border-r-0 sm:pl-8" : "sm:pr-8"
                    }`}
                  >
                    <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                      <span className="grid h-5 w-4 grid-cols-3 items-end gap-0.5" aria-hidden="true">
                        <span className="h-2 bg-[rgb(var(--foreground))] opacity-35 transition-all duration-500 group-hover:h-4 group-hover:opacity-100" />
                        <span className="h-4 bg-[rgb(var(--foreground))] opacity-35 transition-all duration-500 group-hover:h-5 group-hover:opacity-100" />
                        <span className="h-3 bg-[rgb(var(--foreground))] opacity-35 transition-all duration-500 group-hover:h-2 group-hover:opacity-100" />
                      </span>
                      <span>Module {String(index + 1).padStart(2, "0")}</span>
                    </p>
                    <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:text-3xl">
                      {solution.label}
                    </h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-[rgb(var(--muted))]">
                      {solution.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))] transition-colors duration-500 group-hover:text-[rgb(var(--foreground))]">
                      View Showcase
                      <span className="h-px w-8 origin-left scale-x-50 bg-[rgb(var(--foreground))] transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                    </span>
                  </a>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="py-24 md:py-32">
          <div className="atc-container">
            <SectionIntro label="Process" title="A controlled path from complexity to infrastructure." />
            <div className="mt-16 grid border-y border-[rgb(var(--line))] lg:grid-cols-5">
              {process.map(([number, label], index) => (
                <SectionReveal key={label} delay={index * 0.06}>
                  <div className="group relative min-h-64 overflow-hidden border-b border-[rgb(var(--line))] p-6 transition-colors duration-500 hover:border-[rgb(var(--foreground))] lg:border-b-0 lg:border-r last:lg:border-r-0">
                    <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgb(var(--muted))]">
                      {number}
                    </span>
                    <h3 className="mt-24 text-3xl font-black uppercase tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                      {label}
                    </h3>
                    <span className="absolute bottom-0 left-0 h-16 w-3 origin-bottom scale-y-0 bg-[rgb(var(--foreground))] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="metrics" className="border-y border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container">
            <SectionIntro
              label="Metrics"
              title="Measured improvements. Engineered reliability."
              supportingText="Representative operational outcomes ATC systems are designed to support: less manual work, clearer records, and more reliable workflows."
            />
            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {metrics.map((metric, index) => (
                <SectionReveal key={metric.label} delay={index * 0.08}>
                  <article className="border-t border-[rgb(var(--foreground))] pt-6">
                    <MetricsBars values={metric.bars} />
                    <MetricValue kind={metric.kind} />
                    <p className="mt-3 max-w-40 text-xs font-semibold uppercase leading-5 tracking-[0.28em] text-[rgb(var(--muted))]">
                      {metric.label}
                    </p>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="proof" className="border-b border-[rgb(var(--line))] bg-[rgb(var(--soft)/0.42)] py-24 md:py-32">
          <div className="atc-container">
            <SectionReveal>
              <SectionIntro
                label="Proof"
                title="Built for businesses that need systems, not scattered tools."
                supportingText="ATC's value is not only visual design. The work is structured around operating logic, repeatable workflows, and interfaces that make business activity easier to manage."
              />
            </SectionReveal>
            <div className="mt-16 grid border-y border-[rgb(var(--line))] lg:grid-cols-3">
              {proofPoints.map(([number, title, copy], index) => (
                <SectionReveal key={title} delay={index * 0.06}>
                  <article className="min-h-72 border-b border-[rgb(var(--line))] p-6 lg:border-b-0 lg:border-r last:lg:border-r-0">
                    <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgb(var(--muted))]">
                      {number}
                    </span>
                    <h3 className="mt-16 text-3xl font-black uppercase leading-none tracking-[-0.04em]">
                      {title}
                    </h3>
                    <p className="mt-6 text-sm leading-7 text-[rgb(var(--muted))]">
                      {copy}
                    </p>
                  </article>
                </SectionReveal>
              ))}
            </div>
            <SectionReveal delay={0.16}>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 border-l border-[rgb(var(--foreground))] pl-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                {trustSignals.map((signal) => (
                  <span key={signal}>{signal}</span>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>

        <section id="about" className="py-24 md:py-32">
          <div className="atc-container grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <SectionReveal>
              <SectionIntro label="About" title="Systems thinking for business execution." />
            </SectionReveal>
            <SectionReveal delay={0.12}>
              <div className="border-l border-[rgb(var(--foreground))] pl-8">
                <p className="text-2xl leading-10 tracking-[-0.03em] text-[rgb(var(--foreground))] md:text-4xl md:leading-[1.18]">
                  ATC Systems & Solutions builds websites, automation tools,
                  internal systems, dashboards, and operational platforms for
                  businesses that need clarity, reliability, and scale.
                </p>
                <p className="mt-8 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                  Every interface, workflow, and backend process is treated as part
                  of one operating architecture: structured enough to maintain,
                  precise enough to trust, and flexible enough to grow.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        <ContactSection />
        <Footer />
      </main>
    </>
  );
}

function SectionIntro({
  label,
  title,
  supportingText
}: {
  label: string;
  title: string;
  supportingText?: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
        {label}
      </p>
      <h2 className="mt-6 max-w-4xl text-4xl font-black uppercase leading-[0.96] tracking-[-0.045em] md:text-6xl">
        {title}
      </h2>
      {supportingText && (
        <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
          {supportingText}
        </p>
      )}
      <LineReveal className="mt-8 block h-px w-full max-w-2xl bg-[rgb(var(--foreground)/0.32)]" />
    </div>
  );
}
