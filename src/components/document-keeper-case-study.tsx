import Link from "next/link";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { PhoneMockup, PhoneShowcase } from "@/components/phone-showcase";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  Code2,
  ExternalLink,
  Github,
  Route,
} from "lucide-react";

const sections = [
  { id: "overview", number: "01", label: "Overview" },
  { id: "problem", number: "02", label: "Problem" },
  { id: "solution", number: "03", label: "Solution" },
  { id: "features", number: "04", label: "Features" },
  { id: "workflow", number: "05", label: "Workflow" },
  { id: "stack", number: "06", label: "Technology" },
  { id: "architecture", number: "07", label: "Architecture" },
  { id: "screens", number: "08", label: "Screens" },
  { id: "implementation", number: "09", label: "Implementation" },
  { id: "challenges", number: "10", label: "Challenges" },
  { id: "future", number: "11", label: "Future" },
];

const personalTools = [
  { name: "Figma", logo: "/images/tools/figma.svg" },
  { name: "Claude", logo: "/images/tools/claude.svg" },
  { name: "ChatGPT", logo: "/images/tools/openai.svg" },
  { name: "Notion", logo: "/images/tools/notion.svg" },
];

function SectionTitle({ index, title, eyebrow }: { index: string; title: string; eyebrow: string }) {
  return (
    <BlurFade inView className="mb-7 max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">{index} <span className="text-muted-foreground/60">/</span> {eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
    </BlurFade>
  );
}

function PendingNote({ children = "Content will be completed after reviewing the Document Keeper source and assets." }: { children?: string }) {
  return <p className="text-sm leading-7 text-muted-foreground">{children}</p>;
}

export function DocumentKeeperCaseStudy() {
  return (
    <main className="document-keeper-page min-w-0 text-foreground">
      <div className="min-w-0">
        <nav className="flex items-center justify-between" aria-label="Project navigation">
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft size={14} /> Back to projects</Link>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Case study <span className="text-blue-600 dark:text-blue-400">/</span> 01</span>
        </nav>

        <header className="relative mt-8 grid min-w-0 gap-10 border-b border-border/70 py-12 sm:mt-10 sm:gap-12 sm:py-16 lg:grid-cols-[1fr_.82fr] lg:items-center lg:gap-14 lg:py-20">
          <div className="absolute right-0 top-8 hidden grid-cols-5 gap-1.5 opacity-50 sm:grid" aria-hidden="true">{Array.from({ length: 25 }, (_, i) => <span key={i} className="size-1 rounded-full bg-blue-400/70" />)}</div>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300"><span className="size-1.5 rounded-full bg-blue-500" /> Case Study Coming Soon</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-6xl">Document Keeper<span className="text-blue-600">.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">A dedicated project case study. The product description and implementation details will be filled in from the source code.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="rounded-full border border-border/70 bg-muted/50 px-3 py-1.5 text-xs text-foreground/80">Project case study</span>
              <span className="rounded-full border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground">Technologies pending</span>
            </div>
            <BlurFade inView delay={0.05}>
              <div className="mt-7" role="group" aria-label="Personal design and productivity toolkit">
                <h2 className="text-xs font-semibold text-foreground">Tools I Use</h2>
                <p className="mt-1 text-[11px] text-muted-foreground">My everyday design and productivity toolkit.</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {personalTools.map((tool) => <div key={tool.name} className="group flex min-h-12 items-center gap-2 rounded-2xl border border-border/70 bg-background/60 px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-950/5">
                    <Image src={tool.logo} alt="" aria-hidden="true" width={24} height={24} className="size-6 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105" />
                    <span className="text-[11px] font-medium text-foreground/85">{tool.name}</span>
                  </div>)}
                </div>
              </div>
            </BlurFade>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-muted-foreground"><span className="inline-flex items-center gap-2"><Github size={14} /> Repository link pending</span><span className="inline-flex items-center gap-2"><ExternalLink size={13} /> Live demo link pending</span></div>
            <a href="#overview" className="mt-8 inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Explore the case study <ArrowDown size={14} /></a>
          </div>
          <div className="glass-panel relative min-h-[430px] min-w-0 overflow-hidden rounded-[2rem] px-5 py-10 sm:min-h-[520px]">
            <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.16) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            <div className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/80">Hero visual / pending</div>
            <PhoneShowcase />
          </div>
        </header>

        <div className="grid min-w-0 gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12 lg:py-20">
          <aside className="min-w-0 lg:sticky lg:top-8 lg:h-fit">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">On this page</p>
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" aria-label="Case study sections">
              {sections.map((item) => <a key={item.id} href={`#${item.id}`} className="shrink-0 rounded-xl px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-blue-700 dark:hover:text-blue-300 lg:flex lg:gap-2"><span className="font-mono text-blue-500/70">{item.number}</span><span>{item.label}</span></a>)}
            </nav>
          </aside>

          <div className="min-w-0 space-y-20 sm:space-y-28">
            <section id="overview" className="scroll-mt-8">
              <SectionTitle index="01" eyebrow="Project context" title="Project Overview" />
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="max-w-3xl space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  <p>In today&apos;s digital world, people store their important documents across multiple platforms, including cloud storage, mobile devices, messaging applications, and other locations.</p>
                  <p>Managing documents across different places can make it difficult to keep them organized and access them whenever needed.</p>
                  <p>Document Keeper is a mobile application concept designed to bring important digital documents together in one centralized place, making document storage, organization, and access easier.</p>
                </div>
              </div>
            </section>

            <section id="problem" className="scroll-mt-8">
              <SectionTitle index="02" eyebrow="Project context" title="Problem Statement" />
              <div className="glass-panel relative overflow-hidden rounded-3xl bg-muted/50 px-6 py-7 sm:px-9 sm:py-9">
                <div className="absolute inset-y-0 left-0 w-1 bg-blue-500" aria-hidden="true" />
                <p className="max-w-3xl text-base leading-8 text-foreground/85 sm:text-lg sm:leading-9">People store their digital documents across multiple platforms and locations, making it difficult to find, organize, and access them whenever needed.</p>
              </div>
            </section>

            <section id="solution" className="scroll-mt-8">
              <SectionTitle index="03" eyebrow="Project context" title="Proposed Solution" />
              <p className="mb-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">Document Keeper explores a centralized document management experience that helps users:</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Store important documents in one place.",
                  "Organize documents using ready-made categories.",
                  "Access their documents more conveniently.",
                  "Manage personal and family documents within one experience.",
                ].map((item, index) => <div key={item} className="glass-panel flex min-h-28 gap-4 rounded-3xl p-5 sm:p-6">
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400">0{index + 1}</span>
                  <p className="text-sm leading-6 text-foreground/85">{item}</p>
                </div>)}
              </div>
              <p className="mt-4 rounded-2xl border border-blue-600/15 bg-blue-500/[0.045] px-5 py-4 text-sm leading-7 text-foreground/80">The goal is to create a simpler and more organized way to manage important digital documents.</p>
            </section>

            <section id="features" className="scroll-mt-8"><SectionTitle index="04" eyebrow="Capabilities" title="Core features" /><div className="grid gap-3 sm:grid-cols-2"><FeaturePlaceholder index="A" /><FeaturePlaceholder index="B" /><FeaturePlaceholder index="C" /><FeaturePlaceholder index="D" /></div><p className="mt-4 text-xs text-muted-foreground">Feature cards are placeholders until confirmed against the source.</p></section>

            <section id="workflow" className="scroll-mt-8"><SectionTitle index="05" eyebrow="User journey" title="User workflow" /><div className="glass-panel rounded-3xl p-5 sm:p-7"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">{["Entry point", "User action", "App response", "Outcome"].map((label, i) => <div className="flex flex-1 items-center gap-2" key={label}><div className="flex min-h-[76px] flex-1 flex-col justify-between rounded-2xl border border-dashed border-border bg-muted/40 p-3"><span className="text-[9px] font-medium text-blue-600 dark:text-blue-400">STEP 0{i + 1}</span><span className="text-xs text-foreground/80">{label}</span><span className="text-[10px] text-muted-foreground/80">Details pending</span></div>{i < 3 && <span className="hidden text-muted-foreground/80 sm:block"><ArrowUpRight size={14} /></span>}</div>)}</div><p className="mt-5 text-xs leading-6 text-muted-foreground">Workflow labels are a neutral diagram scaffold; the actual sequence will be documented from the implementation.</p></div></section>

            <section id="stack" className="scroll-mt-8"><SectionTitle index="06" eyebrow="Built with" title="Technology stack" /><div className="grid gap-3 sm:grid-cols-2"><StackPlaceholder title="Frontend" /><StackPlaceholder title="Backend" /><StackPlaceholder title="Storage" /><StackPlaceholder title="Tooling" /></div><p className="mt-4 text-xs text-muted-foreground">No technologies are listed until they are verified from project files.</p></section>

            <section id="architecture" className="scroll-mt-8"><SectionTitle index="07" eyebrow="System design" title="Architecture" /><div className="glass-panel rounded-3xl p-6 sm:p-9"><div className="mx-auto flex max-w-xl flex-col items-center gap-3"><ArchitectureNode title="Document Keeper" subtitle="System boundary pending source review" /><div className="h-6 w-px bg-blue-500/50" /><div className="grid w-full gap-3 sm:grid-cols-3"><ArchitectureNode title="Component" subtitle="Pending" /><ArchitectureNode title="Component" subtitle="Pending" /><ArchitectureNode title="Component" subtitle="Pending" /></div></div><p className="mt-6 text-center text-xs leading-6 text-muted-foreground">Diagram layout reserved. Components and connections will be replaced with the architecture found in the source.</p></div></section>

            <section id="screens" className="scroll-mt-8"><SectionTitle index="08" eyebrow="Interface" title="Screens & UI showcase" /><div className="grid min-w-0 gap-5 md:grid-cols-[.85fr_1.15fr] md:items-center"><div className="glass-panel min-w-0 rounded-3xl p-4 sm:p-6"><PhoneMockup /><p className="mt-5 text-center text-xs font-medium text-foreground/80">Mobile screen</p><p className="mt-1 text-center text-[11px] text-muted-foreground">Screenshot pending</p></div><div className="glass-panel min-w-0 rounded-3xl p-3 sm:p-4"><div className="overflow-hidden rounded-2xl border border-border/70 bg-background"><div className="flex h-8 items-center gap-1.5 border-b border-border/70 px-3"><span className="size-1.5 rounded-full bg-zinc-400" /><span className="size-1.5 rounded-full bg-zinc-400" /><span className="size-1.5 rounded-full bg-zinc-400" /><div className="ml-2 h-3 w-2/5 rounded bg-muted" /></div><div className="grid min-h-[230px] place-items-center p-6 text-center sm:min-h-[300px]"><div><div className="mx-auto grid size-10 place-items-center rounded-xl border border-dashed border-border text-muted-foreground/80"><Code2 size={17} /></div><p className="mt-3 text-xs text-foreground/80">Desktop screenshot pending</p><p className="mt-1 text-[10px] text-muted-foreground">Browser frame reserved for actual project UI</p></div></div></div><p className="mt-4 text-xs text-muted-foreground">Desktop view / screenshot pending</p></div></div><p className="mt-4 text-xs leading-6 text-muted-foreground">Replace these responsive frames with source screenshots. The mobile frame keeps the screenshot area inside the device screen and scales without cropping.</p></section>

            <section id="implementation" className="scroll-mt-8"><SectionTitle index="09" eyebrow="Under the hood" title="Implementation details" /><div className="grid gap-3 sm:grid-cols-3"><ImplementationCard title="Modules" /><ImplementationCard title="Data flow" /><ImplementationCard title="Key decisions" /></div></section>

            <section id="challenges" className="scroll-mt-8"><SectionTitle index="10" eyebrow="Engineering notes" title="Challenges & solutions" /><div className="glass-panel rounded-3xl p-5 sm:p-7"><PendingNote>Development challenges and the solutions implemented will be added if they are documented in the source or project notes.</PendingNote></div></section>

            <section id="future" className="scroll-mt-8"><SectionTitle index="11" eyebrow="Next steps" title="Future improvements" /><div className="glass-panel rounded-3xl border-blue-600/15 bg-blue-500/[0.045] p-5 sm:p-7"><p className="text-sm font-medium text-blue-800 dark:text-blue-300">Placeholder — to be defined</p><p className="mt-2 text-sm leading-7 text-muted-foreground">No future enhancements have been documented in the available portfolio files. This section will be updated if ideas are present in the source or project notes.</p></div></section>

            <section className="border-t border-border/70 pt-10"><SectionTitle index="12" eyebrow="Continue exploring" title="Project links" /><div className="flex flex-col gap-3 sm:flex-row"><div className="glass-panel flex flex-1 items-center gap-3 rounded-2xl border-dashed p-4 text-sm text-muted-foreground"><Github size={17} /> GitHub link pending</div><div className="glass-panel flex flex-1 items-center gap-3 rounded-2xl border-dashed p-4 text-sm text-muted-foreground"><ExternalLink size={16} /> Live demo link pending</div></div><Link href="/#projects" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Route size={14} /> Back to projects <ArrowUpRight size={13} /></Link></section>
          </div>
        </div>

        <footer className="border-t border-border/70 py-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Document Keeper <span className="px-2 text-blue-600 dark:text-blue-400">/</span> Case study draft</footer>
      </div>
    </main>
  );
}

function FeaturePlaceholder({ index }: { index: string }) {
  return <div className="glass-panel rounded-2xl p-4"><span className="text-[10px] font-medium text-blue-600 dark:text-blue-400">FEATURE {index}</span><p className="mt-3 text-sm text-muted-foreground">Details pending source review</p></div>;
}

function StackPlaceholder({ title }: { title: string }) {
  return <div className="glass-panel flex items-center gap-3 rounded-2xl p-4"><div className="grid size-9 place-items-center rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300"><Boxes size={16} /></div><div><p className="text-xs font-medium text-foreground">{title}</p><p className="mt-1 text-[10px] text-muted-foreground">To be verified</p></div></div>;
}

function ArchitectureNode({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="w-full rounded-lg border border-dashed border-border bg-muted/40 px-4 py-3 text-center"><p className="text-xs text-foreground/80">{title}</p><p className="mt-1 text-[10px] text-muted-foreground/80">{subtitle}</p></div>;
}

function ImplementationCard({ title }: { title: string }) {
  return <div className="glass-panel rounded-2xl p-4"><Code2 size={16} className="text-blue-700 dark:text-blue-300" /><p className="mt-4 text-xs font-medium text-foreground">{title}</p><p className="mt-2 text-xs leading-6 text-muted-foreground">Implementation notes pending source review.</p></div>;
}
