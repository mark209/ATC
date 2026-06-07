import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { LmsShowcaseBackground } from "@/components/lms-showcase-background";
import { LineReveal, SectionReveal } from "@/components/section-reveal";

export const metadata: Metadata = {
  title: "Academic LMS Platform | ATC Systems & Solutions",
  description:
    "A premium static LMS product showcase for schools, training centers, and online education providers."
};

const subjects = [
  { name: "Web Systems", progress: 92, status: "Submitted", grade: 92 },
  { name: "Database Management", progress: 74, status: "Pending Review", grade: 88 },
  { name: "Software Engineering", progress: 100, status: "Graded", grade: 95 }
];

const features = [
  "Student and admin portals",
  "Subject management",
  "Assessment builder",
  "Timed exams",
  "Submission tracking",
  "Grade publishing",
  "Announcements",
  "Role-based access"
];

const workflow = [
  "Create subjects",
  "Enroll students",
  "Publish lessons",
  "Launch assessments",
  "Review submissions",
  "Release grades"
];

const businessValue = [
  "Reduces manual academic admin work",
  "Centralizes learning materials",
  "Improves submission tracking",
  "Gives students clear academic visibility",
  "Helps schools move away from scattered files and chats"
];

const useCases = [
  "Colleges",
  "Training centers",
  "Online schools",
  "Review centers",
  "Internal company training"
];

const platformMetrics = [
  { label: "Submission Completion", value: "82%", bars: [36, 52, 66, 82] },
  { label: "Review Queue Cleared", value: "64%", bars: [24, 42, 58, 64] },
  { label: "Average Grade Visibility", value: "92%", bars: [48, 68, 86, 92] }
];

export default function LmsShowcasePage() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative border-b border-[rgb(var(--line))] pt-28">
          <LmsShowcaseBackground />
          <div className="atc-container relative z-10 grid gap-14 py-16 lg:py-20">
            <SectionReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
                Showcase / Learning Systems
              </p>
              <h1 className="mt-6 max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[6.9rem]">
                Academic LMS Platform
              </h1>
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.42fr)] lg:items-end">
                <div>
                  <p className="max-w-4xl text-2xl leading-9 tracking-[-0.035em] md:text-4xl md:leading-[1.12]">
                    A complete learning system for schools, training centers, and online education providers.
                  </p>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-[rgb(var(--muted))] md:text-lg">
                    Manage students, subjects, assessments, submissions, grades, announcements, and academic workflows from one structured platform.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/#contact"
                    className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                  >
                    <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                    <span className="relative">Build an LMS with ATC</span>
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
              <LmsMockPreview />
            </SectionReveal>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading
                label="Platform Core"
                title="Academic operations structured into one system."
              />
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
              <SectionHeading
                label="Workflow"
                title="From subject setup to grade release."
              />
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
              <SectionHeading
                label="Business Value"
                title="Built for academic clarity and operational control."
              />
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
              <SectionHeading label="Use Cases" title="Where this system fits." />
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
                Build an LMS with ATC
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Turn academic administration, class delivery, assessment review, and grade visibility into a structured platform designed around your school or training operation.
              </p>
              <Link
                href="/#contact"
                className="focus-ring group relative mt-10 inline-block overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                <span className="relative">Build an LMS with ATC</span>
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

function LmsMockPreview() {
  return (
    <div className="relative overflow-hidden border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.88)] shadow-[0_24px_90px_rgb(var(--foreground)/0.08)] backdrop-blur-sm">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(var(--soft)/0.58),transparent_34%,rgb(var(--soft)/0.28)_72%,transparent)]" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-44 w-1/2 border-l border-[rgb(var(--foreground)/0.08)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.04)_0_1px,transparent_1px_34px)]" aria-hidden="true" />
      <div className="relative">
      <div className="flex items-center justify-between border-b border-[rgb(var(--line))] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.32)]" />
          <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.52)]" />
          <span className="h-2 w-2 bg-[rgb(var(--foreground))]" />
        </div>
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
          ATC LMS Console
        </p>
      </div>

      <div className="grid min-h-[620px] min-w-0 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Student
          </p>
          <h2 className="mt-4 text-2xl font-black uppercase leading-none tracking-[-0.045em]">
            Elijah Santos
          </h2>
          <p className="mt-4 text-xs leading-5 text-[rgb(var(--muted))]">
            Bachelor of Science in Information Technology
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:grid-cols-5 lg:grid-cols-1">
            {["Dashboard", "Subjects", "Assessments", "Grades", "Admin"].map((item, index) => (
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

        <div className="grid min-w-0 gap-0">
          <div className="grid border-b border-[rgb(var(--line))] sm:grid-cols-3">
            {platformMetrics.map((metric, index) => (
              <div
                key={metric.label}
                className={`min-w-0 p-5 ${index > 0 ? "border-t border-[rgb(var(--line))] sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="max-w-36 text-[0.6rem] font-semibold uppercase leading-4 tracking-[0.2em] text-[rgb(var(--muted))]">
                  {metric.label}
                </p>
                <p className="mt-4 text-4xl font-black tracking-[-0.06em]">
                  {metric.value}
                </p>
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

          <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)]">
            <section className="min-w-0 border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
              <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                    Student Dashboard
                  </p>
                  <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.045em]">
                    Active Term
                  </h3>
                </div>
                <div className="max-w-28 border-l border-[rgb(var(--foreground))] pl-4 text-right sm:justify-self-end">
                  <p className="text-[0.58rem] font-semibold uppercase leading-4 tracking-[0.18em] text-[rgb(var(--muted))]">
                    Grade Avg.
                  </p>
                  <p className="mt-2 text-4xl font-black tracking-[-0.06em]">91.7</p>
                </div>
              </div>

              <div className="mt-8 border-t border-[rgb(var(--line))]">
                {subjects.map((subject) => (
                  <div key={subject.name} className="border-b border-[rgb(var(--line))] py-5">
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                      <div className="min-w-0">
                        <h4 className="text-xl font-semibold tracking-[-0.035em]">
                          {subject.name}
                        </h4>
                        <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                          {subject.status}
                        </p>
                      </div>
                      <p className="text-4xl font-black tracking-[-0.06em]">{subject.grade}</p>
                    </div>
                    <div className="mt-5 h-2 bg-[rgb(var(--foreground)/0.12)]" aria-hidden="true">
                      <div
                        className="h-full bg-[rgb(var(--foreground))]"
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid min-w-0">
              <div className="border-b border-[rgb(var(--line))] p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  Assessment Panel
                </p>
                <div className="mt-5 grid gap-3">
                  {["Timed exam: Web Systems Midterm", "Project rubric: Software Engineering", "Quiz bank: Database Management"].map((item, index) => (
                    <div key={item} className="grid min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-3 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] p-3">
                      <span className="grid h-9 place-items-center bg-[rgb(var(--foreground))] text-xs font-black text-[rgb(var(--inverse))]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-5">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-b border-[rgb(var(--line))] p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  Submission Status
                </p>
                <div className="mt-5 grid border border-[rgb(var(--line))] sm:grid-cols-3">
                  {["Submitted", "Pending Review", "Graded"].map((status, index) => (
                    <div
                      key={status}
                      className={`min-h-24 min-w-0 p-3 ${index > 0 ? "border-t border-[rgb(var(--line))] sm:border-l sm:border-t-0" : ""}`}
                    >
                      <p className="text-3xl font-black tracking-[-0.06em]">
                        {[18, 7, 14][index]}
                      </p>
                      <p className="mt-3 text-[0.56rem] font-semibold uppercase leading-4 tracking-[0.12em] text-[rgb(var(--muted))]">
                        {status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  Admin Controls
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Publish grades", "Open review", "Send announcement", "Manage access"].map((control) => (
                    <div
                      key={control}
                      className="min-w-0 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] px-3 py-4 text-[0.66rem] font-semibold uppercase leading-5 tracking-[0.14em]"
                    >
                      {control}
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
