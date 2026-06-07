import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { LineReveal, SectionReveal } from "@/components/section-reveal";
import { QuotationShowcaseBackground } from "@/components/quotation-showcase-background";

export const metadata: Metadata = {
  title: "Service Quotation & Scheduling System | ATC Systems & Solutions",
  description:
    "A premium static service workflow showcase for inquiries, quotations, approvals, schedules, and service tracking."
};

const quotationItems = [
  { name: "General cleaning", type: "Service", amount: "PHP 1,200" },
  { name: "Diagnostic fee", type: "Labor", amount: "PHP 500" },
  { name: "Capacitor replacement", type: "Parts", amount: "PHP 1,850" },
  { name: "Labor charge", type: "Labor", amount: "PHP 900" }
];

const statuses = ["New Inquiry", "Quotation Sent", "Approved", "Scheduled", "Completed"];

const features = [
  "Inquiry management",
  "Quotation builder",
  "Service templates",
  "Labor and parts itemization",
  "Customer approval tracking",
  "Service scheduling",
  "Status monitoring",
  "Printable quotation layout"
];

const workflow = [
  "Receive inquiry",
  "Create quotation",
  "Send estimate",
  "Track approval",
  "Schedule service",
  "Mark job complete"
];

const businessValue = [
  "Prevents missed inquiries",
  "Speeds up quotation creation",
  "Reduces repetitive manual work",
  "Keeps customers and schedules organized",
  "Gives owners visibility over service operations"
];

const useCases = [
  "Aircon service centers",
  "Repair shops",
  "Contractors",
  "Cleaning services",
  "Installation services",
  "Maintenance businesses"
];

const estimateMetrics = [
  { label: "Approval Progress", value: "80%", bars: [20, 40, 60, 80] },
  { label: "Scheduled Jobs", value: "12", bars: [35, 48, 72, 92] },
  { label: "Open Inquiries", value: "07", bars: [82, 64, 48, 30] }
];

export default function QuotationSystemShowcasePage() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative border-b border-[rgb(var(--line))] pt-28">
          <QuotationShowcaseBackground />
          <div className="atc-container relative z-10 grid gap-14 py-16 lg:py-20">
            <SectionReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
                Showcase / Service Operations
              </p>
              <h1 className="mt-6 max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[6.9rem]">
                Service Quotation & Scheduling System
              </h1>
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.42fr)] lg:items-end">
                <div>
                  <p className="max-w-4xl text-2xl leading-9 tracking-[-0.035em] md:text-4xl md:leading-[1.12]">
                    A structured system for inquiries, quotations, approvals, schedules, and service tracking.
                  </p>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-[rgb(var(--muted))] md:text-lg">
                    Built for service-based businesses that need to move faster from customer inquiry to approved quotation and scheduled work.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/#contact"
                    className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                  >
                    <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                    <span className="relative">Automate Your Service Workflow</span>
                  </Link>
                  <Link
                    href="/"
                    className="focus-ring group relative border border-[rgb(var(--line))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[rgb(var(--foreground))]"
                  >
                    Back to ATC
                    <span className="absolute inset-x-4 bottom-3 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  </Link>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.16} amount={0.12} className="min-w-0">
              <QuotationMockPreview />
            </SectionReveal>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading label="System Core" title="Service requests converted into controlled jobs." />
            </SectionReveal>
            <div className="border-t border-[rgb(var(--line))]">
              {features.map((feature, index) => (
                <SectionReveal key={feature} delay={index * 0.035}>
                  <div className="group grid gap-4 border-b border-[rgb(var(--line))] py-6 transition-colors duration-500 hover:border-[rgb(var(--foreground))] sm:grid-cols-[96px_1fr] sm:items-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))] transition-colors duration-500 group-hover:text-[rgb(var(--foreground))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-2xl font-semibold tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:text-4xl">
                      {feature}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] bg-[rgb(var(--soft)/0.42)] py-24 md:py-32">
          <div className="atc-container">
            <SectionReveal>
              <SectionHeading label="Workflow" title="From first inquiry to completed service." />
            </SectionReveal>
            <div className="mt-16 grid border-y border-[rgb(var(--line))] lg:grid-cols-6">
              {workflow.map((step, index) => (
                <SectionReveal key={step} delay={index * 0.05}>
                  <div className="group relative min-h-56 overflow-hidden border-b border-[rgb(var(--line))] p-6 transition-colors duration-500 hover:border-[rgb(var(--foreground))] lg:border-b-0 lg:border-r last:lg:border-r-0">
                    <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgb(var(--muted))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-20 text-2xl font-black uppercase leading-none tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                      {step}
                    </h3>
                    <span className="absolute bottom-0 left-0 h-14 w-3 origin-bottom scale-y-0 bg-[rgb(var(--foreground))] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-16 lg:grid-cols-2 lg:gap-20">
            <SectionReveal>
              <SectionHeading label="Business Value" title="Built to make service operations visible." />
              <div className="mt-12 border-t border-[rgb(var(--line))]">
                {businessValue.map((item, index) => (
                  <p
                    key={item}
                    className="grid gap-4 border-b border-[rgb(var(--line))] py-5 text-base leading-7 text-[rgb(var(--muted))] sm:grid-cols-[72px_1fr]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[rgb(var(--foreground))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal delay={0.12}>
              <SectionHeading label="Use Cases" title="Designed for service-based operations." />
              <div className="mt-12 grid border-t border-[rgb(var(--line))] sm:grid-cols-2">
                {useCases.map((useCase, index) => (
                  <div
                    key={useCase}
                    className={`min-h-32 border-b border-[rgb(var(--line))] py-7 ${
                      index % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"
                    }`}
                  >
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                      Use {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-7 text-2xl font-semibold tracking-[-0.035em]">
                      {useCase}
                    </h3>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>

        <section className="py-24 md:py-32">
          <div className="atc-container border-l border-[rgb(var(--foreground))] pl-8">
            <SectionReveal>
              <p className="max-w-4xl text-4xl font-black uppercase leading-[0.96] tracking-[-0.045em] md:text-6xl">
                Automate Your Service Workflow
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Turn service inquiries, quotations, approvals, schedules, and completed jobs into one operational workflow.
              </p>
              <Link
                href="/#contact"
                className="focus-ring group relative mt-10 inline-block overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                <span className="relative">Automate Your Service Workflow</span>
              </Link>
            </SectionReveal>
          </div>
        </section>
      </main>
    </>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
        {label}
      </p>
      <h2 className="mt-6 max-w-4xl text-4xl font-black uppercase leading-[0.96] tracking-[-0.045em] md:text-6xl">
        {title}
      </h2>
      <LineReveal className="mt-8 block h-px w-full max-w-2xl bg-[rgb(var(--foreground)/0.32)]" />
    </div>
  );
}

function QuotationMockPreview() {
  const total = "PHP 4,450";

  return (
    <div className="relative overflow-hidden border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.88)] shadow-[0_24px_90px_rgb(var(--foreground)/0.08)] backdrop-blur-sm">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(var(--soft)/0.58),transparent_34%,rgb(var(--soft)/0.28)_72%,transparent)]" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-52 w-1/2 border-l border-[rgb(var(--foreground)/0.08)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.04)_0_1px,transparent_1px_34px)]" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-[rgb(var(--line))] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.32)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.52)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground))]" />
          </div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            ATC Service Operations Console
          </p>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
              Customer
            </p>
            <h2 className="mt-4 text-3xl font-black uppercase leading-none tracking-[-0.05em]">
              Maria Reyes
            </h2>
            <p className="mt-4 text-xs leading-5 text-[rgb(var(--muted))]">
              Aircon Cleaning and Repair quotation, approval, and scheduled service workflow.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:grid-cols-5 lg:grid-cols-1">
              {["Inquiries", "Quote", "Approval", "Schedule", "Jobs"].map((item, index) => (
                <span
                  key={item}
                  className={`border border-[rgb(var(--line))] px-3 py-3 ${
                    index === 1 ? "bg-[rgb(var(--foreground))] text-[rgb(var(--inverse))]" : ""
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </aside>

          <div className="grid min-w-0">
            <div className="grid border-b border-[rgb(var(--line))] md:grid-cols-3">
              {estimateMetrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`min-w-0 p-5 ${index > 0 ? "border-t border-[rgb(var(--line))] md:border-l md:border-t-0" : ""}`}
                >
                  <p className="max-w-36 text-[0.6rem] font-semibold uppercase leading-4 tracking-[0.2em] text-[rgb(var(--muted))]">
                    {metric.label}
                  </p>
                  <p className="mt-4 text-4xl font-black tracking-[-0.06em]">{metric.value}</p>
                  <div className="mt-5 flex h-20 items-end gap-2" aria-hidden="true">
                    {metric.bars.map((bar, barIndex) => (
                      <span
                        key={`${metric.label}-${bar}`}
                        className="w-full bg-[rgb(var(--foreground))]"
                        style={{ height: `${bar}%`, opacity: 0.34 + barIndex * 0.18 }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
              <section className="min-w-0 border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
                <div className="grid gap-5 border-b border-[rgb(var(--line))] pb-5 md:grid-cols-[minmax(0,1fr)_160px] md:items-end">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Quotation Builder
                    </p>
                    <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.045em]">
                      Aircon Cleaning and Repair
                    </h3>
                  </div>
                  <div className="border-l border-[rgb(var(--foreground))] pl-5">
                    <p className="text-[0.58rem] font-semibold uppercase leading-4 tracking-[0.16em] text-[rgb(var(--muted))]">
                      Total Estimate
                    </p>
                    <p className="mt-2 text-3xl font-black tracking-[-0.06em]">{total}</p>
                  </div>
                </div>

                <div className="border-b border-[rgb(var(--line))]">
                  {quotationItems.map((item) => (
                    <div key={item.name} className="grid gap-4 border-b border-[rgb(var(--line))] py-5 last:border-b-0 md:grid-cols-[minmax(0,1fr)_100px_120px] md:items-center">
                      <p className="text-lg font-semibold tracking-[-0.035em]">{item.name}</p>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                        {item.type}
                      </p>
                      <p className="text-right text-base font-semibold">{item.amount}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Approval Status
                    </p>
                    <div className="mt-5 grid gap-2">
                      {statuses.map((status, index) => (
                        <div key={status} className="grid grid-cols-[34px_1fr] items-center gap-3 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] p-3">
                          <span className={`h-3 w-3 ${index <= 2 ? "bg-[rgb(var(--foreground))]" : "border border-[rgb(var(--foreground)/0.3)]"}`} />
                          <p className="text-sm">{status}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border-l border-[rgb(var(--foreground))] pl-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Printable Layout
                    </p>
                    <p className="mt-4 text-2xl font-semibold leading-8 tracking-[-0.04em]">
                      Customer-ready quotation with itemized labor, parts, totals, and approval tracking.
                    </p>
                  </div>
                </div>
              </section>

              <section className="grid min-w-0">
                <div className="border-b border-[rgb(var(--line))] p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                    Customer Inquiry List
                  </p>
                  <div className="mt-5 grid gap-3">
                    {["Maria Reyes / Aircon repair", "New Inquiry / Unit not cooling", "Quotation Sent / Awaiting approval"].map((item, index) => (
                      <div key={item} className="grid grid-cols-[34px_minmax(0,1fr)] gap-3 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] p-3">
                        <span className="grid h-8 place-items-center bg-[rgb(var(--foreground))] text-[0.62rem] font-black text-[rgb(var(--inverse))]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm leading-5">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-b border-[rgb(var(--line))] p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                    Service Schedule Calendar
                  </p>
                  <div className="mt-5 grid grid-cols-4 border border-[rgb(var(--line))]">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Next"].map((day, index) => (
                      <div key={day} className={`min-h-20 p-3 ${index % 4 !== 0 ? "border-l border-[rgb(var(--line))]" : ""} ${index > 3 ? "border-t border-[rgb(var(--line))]" : ""}`}>
                        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--muted))]">
                          {day}
                        </p>
                        {index === 2 && <div className="mt-4 h-8 bg-[rgb(var(--foreground))]" />}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                    Job Completion Status
                  </p>
                  <div className="mt-5 grid grid-cols-3 border border-[rgb(var(--line))]">
                    {["Scheduled", "In Progress", "Completed"].map((label, index) => (
                      <div key={label} className={`min-h-24 p-3 ${index > 0 ? "border-l border-[rgb(var(--line))]" : ""}`}>
                        <p className="text-3xl font-black tracking-[-0.06em]">{[8, 3, 14][index]}</p>
                        <p className="mt-3 text-[0.56rem] font-semibold uppercase leading-4 tracking-[0.12em] text-[rgb(var(--muted))]">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
