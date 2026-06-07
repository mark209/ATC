import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { EcommerceShowcaseBackground } from "@/components/ecommerce-showcase-background";
import { Header } from "@/components/header";
import { LineReveal, SectionReveal } from "@/components/section-reveal";

export const metadata: Metadata = {
  title: "Modern E-Commerce Platform | ATC Systems & Solutions",
  description:
    "A premium capability showcase for a custom modern e-commerce platform engineered by ATC Systems & Solutions."
};

const products = [
  { name: "Premium Desk Lamp", category: "Workspace", price: "$189", stock: "In stock" },
  { name: "Minimalist Office Chair", category: "Furniture", price: "$420", stock: "8 left" },
  { name: "Ceramic Coffee Set", category: "Home Goods", price: "$76", stock: "In stock" },
  { name: "Leather Notebook", category: "Stationery", price: "$48", stock: "In stock" },
  { name: "Wireless Desk Charger", category: "Technology", price: "$96", stock: "12 left" },
  { name: "Modern Wall Clock", category: "Decor", price: "$138", stock: "In stock" }
];

const overviewScreens = [
  "Storefront",
  "Product Catalog",
  "Product Detail Page",
  "Shopping Cart",
  "Checkout",
  "Customer Account",
  "Admin Dashboard"
];

const features = [
  "Product Management",
  "Inventory Tracking",
  "Order Processing",
  "Customer Accounts",
  "Sales Analytics",
  "Discount Management",
  "Content Management",
  "Mobile Optimization",
  "SEO Ready",
  "Reporting Dashboard"
];

const workflow = [
  "Add Product",
  "Publish Catalog",
  "Customer Places Order",
  "Payment Received",
  "Order Processed",
  "Shipment Created",
  "Order Delivered",
  "Business Analytics Updated"
];

const businessValue = [
  "Increase Online Sales",
  "Improve Product Visibility",
  "Reduce Manual Order Processing",
  "Centralize Customer Data",
  "Track Business Performance",
  "Scale Operations Efficiently"
];

const builtFor = [
  "Retail Brands",
  "Furniture Stores",
  "Beauty Products",
  "Clothing Brands",
  "Home Goods",
  "Bookstores",
  "Food Businesses",
  "Specialty Shops"
];

const metrics = [
  { label: "Monthly Revenue", value: "$128K", bars: [42, 56, 72, 88] },
  { label: "Orders Processed", value: "1,284", bars: [30, 48, 68, 82] },
  { label: "Cart Recovery", value: "31%", bars: [20, 34, 44, 58] }
];

const recentOrders = [
  ["#1048", "Premium Desk Lamp", "$189", "Paid"],
  ["#1047", "Ceramic Coffee Set", "$76", "Packed"],
  ["#1046", "Minimalist Office Chair", "$420", "Review"],
  ["#1045", "Wireless Desk Charger", "$96", "Shipped"]
];

export default function EcommerceShowcasePage() {
  return (
    <>
      <Header />
      <main id="top" className="overflow-hidden">
        <section className="relative border-b border-[rgb(var(--line))] pt-28">
          <EcommerceShowcaseBackground />
          <div className="atc-container relative z-10 grid gap-14 py-16 lg:py-20">
            <SectionReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
                Showcase / Commerce Systems
              </p>
              <h1 className="mt-6 max-w-6xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[6.9rem]">
                Modern E-Commerce Platform
              </h1>
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.42fr)] lg:items-end">
                <div>
                  <p className="max-w-4xl text-2xl leading-9 tracking-[-0.035em] md:text-4xl md:leading-[1.12]">
                    A Modern Commerce Experience Built For Growth.
                  </p>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-[rgb(var(--muted))] md:text-lg">
                    Custom e-commerce platforms designed to help businesses showcase products, manage orders, streamline operations, and create premium shopping experiences.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/#contact"
                    className="focus-ring group relative overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
                  >
                    <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                    <span className="relative">Build an E-Commerce Platform</span>
                  </Link>
                  <a
                    href="#features"
                    className="focus-ring group relative border border-[rgb(var(--line))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[rgb(var(--foreground))]"
                  >
                    Explore Features
                    <span className="absolute inset-x-4 bottom-3 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  </a>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.16} amount={0.12} className="min-w-0">
              <CommerceHeroMockup />
            </SectionReveal>
          </div>
        </section>

        <section className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading
                label="Platform Overview"
                title="A complete commerce ecosystem."
                supportingText="The platform connects the premium storefront, product operations, checkout, customer accounts, and admin controls into one structured system."
              />
            </SectionReveal>
            <div className="grid border-t border-[rgb(var(--line))] sm:grid-cols-2">
              {overviewScreens.map((screen, index) => (
                <SectionReveal key={screen} delay={index * 0.035}>
                  <div className={`group min-h-40 border-b border-[rgb(var(--line))] py-7 transition-colors duration-500 hover:border-[rgb(var(--foreground))] ${index % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"}`}>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                      Screen {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-8 text-2xl font-semibold tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:text-3xl">
                      {screen}
                    </h3>
                    <div className="mt-6 h-16 border border-[rgb(var(--line))] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.08)_0_1px,transparent_1px_28px)]" />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        <ShowcaseSection
          id="storefront"
          label="Storefront Experience"
          title="A premium storefront built around product clarity."
        >
          <StorefrontPreview />
        </ShowcaseSection>

        <ShowcaseSection
          label="Product Detail Experience"
          title="Detailed product pages that help customers decide."
          muted
        >
          <ProductDetailPreview />
        </ShowcaseSection>

        <ShowcaseSection
          label="Shopping Cart & Checkout"
          title="A trustworthy path from cart review to confirmed payment."
        >
          <CheckoutPreview />
        </ShowcaseSection>

        <ShowcaseSection
          label="Customer Portal"
          title="A clear account dashboard for orders, tracking, and saved details."
          muted
        >
          <CustomerPortalPreview />
        </ShowcaseSection>

        <ShowcaseSection
          label="Admin Dashboard"
          title="Commerce operations with inventory, revenue, orders, and reports."
        >
          <AdminDashboardPreview />
        </ShowcaseSection>

        <section id="features" className="border-b border-[rgb(var(--line))] py-24 md:py-32">
          <div className="atc-container grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <SectionReveal>
              <SectionHeading label="Core Features" title="Everything needed to operate a serious commerce system." />
            </SectionReveal>
            <div className="border-t border-[rgb(var(--line))]">
              {features.map((feature, index) => (
                <SectionReveal key={feature} delay={index * 0.03}>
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
              <SectionHeading label="Business Workflow" title="From catalog publishing to analytics updates." />
            </SectionReveal>
            <div className="mt-16 grid border-y border-[rgb(var(--line))] md:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step, index) => (
                <SectionReveal key={step} delay={index * 0.04}>
                  <div className="group relative min-h-52 overflow-hidden border-b border-[rgb(var(--line))] p-6 transition-colors duration-500 hover:border-[rgb(var(--foreground))] md:border-r lg:[&:nth-child(4n)]:border-r-0">
                    <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgb(var(--muted))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-16 text-2xl font-black uppercase leading-none tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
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
              <SectionHeading label="Business Value" title="Built to turn product operations into measurable growth." />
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
              <SectionHeading label="Built For" title="Designed for modern retail categories." />
              <div className="mt-12 grid border-t border-[rgb(var(--line))] sm:grid-cols-2">
                {builtFor.map((item, index) => (
                  <div
                    key={item}
                    className={`min-h-32 border-b border-[rgb(var(--line))] py-7 ${index % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"}`}
                  >
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                      Fit {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-7 text-2xl font-semibold tracking-[-0.035em]">
                      {item}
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
                Launch A Better Commerce Experience.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgb(var(--muted))]">
                Build a custom e-commerce platform designed around your business.
              </p>
              <Link
                href="/#contact"
                className="focus-ring group relative mt-10 inline-block overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
              >
                <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
                <span className="relative">Start Your Project</span>
              </Link>
            </SectionReveal>
          </div>
        </section>
      </main>
    </>
  );
}

function SectionHeading({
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

function ShowcaseSection({
  id,
  label,
  title,
  children,
  muted = false
}: {
  id?: string;
  label: string;
  title: string;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section id={id} className={`border-b border-[rgb(var(--line))] py-24 md:py-32 ${muted ? "bg-[rgb(var(--soft)/0.42)]" : ""}`}>
      <div className="atc-container grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <SectionReveal>
          <SectionHeading label={label} title={title} />
        </SectionReveal>
        <SectionReveal delay={0.12} amount={0.12} className="min-w-0">
          {children}
        </SectionReveal>
      </div>
    </section>
  );
}

function CommerceShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.88)] shadow-[0_24px_90px_rgb(var(--foreground)/0.08)] backdrop-blur-sm">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(var(--soft)/0.58),transparent_34%,rgb(var(--soft)/0.28)_72%,transparent)]" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-[rgb(var(--line))] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.32)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground)/0.52)]" />
            <span className="h-2 w-2 bg-[rgb(var(--foreground))]" />
          </div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            {title}
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}

function CommerceHeroMockup() {
  return (
    <CommerceShell title="ATC Commerce Console">
      <div className="grid min-h-[660px] min-w-0 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Storefront
          </p>
          <h2 className="mt-4 text-2xl font-black uppercase leading-none tracking-[-0.045em]">
            Modern Home Studio
          </h2>
          <p className="mt-4 text-xs leading-5 text-[rgb(var(--muted))]">
            Premium furniture, desk objects, and modern home essentials.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:grid-cols-4 lg:grid-cols-1">
            {["Store", "Catalog", "Cart", "Checkout", "Account", "Admin"].map((item, index) => (
              <span
                key={item}
                className={`border border-[rgb(var(--line))] px-3 py-3 ${index === 0 ? "bg-[rgb(var(--foreground))] text-[rgb(var(--inverse))]" : ""}`}
              >
                {item}
              </span>
            ))}
          </div>
        </aside>

        <div className="grid min-w-0">
          <div className="grid border-b border-[rgb(var(--line))] sm:grid-cols-3">
            {metrics.map((metric, index) => (
              <div key={metric.label} className={`min-w-0 p-5 ${index > 0 ? "border-t border-[rgb(var(--line))] sm:border-l sm:border-t-0" : ""}`}>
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

          <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_320px]">
            <section className="min-w-0 border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
              <div className="border-b border-[rgb(var(--line))] pb-7">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                  Featured Collection
                </p>
                <h3 className="mt-4 max-w-3xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] md:text-7xl">
                  Objects for a quieter workspace.
                </h3>
                <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="border border-[rgb(var(--line))] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                    Search products
                  </div>
                  <div className="bg-[rgb(var(--foreground))] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--inverse))]">
                    Shop Collection
                  </div>
                </div>
              </div>
              <ProductGrid compact />
            </section>

            <aside className="p-5">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                Live Operations
              </p>
              <div className="mt-5 border border-[rgb(var(--line))]">
                {recentOrders.map(([id, item, amount, status]) => (
                  <div key={id} className="grid grid-cols-[52px_1fr_auto] gap-3 border-b border-[rgb(var(--line))] p-4 last:border-b-0">
                    <span className="text-xs font-black tracking-[-0.03em]">{id}</span>
                    <span className="min-w-0 text-sm leading-5">{item}</span>
                    <span className="text-right text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--muted))]">{status}</span>
                    <span className="col-start-2 text-xs text-[rgb(var(--muted))]">{amount}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 border-l border-[rgb(var(--foreground))] pl-4">
                <p className="text-4xl font-black tracking-[-0.06em]">18</p>
                <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                  Low stock alerts monitored
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </CommerceShell>
  );
}

function ProductGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid ${compact ? "mt-6 gap-3 sm:grid-cols-2 xl:grid-cols-3" : "gap-4 sm:grid-cols-2 xl:grid-cols-3"}`}>
      {products.map((product, index) => (
        <article key={product.name} className="min-w-0 border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.48)] p-4">
          <div className="grid aspect-[4/3] place-items-center border border-[rgb(var(--line))] bg-[repeating-linear-gradient(135deg,rgb(var(--foreground)/0.06)_0_1px,transparent_1px_18px)]">
            <span className="h-12 w-12 border border-[rgb(var(--foreground)/0.34)] bg-[rgb(var(--background)/0.5)]" aria-hidden="true" />
          </div>
          <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            {product.category}
          </p>
          <h4 className="mt-2 text-lg font-semibold leading-6 tracking-[-0.035em]">{product.name}</h4>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[rgb(var(--line))] pt-3">
            <span className="text-lg font-black tracking-[-0.04em]">{product.price}</span>
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--muted))]">{product.stock}</span>
          </div>
          {index < 3 && !compact && (
            <p className="mt-3 text-xs leading-5 text-[rgb(var(--muted))]">
              Built for clean merchandising, visible stock state, and fast purchase decisions.
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

function StorefrontPreview() {
  return (
    <CommerceShell title="Premium Storefront Preview">
      <div className="p-5">
        <div className="grid gap-6 border-b border-[rgb(var(--line))] pb-7 lg:grid-cols-[1fr_260px]">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
              Promotional Banner
            </p>
            <h3 className="mt-4 text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] md:text-7xl">
              New arrivals for focused living.
            </h3>
          </div>
          <div className="grid content-end gap-3">
            <div className="border border-[rgb(var(--line))] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
              Search product, category, material
            </div>
            <div className="grid grid-cols-2 gap-3 text-center text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
              <span className="border border-[rgb(var(--line))] px-3 py-3">New Arrivals</span>
              <span className="border border-[rgb(var(--foreground))] bg-[rgb(var(--foreground))] px-3 py-3 text-[rgb(var(--inverse))]">Best Sellers</span>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-l border-[rgb(var(--foreground))] pl-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
          {["Lighting", "Furniture", "Home Goods", "Desk Tools", "Decor"].map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>
        <ProductGrid />
      </div>
    </CommerceShell>
  );
}

function ProductDetailPreview() {
  return (
    <CommerceShell title="Product Detail Page">
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.58fr)]">
        <div className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
            <div className="grid min-h-[420px] place-items-center border border-[rgb(var(--line))] bg-[repeating-linear-gradient(135deg,rgb(var(--foreground)/0.06)_0_1px,transparent_1px_20px)]">
              <span className="h-28 w-28 border border-[rgb(var(--foreground)/0.38)] bg-[rgb(var(--background)/0.54)]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-1">
              {[1, 2, 3].map((item) => (
                <div key={item} className="aspect-square border border-[rgb(var(--line))] bg-[rgb(var(--background)/0.48)]" />
              ))}
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {["Related: Leather Notebook", "Related: Wireless Desk Charger", "Related: Modern Wall Clock"].map((item) => (
              <div key={item} className="border border-[rgb(var(--line))] p-4 text-sm leading-5 text-[rgb(var(--muted))]">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="p-5">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Product Detail
          </p>
          <h3 className="mt-4 text-4xl font-black uppercase leading-none tracking-[-0.05em]">
            Premium Desk Lamp
          </h3>
          <p className="mt-5 text-base leading-7 text-[rgb(var(--muted))]">
            A solid aluminum desk lamp with precise dimming, warm light control, and a compact profile for modern workspaces.
          </p>
          <div className="mt-6 border-y border-[rgb(var(--line))] py-5">
            <p className="text-5xl font-black tracking-[-0.06em]">$189</p>
            <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
              In stock - ships in 2 business days
            </p>
          </div>
          <div className="mt-6 grid gap-4">
            <ControlRow label="Finish" value="Matte Black / Brushed Steel" />
            <ControlRow label="Light Temperature" value="Warm / Neutral / Focus" />
            <ControlRow label="Quantity" value="02" />
            <ControlRow label="Reviews" value="4.8 from 128 verified buyers" />
          </div>
          <div className="mt-7 bg-[rgb(var(--foreground))] px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))]">
            Add to Cart
          </div>
        </div>
      </div>
    </CommerceShell>
  );
}

function ControlRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-3 border border-[rgb(var(--line))] p-4 sm:grid-cols-[150px_1fr]">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
        {label}
      </p>
      <p className="text-sm leading-5">{value}</p>
    </div>
  );
}

function CheckoutPreview() {
  return (
    <CommerceShell title="Cart and Checkout">
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_330px]">
        <section className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Cart Summary
          </p>
          <div className="mt-5 border border-[rgb(var(--line))]">
            {products.slice(0, 3).map((product) => (
              <div key={product.name} className="grid gap-4 border-b border-[rgb(var(--line))] p-4 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <h4 className="text-lg font-semibold tracking-[-0.035em]">{product.name}</h4>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                    Qty 1 / {product.category}
                  </p>
                </div>
                <p className="text-2xl font-black tracking-[-0.05em]">{product.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {["Standard Shipping - 3 to 5 days", "Express Shipping - 1 to 2 days", "Store Pickup - Scheduled"].map((item, index) => (
              <div key={item} className={`border p-4 text-sm leading-5 ${index === 0 ? "border-[rgb(var(--foreground))]" : "border-[rgb(var(--line))]"}`}>
                {item}
              </div>
            ))}
          </div>
        </section>
        <aside className="p-5">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Order Summary
          </p>
          <div className="mt-5 grid gap-3">
            <ControlRow label="Discount Code" value="WELCOME10 applied" />
            <ControlRow label="Payment" value="Card ending 4482 / PayPal / Bank transfer" />
            <ControlRow label="Subtotal" value="$685" />
            <ControlRow label="Shipping" value="$18" />
            <ControlRow label="Total" value="$634 after discount" />
          </div>
          <div className="mt-5 bg-[rgb(var(--foreground))] px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))]">
            Confirm Order
          </div>
        </aside>
      </div>
    </CommerceShell>
  );
}

function CustomerPortalPreview() {
  const accountItems = [
    ["Orders", "6 active and completed orders"],
    ["Wishlist", "12 saved products"],
    ["Saved Addresses", "Home and office delivery"],
    ["Profile Settings", "Name, email, preferences"],
    ["Order Tracking", "Desk Lamp arriving Friday"],
    ["Purchase History", "$2,840 lifetime spend"]
  ];

  return (
    <CommerceShell title="Customer Account Dashboard">
      <div className="grid min-w-0 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Customer
          </p>
          <h3 className="mt-4 text-3xl font-black uppercase leading-none tracking-[-0.045em]">
            Mara Santos
          </h3>
          <p className="mt-4 text-sm leading-6 text-[rgb(var(--muted))]">
            Member since March 2025. Preferred delivery: office address.
          </p>
        </aside>
        <div className="grid border-t border-[rgb(var(--line))] sm:grid-cols-2 lg:border-t-0">
          {accountItems.map(([label, value], index) => (
            <div key={label} className={`min-h-40 border-b border-[rgb(var(--line))] p-5 ${index % 2 === 1 ? "sm:border-l" : ""}`}>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                {label}
              </p>
              <h4 className="mt-8 text-2xl font-semibold leading-7 tracking-[-0.035em]">
                {value}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </CommerceShell>
  );
}

function AdminDashboardPreview() {
  return (
    <CommerceShell title="Admin Dashboard">
      <div className="grid min-w-0 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
            Admin Controls
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:grid-cols-4 lg:grid-cols-1">
            {["Products", "Orders", "Inventory", "Customers", "Analytics", "Reports"].map((item, index) => (
              <span key={item} className={`border border-[rgb(var(--line))] px-3 py-3 ${index === 4 ? "bg-[rgb(var(--foreground))] text-[rgb(var(--inverse))]" : ""}`}>
                {item}
              </span>
            ))}
          </div>
        </aside>
        <div className="min-w-0">
          <div className="grid border-b border-[rgb(var(--line))] sm:grid-cols-3">
            {metrics.map((metric, index) => (
              <div key={metric.label} className={`p-5 ${index > 0 ? "border-t border-[rgb(var(--line))] sm:border-l sm:border-t-0" : ""}`}>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">{metric.label}</p>
                <p className="mt-4 text-4xl font-black tracking-[-0.06em]">{metric.value}</p>
              </div>
            ))}
          </div>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
            <section className="border-b border-[rgb(var(--line))] p-5 lg:border-b-0 lg:border-r">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                Sales Performance
              </p>
              <div className="mt-6 flex h-56 items-end gap-3 border border-[rgb(var(--line))] p-5" aria-hidden="true">
                {[42, 58, 44, 72, 86, 76, 94, 88].map((bar, index) => (
                  <span
                    key={`${bar}-${index}`}
                    className="w-full bg-[rgb(var(--foreground))]"
                    style={{ height: `${bar}%`, opacity: 0.25 + index * 0.07 }}
                  />
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {["Products: 248 active", "Inventory: 18 low stock", "Customers: 4,920 records"].map((item) => (
                  <div key={item} className="border border-[rgb(var(--line))] p-4 text-sm leading-5">{item}</div>
                ))}
              </div>
            </section>
            <aside className="p-5">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
                Recent Orders
              </p>
              <div className="mt-5 border border-[rgb(var(--line))]">
                {recentOrders.map(([id, item, amount, status]) => (
                  <div key={id} className="border-b border-[rgb(var(--line))] p-4 last:border-b-0">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold">{item}</p>
                      <p className="text-xs font-black">{amount}</p>
                    </div>
                    <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                      {id} / {status}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </CommerceShell>
  );
}
