import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { LineReveal, SectionReveal } from "@/components/section-reveal";
import { WebsiteShowcaseBackground } from "@/components/website-showcase-background";

export const metadata: Metadata = {
  title: "Professional Business Website | ATC Systems & Solutions",
  description:
    "A premium static business website showcase for companies that need a professional digital foundation."
};

const businessExamples = [
  "Service company",
  "Clinic",
  "Construction firm",
  "Consulting business",
  "Local brand"
];

const features = [
  "Responsive landing pages",
  "Service pages",
  "Contact forms",
  "SEO-ready structure",
  "Trust sections",
  "Testimonials",
  "Analytics-ready layout",
  "Fast-loading frontend"
];

const workflow = [
  "Define business goals",
  "Plan website structure",
  "Design brand-aligned UI",
  "Build responsive pages",
  "Connect inquiry form",
  "Launch and optimize"
];

const businessValue = [
  "Builds credibility",
  "Helps customers understand services",
  "Generates inquiries",
  "Reduces dependence on social media pages",
  "Creates a professional digital foundation"
];

const useCases = [
  "Local businesses",
  "Service providers",
  "Clinics",
  "Construction companies",
  "Consultants",
  "Small enterprises"
];

const siteMetrics = [
  { label: "Inquiry Path Clarity", value: "94%", bars: [40, 62, 78, 94] },
  { label: "Mobile Readiness", value: "100%", bars: [52, 74, 90, 100] },
  { label: "Trust Section Coverage", value: "86%", bars: [34, 58, 72, 86] }
];

export default function BusinessWebsiteShowcasePage() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative border-b border-[rgb(var(--line))] pt-28">
          <WebsiteShowcaseBackground />
          <div className="atc-container relative z-10 grid gap-14 py-16 lg:py-20">
            <SectionReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
                Showcase / Business Websites
              </p>
              <h1 className="mt-6 max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[6.9rem]">
                Professional Business Website
              </h1>
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.42fr)] lg:items-end">
                <div>
                  <p className="max-w-4xl text-2xl leading-9 tracking-[-0.035em] md:text-4xl md:leading-[1.12]">
                    A modern website built to present your business clearly, professionally, and confidently.
                  </p>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-[rgb(var(--muted))] md:text-lg">
                    Designed for companies that need more than a basic online presence - a website that explains services, builds trust, and turns visitors into inquiries.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/#contact"
                    className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                  >
                    <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                    <span className="relative">Build Your Business Website</span>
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
              <BusinessWebsiteMockPreview />
            </SectionReveal>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading label="Website Core" title="A professional front door for your business." />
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
              <SectionHeading label="Workflow" title="From business goals to launched website." />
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
              <SectionHeading label="Business Value" title="Built to convert clarity into inquiries." />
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
              <SectionHeading label="Use Cases" title="Designed for real business categories." />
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
                Build Your Business Website
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Turn your services, proof, and contact path into a polished website that gives customers the confidence to inquire.
              </p>
              <Link
                href="/#contact"
                className="focus-ring group relative mt-10 inline-block overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                <span className="relative">Build Your Business Website</span>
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

function BusinessWebsiteMockPreview() {
  return (
    <div className="relative overflow-hidden border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.88)] shadow-[0_24px_90px_rgb(var(--foreground)/0.08)] backdrop-blur-sm">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(var(--soft)/0.58),transparent_34%,rgb(var(--soft)/0.3)_74%,transparent)]" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-52 w-1/2 border-l border-[rgb(var(--foreground)/0.08)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.04)_0_1px,transparent_1px_34px)]" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-[rgb(var(--line))] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.32)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.52)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground))]" />
          </div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            ATC Website Preview
          </p>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_280px]">
          <section className="min-w-0 border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
            <div className="grid gap-8 border-b border-[rgb(var(--line))] pb-8 lg:grid-cols-[minmax(0,0.68fr)_minmax(260px,0.32fr)]">
              <div className="min-w-0">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                  Homepage Hero
                </p>
                <h2 className="mt-5 max-w-3xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.055em] md:text-7xl">
                  Clear services. Confident first impression.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                  Meridian Works helps homeowners and small teams plan, repair, and improve spaces with a professional service experience.
                </p>
                <div className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
                  <span className="border border-[rgb(var(--foreground))] bg-[rgb(var(--foreground))] px-5 py-3 text-center text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--inverse))]">
                    Request Estimate
                  </span>
                  <span className="border border-[rgb(var(--line))] px-5 py-3 text-center text-[0.64rem] font-semibold uppercase tracking-[0.22em]">
                    View Services
                  </span>
                </div>
              </div>
              <div className="grid content-between border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.48)] p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  Business Examples
                </p>
                <div className="mt-8 grid gap-3">
                  {businessExamples.map((example, index) => (
                    <p key={example} className="grid grid-cols-[34px_1fr] items-center gap-3 border-b border-[rgb(var(--line))] pb-3 text-sm">
                      <span className="text-[0.62rem] font-black tracking-[-0.03em]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{example}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid border-b border-[rgb(var(--line))] md:grid-cols-3">
              {siteMetrics.map((metric, index) => (
                <div key={metric.label} className={`min-w-0 p-5 ${index > 0 ? "border-t border-[rgb(var(--line))] md:border-l md:border-t-0" : ""}`}>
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

            <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.72fr)]">
              <div className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                  Services Section
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {["Consultation", "Site Planning", "Project Support"].map((service) => (
                    <div key={service} className="min-h-32 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)] p-4">
                      <p className="text-lg font-semibold tracking-[-0.035em]">{service}</p>
                      <div className="mt-8 h-px bg-[rgb(var(--foreground)/0.22)]" />
                      <p className="mt-4 text-xs leading-5 text-[rgb(var(--muted))]">
                        Structured page copy for service clarity.
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-5 border-t border-[rgb(var(--line))] pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      About Section
                    </p>
                    <p className="mt-4 text-2xl font-semibold leading-8 tracking-[-0.04em]">
                      Local expertise presented with a clear company story and proof points.
                    </p>
                  </div>
                  <div className="border-l border-[rgb(var(--foreground))] pl-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                      Testimonials
                    </p>
                    <p className="mt-4 text-base leading-7">
                      "Clear process, fast response, and a professional website experience."
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                      Client Review
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                  Contact Form
                </p>
                <div className="mt-5 grid gap-3">
                  {["Name", "Email", "Service Needed"].map((field) => (
                    <div key={field} className="border border-[rgb(var(--line))] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                      {field}
                    </div>
                  ))}
                  <div className="min-h-24 border border-[rgb(var(--line))] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                    Message
                  </div>
                  <div className="bg-[rgb(var(--foreground))] px-4 py-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--inverse))]">
                    Send Inquiry
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="grid min-h-[640px] content-center p-5">
            <div className="mx-auto w-full max-w-[220px] border border-[rgb(var(--foreground)/0.4)] bg-[rgb(var(--background)/0.72)] p-3 shadow-[0_18px_60px_rgb(var(--foreground)/0.1)]">
              <div className="border-b border-[rgb(var(--line))] pb-3 text-center text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                Mobile Responsive Preview
              </div>
              <div className="pt-4">
                <div className="h-20 bg-[rgb(var(--foreground))]" />
                <div className="mt-4 h-5 w-4/5 bg-[rgb(var(--foreground)/0.82)]" />
                <div className="mt-2 h-5 w-3/5 bg-[rgb(var(--foreground)/0.82)]" />
                <div className="mt-5 grid gap-2">
                  <span className="h-10 border border-[rgb(var(--line))]" />
                  <span className="h-10 border border-[rgb(var(--line))]" />
                  <span className="h-10 border border-[rgb(var(--line))]" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <span className="h-16 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)]" />
                  <span className="h-16 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.44)]" />
                </div>
                <div className="mt-5 h-12 bg-[rgb(var(--foreground))]" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
