"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { track } from "@vercel/analytics"
import { FooterSection } from "@/components/ui/footer-section"

// ─── Project data ─────────────────────────────────────────────────────────────
const projects = [
  {
    id: 11,
    name: "Lumora",
    category: "Online Store",
    description: "Digital product storefront for courses, presets, templates, and wallpapers, with live catalogue data and external checkout.",
    goal: "Sell downloadable creative assets through a focused product-to-checkout journey.",
    stack: "Digital downloads storefront",
    evidence: "Live product discovery, filtering, product pages, and purchase-ready calls to action.",
    package: "E-Commerce & Custom",
    image: "/our-works/lumora.png",
    imageFit: "contain",
    url: "https://vnbuildr-digital-store.pages.dev",
  },
  {
    id: 10,
    name: "Chart & Chain",
    category: "Online Store",
    description: "WordPress digital product store for trading education resources, built with WooCommerce checkout and Stripe payments.",
    goal: "Sell digital products through a clear product-to-checkout path.",
    stack: "Trading education storefront",
    evidence: "Payment-ready funnel from landing page to secure checkout.",
    package: "E-Commerce & Custom",
    image: "/our-works/chart-and-chain-browser.png",
    imageFit: "contain",
    url: "https://chart-and-chain.pages.dev",
  },
  {
    id: 9,
    name: "CarGo Garage",
    category: "Corporate B2C",
    description: "Multi-brand automotive workshop site built to drive service bookings, showcasing expertise across continental, Japanese, and electric vehicles.",
    goal: "Turn mobile visitors into WhatsApp service bookings.",
    stack: "Automotive landing page",
    evidence: "Service-focused CTAs, vehicle categories, and trust signals.",
    package: "Landing Page",
    image: "/our-works/cargo-browser.png",
    url: "https://vnbuildr-car-go-garage.pages.dev",
  },
  {
    id: 1,
    name: "AN Account",
    category: "Corporate B2C",
    description: "Professional landing page for a freelance accounting firm, built around credibility signals and client lead generation.",
    goal: "Convert visitors into accounting and tax enquiries.",
    stack: "Professional services landing page",
    evidence: "Credibility-first layout with direct lead capture paths.",
    package: "Landing Page",
    image: "/our-works/an-account-browser.png",
    url: "https://vnbuildr-an-accounts.pages.dev",
  },
  {
    id: 2,
    name: "Everbest Link",
    category: "Corporate B2B",
    description: "Product and services showcase for a precision wirecut CNC machining firm, built to generate B2B enquiries.",
    goal: "Generate qualified precision machining enquiries.",
    stack: "B2B product showcase",
    evidence: "Trade-buyer messaging with clear service discovery.",
    package: "Business Website",
    image: "/our-works/everbest-link-browser.png",
    url: "https://vnbuildr-everbest.pages.dev",
  },
  {
    id: 3,
    name: "TopSpace Limited",
    category: "Corporate B2B",
    description: "Commercial shelving solutions showcase for a boltless racking and gondola supplier, designed to drive trade enquiries.",
    goal: "Help retail and warehouse buyers request shelving quotes.",
    stack: "B2B catalogue landing page",
    evidence: "Product categories and enquiry CTAs structured for buyers.",
    package: "Business Website",
    image: "/our-works/topspace-browser.png",
    url: "https://vnbuildr-top-space.pages.dev",
  },
  {
    id: 4,
    name: "Meridian Securities",
    category: "Corporate B2B",
    description: "Trust-first landing page for a securities advisory firm, built around regulatory credibility and direct client acquisition CTAs.",
    goal: "Build trust quickly for high-value advisory enquiries.",
    stack: "Finance landing page",
    evidence: "Authority-led messaging and direct acquisition CTAs.",
    package: "Landing Page",
    image: "/our-works/meridian-browser.png",
    url: "https://vnbuildr-meridian.pages.dev",
  },
  {
    id: 5,
    name: "NovaDax Limited",
    category: "Corporate B2C",
    description: "Crypto exchange landing page designed for aggressive user acquisition with trust-building elements.",
    goal: "Move crypto-curious visitors toward account signup.",
    stack: "Acquisition landing page",
    evidence: "Benefit-led sections, trust cues, and signup prompts.",
    package: "Landing Page",
    image: "/our-works/novadax-browser.png",
    url: "https://vnbuildr-exchange.pages.dev",
  },
  {
    id: 6,
    name: "Ember & Oak Cafe",
    category: "Restaurant and Cafe",
    description: "Specialty coffee café site built to drive dine-in reservations and online orders, with a warm editorial aesthetic.",
    goal: "Turn local discovery into reservations and online orders.",
    stack: "Restaurant landing page",
    evidence: "Menu, ambience, and ordering paths surfaced early.",
    package: "Landing Page",
    image: "/our-works/ember-oak-browser.png",
    url: "https://vnbuildr-cafe.pages.dev",
  },
  {
    id: 8,
    name: "Ryan Lim",
    category: "Personal Brand",
    description: "Personal brand site for a KL & Selangor property agent, showcasing past projects and converting buyers into leads.",
    goal: "Convert property searchers into buyer and seller leads.",
    stack: "Personal brand landing page",
    evidence: "Project credibility and contact CTAs built into the flow.",
    package: "Landing Page",
    image: "/our-works/ryan-lim-browser.png",
    url: "https://vnbuildr-property-agent.pages.dev",
  },
]

const ALL = "All"
const categories = [ALL, ...Array.from(new Set(projects.map(p => p.category)))]
const groupedProjects = categories
  .filter(cat => cat !== ALL)
  .map(category => ({
    category,
    projects: projects.filter(project => project.category === category),
  }))

// ─── Icons ────────────────────────────────────────────────────────────────────
function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function ProjectCard({ project, priority = false }: { project: typeof projects[0]; priority?: boolean }) {
  const cardRef = useRef<HTMLElement>(null)
  const hasUrl = Boolean(project.url)
  const imageFit = project.imageFit === "cover" ? "object-cover" : "object-contain"

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = (y - rect.height / 2) / 14
    const rotateY = (rect.width / 2 - x) / 14
    card.style.transition = "transform 0.05s ease"
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transition = "transform 0.4s ease"
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)"
  }

  const visitProject = () => {
    if (!project.url) return
    window.open(project.url, "_blank", "noopener,noreferrer")
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!hasUrl || (e.key !== "Enter" && e.key !== " ")) return
    e.preventDefault()
    visitProject()
  }

  return (
    <motion.div
      layout
      className="h-full"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
    <article
      ref={cardRef}
      role={hasUrl ? "link" : undefined}
      tabIndex={hasUrl ? 0 : undefined}
      className={`neo-card bg-white h-full flex flex-col overflow-hidden group ${hasUrl ? "cursor-pointer" : "cursor-default"}`}
      onClick={visitProject}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f6f6f3]">
        <div className="absolute inset-0 z-10" onContextMenu={e => e.preventDefault()} />
        <Image
          src={project.image}
          alt={`${project.name} website screenshot`}
          fill
          className={`${imageFit} select-none transition-transform duration-500 group-hover:scale-[1.03]`}
          draggable={false}
          onContextMenu={e => e.preventDefault()}
          priority={priority}
          sizes="(max-width: 640px) 95vw, (max-width: 1024px) 47vw, 350px"
        />
        {/* Visit site overlay */}
        <div className="absolute inset-0 z-20 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {hasUrl ? (
            <span className="flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[var(--color-ink)] text-[11px] font-semibold tracking-wide uppercase px-3.5 py-1.5 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
              Visit Site
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M2 9L9 2M9 2H4M9 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[var(--color-ink)] text-[11px] font-semibold tracking-wide uppercase px-3.5 py-1.5 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
              Case Study
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 md:p-5 border-t border-[var(--color-border)] flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-[15px] font-normal tracking-tight leading-snug">{project.name}</h3>
          <span className="text-[8px] font-bold tracking-[0.05em] uppercase px-1.5 py-0.5 rounded-lg border border-[var(--color-ink)] text-[var(--color-ink)] leading-tight text-center">
            {project.category}
          </span>
        </div>
        <p className="text-[12px] text-[var(--color-ink-muted)] leading-[1.6] line-clamp-2">{project.description}</p>
        <div className="mt-auto grid gap-2 border-t border-[var(--color-border)] pt-3">
          {[
            ["Need", project.goal],
            ["Build", project.stack],
            ["Result", project.evidence],
            ["Package", project.package],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[54px_1fr] gap-2 text-[11px] leading-snug">
              <span className="font-bold uppercase tracking-[0.06em] text-[var(--color-blue)]">{label}</span>
              <span className="text-[var(--color-ink-muted)]">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
    </motion.div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState(ALL)
  const filtered = activeFilter === ALL ? projects : projects.filter(p => p.category === activeFilter)
  const visibleGroups = activeFilter === ALL
    ? groupedProjects
    : groupedProjects.filter(group => group.category === activeFilter)

  return (
    <>
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-[1100px] mx-auto px-6 h-[60px] flex items-center justify-between">
          <Link
            href="/"
            onClick={e => { e.preventDefault(); window.location.href = "/" }}
            className="font-serif text-[22px] tracking-tight"
          >
            <span className="text-[var(--color-blue)] font-bold">vn</span><em>buildr</em>
          </Link>
          <Link
            href="/"
            className="hidden sm:flex text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors items-center gap-1.5"
          >
            <ChevronLeft /> Back to home
          </Link>
          <a
            href="https://wa.me/60199195314?text=Hi%2C%20I%27m%20interested%20in%20a%20landing%20page"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location: "nav_portfolio" })}
            className="whatsapp-glow text-sm font-medium bg-[#25D366] text-white px-[18px] py-[9px] rounded-full hover:opacity-85 transition-opacity"
          >
            Get started
          </a>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="py-14 md:py-20 px-6 text-center bg-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--color-ink-muted)] mb-4">
              Selected works
            </p>
            <h1 className="font-serif text-[clamp(36px,5vw,66px)] font-normal tracking-tight leading-[1.08] mb-5">
              Built to convert.
              <br />
              <span className="text-[var(--color-blue)]">Designed to impress.</span>
            </h1>
            <p className="text-[17px] text-[var(--color-ink-muted)] max-w-[460px] mx-auto leading-[1.65]">
              Every project is built around a clear business goal — leads, bookings, sales, or paid checkout.
              Clean visuals are just the start.
            </p>
          </motion.div>
        </section>

        {/* Grid */}
        <section className="py-12 md:py-16 px-4 sm:px-6 bg-[var(--color-surface)]">
          <div className="max-w-[1100px] mx-auto">

            {/* Filter buttons */}
            <motion.div
              className="flex flex-wrap gap-2 mb-8 justify-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`text-[12px] font-semibold tracking-wide px-3.5 py-1.5 rounded-[var(--radius-control)] border-2 transition-all duration-150 ${
                    activeFilter === cat
                      ? "bg-[var(--color-ink)] text-white border-[var(--color-ink)]"
                      : "bg-white text-[var(--color-ink-muted)] border-[var(--color-border)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>

            {/* Project groups */}
            <div className="space-y-10 md:space-y-12">
              {visibleGroups.map(group => (
                <motion.section
                  key={group.category}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-4 flex items-end justify-between gap-4 border-b border-[var(--color-border)] pb-3">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--color-blue)]">
                        {group.projects.length} {group.projects.length === 1 ? "project" : "projects"}
                      </p>
                      <h2 className="mt-1 font-serif text-[26px] font-normal tracking-tight text-[var(--color-ink)]">
                        {group.category}
                      </h2>
                    </div>
                  </div>

                  <motion.div layout className="grid auto-rows-fr grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout">
                      {group.projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} priority={i < 4 && activeFilter === ALL} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </motion.section>
              ))}
            </div>

            {/* Empty state */}
            <AnimatePresence>
              {filtered.length === 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-[var(--color-ink-muted)] text-[14px] py-16"
                >
                  No projects in this category yet.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 md:py-20 px-6 bg-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--color-ink-muted)] mb-4">
              Want one of these?
            </p>
            <h2 className="font-serif text-[clamp(28px,4vw,50px)] font-normal tracking-tight mb-6">
              Let&apos;s build your page next.
            </h2>
            <a
              href="https://wa.me/60199195314?text=Hi%2C%20I%27m%20interested%20in%20a%20landing%20page"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "final_cta_portfolio" })}
              className="whatsapp-glow inline-flex items-center gap-2 bg-[#25D366] text-white text-[15px] font-medium px-8 py-3.5 rounded-full hover:opacity-85 transition-opacity"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </section>
      </main>

      <FooterSection />
    </>
  )
}
