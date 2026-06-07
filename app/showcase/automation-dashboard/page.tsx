import type { Metadata } from "next";
import Link from "next/link";
import { AutomationShowcaseBackground } from "@/components/automation-showcase-background";
import { Header } from "@/components/header";
import { LineReveal, SectionReveal } from "@/components/section-reveal";

export const metadata: Metadata = {
  title: "Automation & Operations Dashboard | ATC Systems & Solutions",
  description:
    "A premium static automation dashboard showcase for repetitive workflows, reports, alerts, and business operations."
};

const automations = [
  { name: "Lead Sync to Google Sheets", status: "Running", load: 82 },
  { name: "Daily Report Generator", status: "Completed", load: 100 },
  { name: "Follow-up Reminder", status: "Needs Review", load: 58 },
  { name: "Customer Status Update", status: "Failed", load: 24 },
  { name: "Quotation Notification", status: "Scheduled", load: 46 }
];

const features = [
  "Workflow automation",
  "Scheduled tasks",
  "Data syncing",
  "Notifications",
  "Report generation",
  "Error monitoring",
  "Admin control panel",
  "Activity logs"
];

const workflow = [
  "Identify repetitive process",
  "Connect data source",
  "Define automation rule",
  "Run scheduled task",
  "Monitor results",
  "Optimize workflow"
];

const businessValue = [
  "Reduces repetitive admin work",
  "Improves consistency",
  "Prevents forgotten tasks",
  "Speeds up reporting",
  "Gives owners operational visibility"
];

const useCases = [
  "Admin teams",
  "Sales teams",
  "Operations teams",
  "Lead generation businesses",
  "Service companies",
  "Internal departments"
];

const performanceMetrics = [
  { label: "Tasks Automated", value: "1,284", bars: [36, 48, 66, 88] },
  { label: "Manual Work Reduced", value: "76%", bars: [28, 52, 70, 76] },
  { label: "Successful Runs", value: "98%", bars: [64, 78, 92, 98] }
];

const activity = [
  "Lead record synced from form intake",
  "Daily report sent to operations inbox",
  "Reminder queued for pending quotation",
  "Customer status update needs review"
];

export default function AutomationDashboardShowcasePage() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative border-b border-[rgb(var(--line))] pt-28">
          <AutomationShowcaseBackground />
          <div className="atc-container relative z-10 grid gap-14 py-16 lg:py-20">
            <SectionReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
                Showcase / Automation Systems
              </p>
              <h1 className="mt-6 max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[6.9rem]">
                Automation & Operations Dashboard
              </h1>
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.42fr)] lg:items-end">
                <div>
                  <p className="max-w-4xl text-2xl leading-9 tracking-[-0.035em] md:text-4xl md:leading-[1.12]">
                    A control center for repetitive workflows, reports, tasks, alerts, and business operations.
                  </p>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-[rgb(var(--muted))] md:text-lg">
                    Connect data, reduce manual work, automate repetitive actions, and give teams a clear view of what is happening.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/#contact"
                    className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                  >
                    <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                    <span className="relative">Automate Your Business Process</span>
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
              <AutomationMockPreview />
            </SectionReveal>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading label="Dashboard Core" title="Operational automation in one structured console." />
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
              <SectionHeading label="Workflow" title="From repetitive task to monitored automation." />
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
              <SectionHeading label="Business Value" title="Built to remove repetitive operational drag." />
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
              <SectionHeading label="Use Cases" title="Designed for teams with recurring work." />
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
                Automate Your Business Process
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Turn recurring updates, reports, reminders, and alerts into a monitored operating system for your team.
              </p>
              <Link
                href="/#contact"
                className="focus-ring group relative mt-10 inline-block overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                <span className="relative">Automate Your Business Process</span>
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

function AutomationMockPreview() {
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
            ATC Operations Console
          </p>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
              Admin Control Panel
            </p>
            <h2 className="mt-4 text-3xl font-black uppercase leading-none tracking-[-0.05em]">
              Operations
            </h2>
            <p className="mt-4 text-xs leading-5 text-[rgb(var(--muted))]">
              Workflow rules, schedules, reports, alerts, and activity logs in one monitored dashboard.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:grid-cols-5 lg:grid-cols-1">
              {["Automations", "Tasks", "Sync", "Alerts", "Reports"].map((item, index) => (
                <span
                  key={item}
                  className={`border border-[rgb(var(--line))] px-3 py-3 ${
                    index === 0 ? "bg-[rgb(var(--foreground))] text-[rgb(var(--inverse))]" : ""
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </aside>

          <div className="grid min-w-0">
            <div className="grid border-b border-[rgb(var(--line))] md:grid-cols-3">
              {performanceMetrics.map((metric, index) => (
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
                <div className="flex flex-col gap-3 border-b border-[rgb(var(--line))] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Workflow Automation List
                    </p>
                    <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.045em]">
                      Active Rules
                    </h3>
                  </div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                    Task Status / Data Sync
                  </p>
                </div>

                <div className="border-b border-[rgb(var(--line))]">
                  {automations.map((automation, index) => (
                    <div key={automation.name} className="grid gap-4 border-b border-[rgb(var(--line))] py-5 last:border-b-0 md:grid-cols-[minmax(0,1fr)_140px] md:items-center">
                      <div className="min-w-0">
                        <p className="text-lg font-semibold tracking-[-0.035em]">{automation.name}</p>
                        <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                          {automation.status}
                        </p>
                      </div>
                      <div>
                        <div className="h-2 bg-[rgb(var(--foreground)/0.12)]" aria-hidden="true">
                          <div className="h-full bg-[rgb(var(--foreground))]" style={{ width: `${automation.load}%` }} />
                        </div>
                        <p className="mt-2 text-right text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                          {automation.load}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Report Summary
                    </p>
                    <p className="mt-4 text-2xl font-semibold leading-8 tracking-[-0.04em]">
                      Daily operations report generated, queued, and delivered to the admin inbox.
                    </p>
                  </div>
                  <div className="border-l border-[rgb(var(--foreground))] pl-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Data Sync Status
                    </p>
                    <p className="mt-4 text-5xl font-black tracking-[-0.06em]">04/05</p>
                    <p className="mt-2 text-xs leading-5 text-[rgb(var(--muted))]">
                      connected sources updated in the last scheduled cycle
                    </p>
                  </div>
                </div>
              </section>

              <section className="grid min-w-0">
                <div className="border-b border-[rgb(var(--line))] p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                    Alerts Panel
                  </p>
                  <div className="mt-5 grid gap-3">
                    {["Customer Status Update failed", "Follow-up Reminder needs review", "Quotation Notification scheduled"].map((alert, index) => (
                      <div key={alert} className="grid grid-cols-[34px_minmax(0,1fr)] gap-3 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] p-3">
                        <span className="grid h-8 place-items-center bg-[rgb(var(--foreground))] text-[0.62rem] font-black text-[rgb(var(--inverse))]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm leading-5">{alert}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                    Recent Activity Log
                  </p>
                  <div className="mt-5 grid gap-0 border-t border-[rgb(var(--line))]">
                    {activity.map((item, index) => (
                      <p key={item} className="grid grid-cols-[48px_1fr] gap-3 border-b border-[rgb(var(--line))] py-4 text-sm leading-5">
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </p>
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
