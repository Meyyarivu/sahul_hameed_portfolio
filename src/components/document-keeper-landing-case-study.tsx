import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Download,
  FileText,
  Globe,
  ImageOff,
  Layers,
  LayoutTemplate,
  Lightbulb,
  Monitor,
  MousePointerClick,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Target,
  UserRound,
  Wrench,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Source images: every screenshot below is exported from the Landing page   */
/*  PDF (1440 × 3937 desktop design). No UI has been redrawn or invented.     */
/* -------------------------------------------------------------------------- */

const IMAGE_ROOT = "/images/landing-page";

const DESKTOP_FULL = { src: `${IMAGE_ROOT}/desktop-full.webp`, width: 2160, height: 5906 };
const DESKTOP_FOLD = { src: `${IMAGE_ROOT}/desktop-hero-fold.webp`, width: 2880, height: 1800 };

/** Responsive layouts exported from the tablet (768 px) and mobile (390 px) design PDFs. */
const TABLET_FULL: { src: string; width: number; height: number } | null = { src: `${IMAGE_ROOT}/tablet-full.webp`, width: 1536, height: 7963 };
const MOBILE_FULL: { src: string; width: number; height: number } | null = { src: `${IMAGE_ROOT}/mobile-full.webp`, width: 780, height: 11488 };

const sections = [
  { id: "overview", number: "01", label: "Overview" },
  { id: "purpose", number: "02", label: "Project Purpose" },
  { id: "challenge", number: "03", label: "Design Challenge" },
  { id: "goals", number: "04", label: "Design Goals" },
  { id: "structure", number: "05", label: "Page Structure" },
  { id: "final-ui", number: "06", label: "Final UI Design" },
  { id: "learnings", number: "07", label: "Key Learnings" },
];

const projectMeta = [
  { label: "Role", value: "UI/UX Designer", icon: UserRound },
  { label: "Platform", value: "Website (Responsive)", icon: Globe },
];

const tools = [
  { name: "Figma", logo: "/images/tools/figma.svg" },
  { name: "Claude", logo: "/images/tools/claude.svg" },
];

const designGoals = [
  { text: "Introduce Document Keeper and its purpose.", icon: Compass },
  { text: "Highlight the application's key features.", icon: Sparkles },
  { text: "Communicate how users can store and manage documents.", icon: FileText },
  { text: "Present security and privacy-related features clearly.", icon: ShieldCheck },
  { text: "Create a simple and intuitive browsing experience.", icon: MousePointerClick },
  { text: "Encourage visitors to download the application.", icon: Download },
];

type StructureSection = {
  id: string;
  title: string;
  description: string;
  image: { src: string; width: number; height: number };
  /** Point on the screenshot the dotted connector lands on, in % of the image. */
  target: { x: number; y: number };
};

const W = 2160;
const structureSections: StructureSection[] = [
  { id: "navigation", title: "Navigation", description: "Provides quick access to the main sections of the website.", image: { src: `${IMAGE_ROOT}/section-navigation.webp`, width: W, height: 120 }, target: { x: 46, y: 50 } },
  { id: "hero", title: "Hero Section", description: "Introduces Document Keeper and encourages app downloads.", image: { src: `${IMAGE_ROOT}/section-hero.webp`, width: W, height: 1047 }, target: { x: 18, y: 34 } },
  { id: "trust-highlights", title: "Trust Highlights", description: "Highlights PIN protection, privacy, and centralized storage.", image: { src: `${IMAGE_ROOT}/section-trust-highlights.webp`, width: W, height: 123 }, target: { x: 51, y: 50 } },
  { id: "why", title: "Why Document Keeper", description: "Explains the need for simple and organized document management.", image: { src: `${IMAGE_ROOT}/section-why.webp`, width: W, height: 360 }, target: { x: 18, y: 58 } },
  { id: "features", title: "Features", description: "Showcases the six key features of the application.", image: { src: `${IMAGE_ROOT}/section-features.webp`, width: W, height: 1035 }, target: { x: 50, y: 62 } },
  { id: "how-it-works", title: "How It Works", description: "Explains how users can get started in three simple steps.", image: { src: `${IMAGE_ROOT}/section-how-it-works.webp`, width: W, height: 579 }, target: { x: 41, y: 64 } },
  { id: "security", title: "Security", description: "Highlights the app's PIN protection and privacy features.", image: { src: `${IMAGE_ROOT}/section-security.webp`, width: W, height: 728 }, target: { x: 62, y: 50 } },
  { id: "who-its-for", title: "Who It's For", description: "Identifies the target audience for Document Keeper.", image: { src: `${IMAGE_ROOT}/section-who-its-for.webp`, width: W, height: 352 }, target: { x: 60, y: 46 } },
  { id: "faq", title: "FAQ", description: "Answers common questions about the application's features and security.", image: { src: `${IMAGE_ROOT}/section-faq.webp`, width: W, height: 818 }, target: { x: 40, y: 50 } },
  { id: "final-cta", title: "Final CTA", description: "Encourages visitors to download the application.", image: { src: `${IMAGE_ROOT}/section-final-cta.webp`, width: W, height: 611 }, target: { x: 50, y: 36 } },
  { id: "footer", title: "Footer", description: "Provides essential links and contact information.", image: { src: `${IMAGE_ROOT}/section-footer.webp`, width: W, height: 136 }, target: { x: 76, y: 50 } },
];

/* -------------------------------- Helpers -------------------------------- */

function SectionTitle({ index, title, eyebrow }: { index: string; title: string; eyebrow: string }) {
  return (
    <BlurFade inView className="mb-7 max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">{index} <span className="text-muted-foreground/60">/</span> {eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
    </BlurFade>
  );
}

function PanelHeading({ lead, accent }: { lead: string; accent: string }) {
  return (
    <div className="mb-6 text-center">
      <h3 className="text-2xl font-bold tracking-tight text-[#070707] sm:text-3xl">{lead} <span className="text-[#70B900]">{accent}</span></h3>
      <div className="mx-auto mt-2.5 h-[2px] w-12 rounded-full bg-[#70B900]" aria-hidden="true" />
    </div>
  );
}

/* --------------------------------- Devices -------------------------------- */

/** Realistic laptop: dark lid with camera, 16:10 display, aluminium base with a thumb notch. */
function LaptopMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full ${className}`}>
      <div className="relative mx-auto w-[84%] rounded-t-[clamp(10px,1.6vw,20px)] rounded-b-[4px] bg-gradient-to-b from-zinc-800 to-zinc-900 p-[1.6%] pb-[2.2%] shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] ring-1 ring-zinc-700/80">
        <span className="absolute left-1/2 top-[0.55%] size-[0.6%] min-h-[3px] min-w-[3px] -translate-x-1/2 rounded-full bg-zinc-600 ring-1 ring-zinc-500/40" aria-hidden="true" />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-white">{children}</div>
      </div>
      <div className="relative mx-auto h-[clamp(9px,1.6vw,18px)] w-full rounded-b-[clamp(8px,1.4vw,18px)] rounded-t-[2px] bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 shadow-[0_14px_24px_-14px_rgba(15,23,42,0.55)] dark:from-zinc-400 dark:via-zinc-500 dark:to-zinc-600" aria-hidden="true">
        <span className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-gradient-to-b from-zinc-400/80 to-zinc-300/60 dark:from-zinc-600 dark:to-zinc-500" />
      </div>
      <div className="mx-auto mt-1 h-3 w-[70%] rounded-[100%] bg-slate-900/10 blur-md" aria-hidden="true" />
    </div>
  );
}

function TabletMockup({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full rounded-[clamp(18px,2.6vw,28px)] bg-gradient-to-b from-zinc-800 to-zinc-900 p-[4.5%] shadow-[0_28px_70px_-30px_rgba(15,23,42,0.45)] ring-1 ring-zinc-700/80">
      <div className="relative">
        <span className="absolute -top-[3.2%] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-zinc-600" aria-hidden="true" />
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[clamp(6px,1vw,12px)] bg-white">{children}</div>
      </div>
    </div>
  );
}

function PhoneMockup({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full rounded-[clamp(24px,3.4vw,36px)] border border-zinc-400 bg-zinc-900 p-[5%] shadow-[0_28px_70px_-30px_rgba(15,23,42,0.45)]">
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[clamp(18px,2.8vw,30px)] border border-zinc-200 bg-white">
        {children}
        <div className="pointer-events-none absolute left-1/2 top-[1.6%] z-20 h-[3%] w-[32%] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
      </div>
    </div>
  );
}

/**
 * Shows a full-page screenshot inside a device screen without distortion:
 * the image fills the screen width and keeps its aspect ratio. Hovering or
 * focusing pans slowly from the top of the page to the bottom.
 */
function ScrollingScreen({ src, label }: { src: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      tabIndex={0}
      className="group/screen absolute inset-0 cursor-ns-resize bg-[length:100%_auto] bg-top bg-no-repeat transition-[background-position] duration-[9000ms] ease-in-out hover:bg-bottom focus-visible:bg-bottom focus-visible:outline-none motion-reduce:transition-none"
      style={{ backgroundImage: `url(${src})` }}
    />
  );
}

function PendingScreen({ device }: { device: "Tablet" | "Mobile" }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-50 px-4 text-center" style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.08) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
      <span className="grid size-10 place-items-center rounded-2xl border border-blue-200 bg-white text-blue-700"><ImageOff size={18} aria-hidden="true" /></span>
      <p className="text-[11px] font-semibold text-slate-800">{device} layout</p>
      <p className="max-w-[16ch] text-[10px] leading-4 text-slate-500">Screenshot to be added from the Figma file.</p>
    </div>
  );
}

/* --------------------------- Structure annotations ------------------------- */

const CONNECTOR_GAP = "2rem";

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_18px_40px_-26px_rgba(15,23,42,0.35)]">
      <div className="flex h-6 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-slate-300" />
        <span className="size-2 rounded-full bg-slate-300" />
        <span className="size-2 rounded-full bg-slate-300" />
      </div>
      {children}
    </div>
  );
}

function StructureRow({ item, index }: { item: StructureSection; index: number }) {
  const labelRight = index % 2 === 0;
  const number = String(index + 1).padStart(2, "0");
  const shot = <Image src={item.image.src} alt={`${item.title} section of the Document Keeper landing page`} width={item.image.width} height={item.image.height} sizes="(max-width: 768px) 92vw, 520px" unoptimized className="block h-auto w-full" />;

  return (
    <BlurFade inView yOffset={8}>
      <article className="py-7 first:pt-2 last:pb-2" aria-labelledby={`lp-${item.id}`}>
        {/* Tablet & desktop: screenshot with a dotted connector to its label */}
        <div className={`relative hidden min-h-[150px] items-center md:flex ${labelRight ? "justify-start" : "justify-end"}`}>
          <div className="relative w-[60%]">
            <BrowserFrame>{shot}</BrowserFrame>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 top-6" aria-hidden="true">
              <span
                className="absolute border-t-[1.5px] border-dashed border-[#8BC34A]"
                style={labelRight
                  ? { top: `${item.target.y}%`, left: `${item.target.x}%`, right: `-${CONNECTOR_GAP}` }
                  : { top: `${item.target.y}%`, left: `-${CONNECTOR_GAP}`, right: `${100 - item.target.x}%` }}
              />
              <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#70B900] shadow-sm" style={{ left: `${item.target.x}%`, top: `${item.target.y}%` }}>
                <span className="absolute inset-0 animate-ping rounded-full bg-[#70B900]/50 motion-reduce:hidden" />
              </span>
              <span className="absolute size-1.5 -translate-y-1/2 rounded-full bg-[#70B900]" style={labelRight ? { top: `${item.target.y}%`, right: `calc(-${CONNECTOR_GAP} - 3px)` } : { top: `${item.target.y}%`, left: `calc(-${CONNECTOR_GAP} - 3px)` }} />
              <div
                className={`absolute -translate-y-1/2 ${labelRight ? "text-left" : "text-right"}`}
                style={labelRight
                  ? { top: `${item.target.y}%`, left: `calc(100% + ${CONNECTOR_GAP} + 12px)`, width: `calc(66% - ${CONNECTOR_GAP} - 12px)` }
                  : { top: `${item.target.y}%`, right: `calc(100% + ${CONNECTOR_GAP} + 12px)`, width: `calc(66% - ${CONNECTOR_GAP} - 12px)` }}
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#70B900]">{number}</p>
                <h4 id={`lp-${item.id}`} className="mt-0.5 text-[13px] font-bold leading-5 text-[#070707]">{item.title}</h4>
                <p className="mt-1 text-[11.5px] leading-[17px] text-[#333333]">{item.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: screenshot first, explanation beneath */}
        <div className="md:hidden">
          <div className="relative">
            <BrowserFrame>{shot}</BrowserFrame>
            <span className="pointer-events-none absolute grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[#70B900] font-mono text-[8px] font-bold text-white shadow-sm" style={{ left: `${item.target.x}%`, top: `calc(1.5rem + (100% - 1.5rem) * ${item.target.y / 100})` }} aria-hidden="true">{index + 1}</span>
          </div>
          <div className="mt-3 flex items-start gap-2.5 px-1">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#70B900]" aria-hidden="true" />
            <div>
              <h4 className="text-[13px] font-bold leading-5 text-[#070707]"><span className="mr-1.5 font-mono text-[10px] text-[#70B900]">{number}</span>{item.title}</h4>
              <p className="mt-0.5 text-[12px] leading-5 text-[#333333]">{item.description}</p>
            </div>
          </div>
        </div>
      </article>
    </BlurFade>
  );
}

function LandingPageStructure() {
  return (
    <div className="dk-inter rounded-3xl border border-blue-200/90 bg-[#FFFFFF] px-4 py-8 text-[#333333] shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60 sm:px-8 sm:py-10">
      <PanelHeading lead="Landing Page" accent="Structure" />
      <p className="mx-auto mb-4 max-w-xl text-center text-[13px] leading-6 text-[#555555]">Each section of the landing page, shown in the order a visitor scrolls through it.</p>
      <div className="divide-y divide-[#EFEFEF]">
        {structureSections.map((item, index) => <StructureRow key={item.id} item={item} index={index} />)}
      </div>
    </div>
  );
}

/* ------------------------------ Final UI Design ---------------------------- */

function DeviceCaption({ icon: Icon, title, detail }: { icon: typeof Monitor; title: string; detail: string }) {
  return (
    <div className="mt-5 flex items-center justify-center gap-2.5 text-center">
      <span className="hidden size-8 shrink-0 place-items-center rounded-xl bg-[#F2FAE6] text-[#4B7E00] sm:grid"><Icon size={15} aria-hidden="true" /></span>
      <div className="text-center sm:text-left">
        <p className="text-[13px] font-bold leading-4 text-[#070707]">{title}</p>
        <p className="text-[11px] leading-4 text-[#666666]">{detail}</p>
      </div>
    </div>
  );
}

function FinalUIDesign() {
  return (
    <div className="dk-inter overflow-hidden rounded-3xl border border-blue-200/90 bg-[#FFFFFF] px-4 py-8 text-[#333333] shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60 sm:px-8 sm:py-10">
      <PanelHeading lead="Final UI" accent="Design" />
      <p className="mx-auto mb-10 max-w-xl text-center text-[13px] leading-6 text-[#555555]">The same landing page across desktop, tablet and mobile. Hover over or focus a screen to scroll through the full page.</p>

      <BlurFade inView yOffset={10}>
        <figure>
          <LaptopMockup className="max-w-[640px]">
            <ScrollingScreen src={DESKTOP_FULL.src} label="Complete desktop layout of the Document Keeper landing page" />
          </LaptopMockup>
          <figcaption><DeviceCaption icon={Monitor} title="Desktop View" detail="1440 px · full page layout" /></figcaption>
        </figure>
      </BlurFade>

      <div className="mx-auto mt-14 grid max-w-[560px] grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-end gap-6 sm:gap-12">
        <BlurFade inView delay={0.08} yOffset={10}>
          <figure>
            <TabletMockup>
              {TABLET_FULL ? <ScrollingScreen src={TABLET_FULL.src} label="Tablet layout of the Document Keeper landing page" /> : <PendingScreen device="Tablet" />}
            </TabletMockup>
            <figcaption><DeviceCaption icon={Tablet} title="Tablet View" detail="768 px · responsive layout" /></figcaption>
          </figure>
        </BlurFade>
        <BlurFade inView delay={0.16} yOffset={10}>
          <figure>
            <PhoneMockup>
              {MOBILE_FULL ? <ScrollingScreen src={MOBILE_FULL.src} label="Mobile layout of the Document Keeper landing page" /> : <PendingScreen device="Mobile" />}
            </PhoneMockup>
            <figcaption><DeviceCaption icon={Smartphone} title="Mobile View" detail="390 px · mobile layout" /></figcaption>
          </figure>
        </BlurFade>
      </div>

      <div className="mt-10 flex justify-center">
        <a href={DESKTOP_FULL.src} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-5 text-sm font-medium text-[#070707] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#70B900]/50 hover:bg-[#F2FAE6]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]">
          View full desktop page <ArrowUpRight size={14} className="text-[#70B900] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export function DocumentKeeperLandingCaseStudy() {
  return (
    <main className="document-keeper-page min-w-0 text-foreground">
      <div className="min-w-0">
        <nav className="flex items-center justify-between" aria-label="Project navigation">
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft size={14} /> Back to projects</Link>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Case study <span className="text-blue-600 dark:text-blue-400">/</span> 02</span>
        </nav>

        <header className="relative mt-8 border-b border-border/70 pb-12 pt-10 sm:mt-10 sm:pb-16 sm:pt-14">
          <div className="absolute right-0 top-8 hidden grid-cols-5 gap-1.5 opacity-50 sm:grid" aria-hidden="true">{Array.from({ length: 25 }, (_, i) => <span key={i} className="size-1 rounded-full bg-blue-400/70" />)}</div>
          <BlurFade>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Marketing landing page</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-6xl">Document Keeper<span className="text-blue-600">.</span></h1>
            <p className="mt-2 text-lg font-medium tracking-tight text-foreground/70 sm:text-2xl">Marketing Landing Page</p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">A product-focused landing page designed to introduce Document Keeper and showcase its key features.</p>
          </BlurFade>

          <BlurFade delay={0.08}>
            <div className="glass-panel relative mt-10 overflow-hidden rounded-[2rem] px-4 pb-8 pt-10 sm:px-10 sm:pb-12 sm:pt-14">
              <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.16) 1px, transparent 1px)", backgroundSize: "32px 32px" }} aria-hidden="true" />
              <div className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/10 blur-3xl" aria-hidden="true" />
              <div className="relative transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transform-none">
                <LaptopMockup className="max-w-[820px]">
                  <Image src={DESKTOP_FOLD.src} alt="Document Keeper landing page hero: navigation, headline “Your Documents, One Safe Place.”, app store buttons and app screens" fill priority unoptimized sizes="(max-width: 1024px) 90vw, 700px" className="object-cover object-top" />
                </LaptopMockup>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.14}>
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {projectMeta.map(({ label, value, icon: Icon }) => <div key={label} className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-blue-500/15 bg-blue-500/5 text-blue-700 dark:text-blue-300"><Icon size={16} aria-hidden="true" /></span>
                <div><dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</dt><dd className="mt-0.5 text-sm font-medium text-foreground/90">{value}</dd></div>
              </div>)}
              <div className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-blue-500/15 bg-blue-500/5 text-blue-700 dark:text-blue-300"><Wrench size={16} aria-hidden="true" /></span>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Tools</dt>
                  <dd className="mt-1 flex flex-wrap gap-2">{tools.map((tool) => <span key={tool.name} className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/90"><Image src={tool.logo} alt="" aria-hidden="true" width={16} height={16} className="size-4 object-contain" />{tool.name}</span>)}</dd>
                </div>
              </div>
            </dl>
          </BlurFade>

          <a href="#overview" className="mt-8 inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Explore the case study <ArrowDown size={14} /></a>
        </header>

        <div className="grid min-w-0 gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12 lg:py-20">
          <aside className="min-w-0 lg:sticky lg:top-8 lg:h-fit">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">On this page</p>
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" aria-label="Case study sections">
              {sections.map((item) => <a key={item.id} href={`#${item.id}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-blue-700 dark:hover:text-blue-300 lg:flex lg:gap-2"><span className="font-mono text-blue-500/70">{item.number}</span><span>{item.label}</span></a>)}
            </nav>
          </aside>

          <div className="min-w-0 space-y-20 sm:space-y-28">
            <section id="overview" className="scroll-mt-8">
              <SectionTitle index="01" eyebrow="Project context" title="Project Overview" />
              <BlurFade inView>
                <div className="glass-panel rounded-3xl p-6 sm:p-8">
                  <div className="max-w-3xl space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                    <p>Document Keeper is a mobile application designed to help users securely store, organize, and access their important documents in one place.</p>
                    <p>As an extension of my mobile application project, I designed a marketing landing page to introduce the product, highlight its key features, and communicate its benefits to potential users.</p>
                  </div>
                  <Link href="/projects/document-keeper" className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 dark:text-blue-300">View the mobile app case study <ArrowUpRight size={13} aria-hidden="true" /></Link>
                </div>
              </BlurFade>
            </section>

            <section id="purpose" className="scroll-mt-8">
              <SectionTitle index="02" eyebrow="Why this page" title="Project Purpose" />
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { icon: LayoutTemplate, text: "The purpose of this project was to create a dedicated marketing page for the Document Keeper mobile application." },
                  { icon: Target, text: "The landing page aims to introduce the application, explain its core functionalities, showcase its security features, and encourage visitors to download the application." },
                  { icon: Layers, text: "This project also allowed me to explore website UI design and extend my design skills beyond mobile application interfaces." },
                ].map(({ icon: Icon, text }, index) => <BlurFade key={text} inView delay={index * 0.07} yOffset={8} className="h-full">
                  <article className="group h-full rounded-3xl border border-blue-500/15 bg-blue-500/[0.045] p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-500/[0.075] hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                    <span className="grid size-11 place-items-center rounded-2xl border border-blue-500/15 bg-background/80 text-blue-700 transition-transform duration-300 group-hover:scale-105 dark:text-blue-300 motion-reduce:transform-none"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <p className="mt-5 border-t border-blue-500/10 pt-4 text-sm leading-6 text-foreground/80">{text}</p>
                  </article>
                </BlurFade>)}
              </div>
            </section>

            <section id="challenge" className="scroll-mt-8">
              <SectionTitle index="03" eyebrow="Problem framing" title="Design Challenge" />
              <BlurFade inView>
                <div className="glass-panel relative overflow-hidden rounded-3xl bg-muted/50 px-6 py-7 sm:px-9 sm:py-9">
                  <div className="absolute inset-y-0 left-0 w-1 bg-blue-500" aria-hidden="true" />
                  <p className="max-w-3xl text-base leading-8 text-foreground/85 sm:text-lg sm:leading-9">The main design challenge was to communicate the purpose and capabilities of Document Keeper in a clear and engaging way.</p>
                </div>
              </BlurFade>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <BlurFade inView delay={0.05} className="h-full">
                  <div className="glass-panel h-full rounded-3xl p-5 sm:p-6">
                    <p className="font-mono text-xs text-blue-600 dark:text-blue-400">The page needed to</p>
                    <p className="mt-3 text-sm leading-7 text-foreground/85">Explain how the application works, highlight its key features, address users&apos; concerns about document security, and guide visitors towards downloading the application.</p>
                  </div>
                </BlurFade>
                <BlurFade inView delay={0.1} className="h-full">
                  <div className="glass-panel h-full rounded-3xl p-5 sm:p-6">
                    <p className="font-mono text-xs text-blue-600 dark:text-blue-400">The goal</p>
                    <p className="mt-3 text-sm leading-7 text-foreground/85">Organize this information into a simple and easy-to-navigate experience.</p>
                  </div>
                </BlurFade>
              </div>
            </section>

            <section id="goals" className="scroll-mt-8">
              <SectionTitle index="04" eyebrow="What success looks like" title="Design Goals" />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {designGoals.map(({ text, icon: Icon }, index) => <BlurFade key={text} inView delay={index * 0.05} yOffset={7} className="h-full">
                  <article className="group flex h-full min-h-32 flex-col rounded-3xl border border-blue-200 bg-blue-50/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-2xl bg-white text-blue-800 transition-transform duration-300 group-hover:scale-105 dark:bg-blue-950 dark:text-blue-200 motion-reduce:transform-none"><Icon size={18} aria-hidden="true" /></span>
                      <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-blue-700/70 dark:text-blue-300/70">0{index + 1}</span>
                    </div>
                    <p className="mt-4 text-sm font-medium leading-6 text-blue-950 dark:text-blue-100">{text}</p>
                  </article>
                </BlurFade>)}
              </div>
            </section>

            <section id="structure" className="scroll-mt-8">
              <SectionTitle index="05" eyebrow="Annotated sections" title="Landing Page Structure" />
              <LandingPageStructure />
            </section>

            <section id="final-ui" className="scroll-mt-8">
              <SectionTitle index="06" eyebrow="Responsive showcase" title="Final UI Design" />
              <FinalUIDesign />
            </section>

            <section id="learnings" className="scroll-mt-8">
              <SectionTitle index="07" eyebrow="Reflection" title="Key Learnings" />
              <BlurFade inView>
                <div className="rounded-3xl border border-blue-200 bg-blue-50/80 p-5 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-blue-800 shadow-sm dark:bg-blue-950 dark:text-blue-200"><Lightbulb size={18} aria-hidden="true" /></span>
                    <div className="max-w-3xl space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                      <p>Through this project, I gained practical experience in designing a product marketing landing page.</p>
                      <p>I learned how to organize product information into meaningful sections, establish visual hierarchy, present application features effectively, and create a consistent visual experience for a web interface.</p>
                      <p>This project also helped me expand my UI design experience from mobile application interfaces to website layouts.</p>
                    </div>
                  </div>
                </div>
              </BlurFade>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/#projects" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#70B900]/35 bg-[#F2FAE6] px-5 text-sm font-medium text-[#4B7E00] transition-colors hover:bg-[#E7F5D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]"><ArrowLeft size={14} aria-hidden="true" /> Back to projects</Link>
                <Link href="/projects/document-keeper" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Case study 01 · Mobile App <ArrowUpRight size={14} aria-hidden="true" /></Link>
                <a href="#overview" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Back to top</a>
              </div>
            </section>
          </div>
        </div>

        <footer className="border-t border-border/70 py-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Document Keeper <span className="px-2 text-blue-600 dark:text-blue-400">/</span> Marketing landing page</footer>
      </div>
    </main>
  );
}
