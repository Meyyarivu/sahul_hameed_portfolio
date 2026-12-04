import Link from "next/link";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { PhoneShowcase } from "@/components/phone-showcase";
import { InformationArchitectureFlow } from "@/components/information-architecture-flow";
import { DocumentKeeperUserFlow } from "@/components/document-keeper-user-flow";
import { DocumentKeeperTaskFlow } from "@/components/document-keeper-task-flow";
import { DocumentKeeperDesignSystem } from "@/components/document-keeper-design-system";
import { DocumentKeeperWireframe } from "@/components/document-keeper-wireframe";
import { DocumentKeeperVisualDesign } from "@/components/document-keeper-visual-design";
import { DocumentKeeperHighFidelityUI } from "@/components/document-keeper-high-fidelity-ui";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpDown,
  ArrowUpRight,
  Brain,
  Briefcase,
  FileSearch,
  FolderOpen,
  FolderTree,
  GraduationCap,
  HardDrive,
  GitBranch,
  Heart,
  Landmark,
  Lightbulb,
  ListChecks,
  MessageSquareText,
  MessagesSquare,
  MousePointer2,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Tags,
  TriangleAlert,
  Upload,
  UsersRound,
  WalletCards,
  Workflow,
} from "lucide-react";

const sections = [
  { id: "overview", number: "01", label: "Overview" },
  { id: "problem", number: "02", label: "Problem" },
  { id: "solution", number: "03", label: "Solution" },
  { id: "design-process", number: "04", label: "Design Process" },
  { id: "secondary-research", number: "05", label: "Secondary Research" },
  { id: "primary-research", number: "06", label: "Primary Research" },
  { id: "personas", number: "07", label: "User Persona" },
  { id: "empathy-mapping", number: "08", label: "Empathy Mapping" },
  { id: "user-journey-mapping", number: "09", label: "User Journey Mapping" },
  { id: "extracting-pain-points", number: "10", label: "Extracting Pain Points" },
  { id: "information-architecture", number: "11", label: "Information Architecture" },
  { id: "workflow", number: "12", label: "User Flow" },
  { id: "task-flow", number: "13", label: "Task Flow" },
  { id: "design-system", number: "14", label: "Design System" },
  { id: "wireframe", number: "15", label: "Wireframe" },
  { id: "visual-design", number: "16", label: "Visual Design" },
  { id: "high-fidelity-ui", number: "17", label: "High Fidelity UI" },
  { id: "thank-you", number: "18", label: "Thank You" },
];

const designSteps = [
  { title: "Research", icon: Search, items: ["Secondary Research", "Competitor Analysis", "User Interviews"] },
  { title: "Define", icon: Target, items: ["Research Insights", "User Personas", "Empathy Mapping", "User Journey Mapping"] },
  { title: "Ideate", icon: Lightbulb, items: ["How Might We Questions", "Idea Prioritization"] },
  { title: "Structure", icon: GitBranch, items: ["Information Architecture", "User Flow", "Task Flow"] },
  { title: "Design", icon: PenTool, items: ["Wireframes", "Design System", "High-Fidelity UI Design"] },
  { title: "Prototype", icon: MousePointer2, items: ["Interactive Components", "Screen Transitions", "Interactive Prototype"] },
];

const competitors = [
  {
    name: "DigiLocker",
    icon: Landmark,
    points: [
      "Fetches documents from government websites.",
      "Supports manual uploads through files, photos, and camera.",
      "Provides predefined categories and sorting.",
      "Search did not reliably find uploaded documents during evaluation.",
    ],
  },
  {
    name: "Digital Document Organizer",
    icon: FolderOpen,
    points: [
      "Offers predefined and customizable categories.",
      "Supports multiple upload methods.",
      "Provides document names and descriptions.",
      "Frequent advertisements and no search functionality were observed.",
    ],
  },
  {
    name: "Digital Document Wallet iSafe",
    icon: WalletCards,
    points: [
      "Provides predefined categories.",
      "Supports image and camera uploads.",
      "Requests front-and-back document images.",
      "Some uploads and document access require a subscription.",
      "No search or navigation options were observed.",
    ],
  },
];

const comparisonRows = [
  ["Predefined Categories", "Yes", "Yes", "Yes"],
  ["Multiple Upload Methods", "Yes", "Yes", "Limited"],
  ["Search", "Available", "No", "No"],
  ["Sorting", "Yes", "Yes", "Unknown"],
  ["Category Customization", "No", "Yes", "No"],
  ["Storage Indicator", "Yes", "No", "No"],
];

const researchFindings = [
  "All three competitors provide predefined categories for important documents.",
  "Upload methods and document import options vary across the three applications.",
  "Search and document discovery have limitations.",
  "Frequent advertisements were observed in two competitors.",
  "Storage indication is available only in DigiLocker.",
];

const researchOpportunities = [
  "Improve document finding and access.",
  "Make document organization easier.",
  "Explore flexible document-import methods.",
];

const comparisonIcons: Record<string, typeof Tags> = {
  "Predefined Categories": Tags,
  "Multiple Upload Methods": Upload,
  Search,
  Sorting: ArrowUpDown,
  "Category Customization": FolderOpen,
  "Storage Indicator": HardDrive,
};

const targetAudiences = [
  { title: "Student", icon: GraduationCap },
  { title: "Working Professional", icon: Briefcase },
  { title: "Parent", icon: UsersRound },
];

const interviewQuestions = [
  "Can you tell me about how you currently manage your digital documents?",
  "Why do you want to store documents digitally?",
  "What kind of apps or places do you use to store your digital documents?",
  "What kind of documents are you storing digitally?",
  "How do you store and organize your documents?",
  "How do you find your stored documents?",
  "What type of upload method do you use to upload a document?",
  "What do you think is a challenge in this process?",
  "Can you walk me through the last time it happened?",
  "If you want to change one thing, what would it be?",
  "Is there anything else I missed asking you?",
];

const primaryFindings = [
  {
    title: "Finding and Accessing Documents",
    icon: Search,
    statistic: "9/9",
    points: [
      "Documents are stored across different apps and locations.",
      "Users sometimes forget where they saved a document.",
      "Inconsistent file names and duplicate versions make documents harder to find.",
    ],
  },
  {
    title: "Document Organization",
    icon: FolderTree,
    statistic: "6/9",
    points: [
      "Users manually create folders and subfolders.",
      "Managing a growing number of documents can become confusing.",
      "Some participants want simpler organization and automatic categorization.",
    ],
  },
  {
    title: "Trust and Security",
    icon: ShieldCheck,
    statistic: "9/9",
    points: [
      "Users are concerned about their personal documents being misused.",
      "Some participants prefer reputable brands, government platforms or banks.",
      "Users want to understand how their documents are protected.",
    ],
  },
];

const personas = [
  {
    type: "Primary Persona",
    name: "Arjun Kumar",
    age: "26",
    avatar: "/images/personas/arjun-kumar.png",
    details: [
      { label: "Shared User Persona", value: "Student & Working Professional" },
      { label: "Main Device", value: "Smartphone / Laptop" },
    ],
    background: "A digitally active individual who stores educational, career, work, and personal documents across multiple platforms and sometimes struggles to organize and find them when needed.",
    statement: "I've to check multiple places to find the needed documents.",
    groups: [
      { title: "Goals", icon: Target, items: ["Store digital documents for convenient access.", "Keep important documents organized in one place.", "Find and access documents quickly whenever needed."] },
      { title: "Needs", icon: Heart, items: ["A centralized place to access important documents.", "An effective way to organize and categorize documents.", "Quick and reliable document search and retrieval.", "Secure storage that protects personal information."] },
      { title: "Behaviors", icon: Workflow, items: ["Stores documents across multiple platforms, such as Google Drive, WhatsApp, email, and device storage.", "Accesses documents whenever needed.", "Organizes documents using folders and categories.", "Searches by filename or keyword and browses folders to find documents."] },
      { title: "Pain Points", icon: TriangleAlert, items: ["Struggles to find documents scattered across multiple platforms.", "Spends time searching when filenames or storage locations are unclear.", "Finds it challenging to maintain consistent folder structures and file naming.", "Has concerns about document security and privacy."] },
    ],
  },
  {
    type: "Secondary Persona",
    name: "Meena",
    age: "42",
    avatar: "/images/personas/meena.png",
    details: [
      { label: "Occupation", value: "Homemaker" },
      { label: "Main Device", value: "Smartphone" },
    ],
    background: "Meena is a homemaker who stores her documents and her family documents digitally with help from her children. She uses multiple locations to store their documents, which makes it harder to manage them. So she wants a simple app that could be easily accessible to store and organize their documents on her own.",
    statement: "I want to find my family's important documents without searching through different apps or asking someone else for help.",
    groups: [
      { title: "Goals", icon: Target, items: ["Keep family documents safe and easy to access.", "Find the correct document when a school, bank or service provider requests it.", "Organize documents by family member and document type.", "Avoid losing important records."] },
      { title: "Needs", icon: Heart, items: ["Simple categories for each family member.", "Clear confirmation of where documents are saved.", "Easy search and retrieval.", "Simple language and clear navigation.", "Requires trust and security for stored documents."] },
      { title: "Behaviors", icon: Workflow, items: ["Uses a smartphone to photograph or scan physical documents.", "Stores documents from multiple sources.", "Uses folders for family members, though organization varies.", "Accesses documents when family needs arise, rather than necessarily every day."] },
      { title: "Pain Points", icon: TriangleAlert, items: ["Doesn't always remember where a document was saved.", "Searches across WhatsApp, phone storage and cloud apps.", "Finds it difficult to understand where scanned documents go after uploading.", "Has concerns about the privacy of family and financial documents.", "May need assistance with unfamiliar digital processes."] },
    ],
  },
];

const empathyMaps = [
  {
    persona: "Arjun Kumar",
    context: "Managing academic, career, personal and professional documents across multiple digital locations.",
    profile: "Shared persona: Students and working professionals",
    avatar: "/images/personas/arjun-kumar.png",
    quadrants: [
      { title: "Says", icon: MessageSquareText, items: ["It works, but it's not very organized.", "Functional but fragmented.", "It's okay, but it depends too much on me keeping everything organized.", "I'd want documents to automatically move into appropriate categories."] },
      { title: "Does", icon: ListChecks, items: ["Stores files across Google Drive, WhatsApp, email, local storage and other platforms.", "Searches by filename or keyword and browses folders.", "Creates folders and manually renames files.", "Downloads, scans and uploads documents using different methods.", "Checks multiple apps when a document is difficult to find."] },
      { title: "Feels", icon: Heart, items: ["Frustrated when a document cannot be found quickly.", "Overwhelmed by scattered files and inconsistent names.", "Concerned about privacy and unauthorized access.", "Reassured by familiar, trusted platforms and reliable backups."] },
      { title: "Thinks", icon: Brain, items: ["Which app did I save that document in?", "I need a quicker way to find the correct file.", "I shouldn't have to organize every document manually.", "Can I trust this service with my personal information?"] },
    ],
    pains: ["Documents are scattered across multiple apps and locations.", "Finding the correct file can require repeated searching.", "Manual organization, naming and duplicate management take effort.", "Users worry about the security of sensitive documents."],
    gains: ["Quick access to the correct document.", "Documents organized in a consistent, searchable way.", "Less manual effort when storing and categorizing files.", "Secure storage, dependable backup and easy retrieval."],
  },
  {
    persona: "Meena",
    context: "Managing children's educational records, family identity documents, insurance, medical reports and financial documents.",
    profile: "Persona: Parent / Homemaker",
    avatar: "/images/personas/meena.png",
    quadrants: [
      { title: "Says", icon: MessageSquareText, items: ["I create folders for each family member.", "I want all important documents in one place.", "I find it a little complicated.", "The app should be very simple. I don't want too many complicated options."] },
      { title: "Does", icon: ListChecks, items: ["Stores documents using WhatsApp, Google Drive, phone storage and sometimes physical files.", "Takes photos or scans physical documents with a smartphone.", "Creates folders for family members, although organization may be inconsistent.", "Searches folders, apps and old conversations to find documents.", "May ask a family member for help finding a document."] },
      { title: "Feels", icon: Heart, items: ["Worried about losing important family documents.", "Frustrated when documents cannot be located.", "Uncertain when the upload or storage process is unclear.", "More confident when the app is simple and the provider is trustworthy."] },
      { title: "Thinks", icon: Brain, items: ["Where did I save my child's document?", "I need to find the right document when a school or bank asks for it.", "I want to know where my document goes after uploading it.", "Will this app keep my family's documents safe?"] },
    ],
    pains: ["Family documents are scattered across different apps and physical locations.", "Users may forget where a document was saved.", "Understanding where scanned documents are stored can be difficult.", "Some users depend on family members for help with retrieval.", "Privacy and trust are important concerns."],
    gains: ["A simple way to organize documents by family member and type.", "Clear confirmation of where each document is stored.", "Quick access to documents when schools, banks or service providers request them.", "Easy-to-understand navigation and upload instructions.", "Reliable backup and confidence in document security."],
  },
];

const userJourneys = [
  {
    type: "Primary Persona",
    persona: "Arjun Kumar",
    scenario: "The user wants to store important documents digitally, organize them and access them when needed.",
    stages: [
      { title: "Awareness", icon: Lightbulb, actions: ["Chooses to store documents digitally instead of relying entirely on physical documents."], thoughts: ["Digital documents are more convenient and easy to access.", "We can use whenever it's needed."], emotions: ["Eager to find the right app."], painPoints: ["Struggling to find trustworthy and secure storage."], opportunities: ["Explore a way to give trust and security assurance for the users."] },
      { title: "Storing Documents", icon: Upload, actions: ["Stores educational, work and personal related documents across WhatsApp, Drive, Gmail and DigiLocker using different upload methods."], thoughts: ["Why are documents scattered?", "I forgot to store some files that I received from WhatsApp."], emotions: ["Worries about document management across different locations."], painPoints: ["Difficult to manage digital documents stored across different locations.", "Sometimes forgets to move documents to digital storage."], opportunities: ["Explore a way to store all documents in one place.", "Explore a way to remind users to move received documents from different channels to digital storage."] },
      { title: "Organizing Documents", icon: FolderTree, actions: ["Creates folders and subfolders to keep different documents separately."], thoughts: ["It works but not fully organized.", "I shouldn't have to organize every document manually."], emotions: ["Stressed and worried about manual organization."], painPoints: ["Manual organization takes extra effort and time.", "Inconsistent folder structure and naming make it more complicated."], opportunities: ["Explore a way to reduce the extra effort and time for organizing documents.", "Explore a way to help users store documents in a structured way."] },
      { title: "Finding and Accessing Documents", icon: FileSearch, actions: ["Searches with filenames, keywords or browses folders to find the needed documents."], thoughts: ["Which app did I save that document in?"], emotions: ["Frustrated when a document cannot be found quickly."], painPoints: ["Forgets file names and folders.", "Takes too much time to find documents when needed."], opportunities: ["Explore a way to help users find and access documents quickly."] },
    ],
  },
  {
    type: "Secondary Persona",
    persona: "Meena",
    scenario: "The user wants to store their family documents digitally, organize them and access them when needed.",
    stages: [
      { title: "Awareness", icon: Lightbulb, actions: ["Chooses to store family documents digitally instead of relying entirely on physical documents."], thoughts: ["Digital documents are useful when travelling.", "Digital storage avoids the risk of losing or forgetting physical documents."], emotions: ["Hopeful about the convenience of digital documents."], painPoints: ["Struggling to find trustworthy and secure storage."], opportunities: ["Explore a way to give trust and security assurance for the users."] },
      { title: "Storing Documents", icon: Upload, actions: ["Stores educational, financial, medical and personal related documents across WhatsApp, Drive, Gmail, DigiLocker and files using different upload methods like taking photos or scanning documents."], thoughts: ["Where should I save this document so I can find it later?"], emotions: ["Worries about document management across different locations."], painPoints: ["Difficult to manage digital documents stored across different locations."], opportunities: ["Explore a way to store all documents in one place."] },
      { title: "Organizing Documents", icon: FolderTree, actions: ["Creates folders for family members without a consistent organizational system and sometimes relies on children for help."], thoughts: ["I need to find the right document when a school or bank asks for it.", "I want to organize effectively."], emotions: ["Overwhelmed when managing documents for multiple family members."], painPoints: ["Manually organizing documents for every family member feels hard."], opportunities: ["Explore simple categories for document types and family members, reducing manual organization."] },
      { title: "Finding and Accessing Documents", icon: FileSearch, actions: ["Searches WhatsApp, phone storage, email or Drive.", "Scrolls through files or asks family members for help."], thoughts: ["Which app did I save that document in?"], emotions: ["Frustrated when a document cannot be found quickly."], painPoints: ["Forgets where the document was stored.", "Seeks help from someone to find the documents."], opportunities: ["Explore a way to help users find and access documents quickly."] },
    ],
  },
];

const journeyColumns = [
  { key: "actions", label: "Actions", icon: MousePointer2 },
  { key: "thoughts", label: "Thoughts", icon: Brain },
  { key: "emotions", label: "Emotions", icon: Heart },
  { key: "painPoints", label: "Pain Points", icon: TriangleAlert },
  { key: "opportunities", label: "Opportunities", icon: Target },
] as const;

const painPointGroups = [
  {
    title: "Scattered Document Storage",
    icon: FolderOpen,
    priority: "High",
    points: ["Managing digital documents across different locations.", "Forgets to move received documents from other channels."],
  },
  {
    title: "Manual Document Organization",
    icon: FolderTree,
    priority: "Medium",
    points: ["Manual organization needs extra effort and time.", "Inconsistent folder structures and file names make the finding process difficult."],
  },
  {
    title: "Difficulty Finding & Accessing Documents",
    icon: Search,
    priority: "High",
    points: ["Finding documents takes more time.", "Seeking help from someone for organizing and finding documents.", "Forgets file names and folders.", "Forgets where the document was saved."],
  },
  {
    title: "Trust & Security",
    icon: ShieldCheck,
    priority: "Medium",
    points: ["Concerns about trust and security."],
  },
];

const priorityOrder = [
  "Scattered Document Storage",
  "Difficulty Finding & Accessing Documents",
  "Manual Document Organization",
  "Trust & Security",
];

const hmwQuestions = [
  "How might we help users store their important digital documents in one place?",
  "How might we make it easier for users to organize documents with less manual effort?",
  "How might we help users quickly find and access their documents when needed?",
  "How might we help users feel confident that their sensitive documents are stored securely?",
];

const prioritizedIdeas = [
  { idea: "Centralized Document Library", reason: "Centralized document library helps users keep everything in one place." },
  { idea: "Predefined Document Categories", reason: "Predefined document categories reduce the effort of creating folders or categories while storing documents." },
  { idea: "Recently Accessed Section", reason: "Recently accessed section helps users access documents quickly." },
  { idea: "Multiple Upload Options, Including WhatsApp", reason: "Multiple upload methods help users store documents from different sources." },
  { idea: "Search by Document Name and Document Type", reason: "Search helps users find documents quickly." },
  { idea: "Clear Privacy Explanations", reason: "Explanations give users trust and awareness of how the app will secure their documents." },
  { idea: "Member-Based Document Storing", reason: "Separate profiles for every member help them store and access their documents easily." },
  { idea: "App Lock", reason: "App lock helps secure stored documents from unknown attempts." },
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

function ResearchSubheading({ icon: Icon, title }: { icon: typeof Search; title: string }) {
  return <h3 className="mb-4 flex items-center gap-2.5 text-base font-semibold text-blue-950 dark:text-blue-100"><span className="grid size-8 place-items-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200"><Icon size={16} aria-hidden="true" /></span>{title}</h3>;
}

function ResearchListCard({ icon: Icon, title, items }: { icon: typeof Search; title: string; items: string[] }) {
  return <article className="group h-full rounded-3xl border border-blue-200 bg-blue-50/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-6">
    <h3 className="flex items-center gap-3 text-sm font-semibold text-blue-950 dark:text-blue-100"><span className="grid size-9 place-items-center rounded-xl bg-white text-blue-800 dark:bg-blue-950 dark:text-blue-200"><Icon size={17} aria-hidden="true" /></span>{title}</h3>
    <ul className="mt-5 space-y-3">{items.map((item) => <li key={item} className="flex items-start gap-2.5 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-2 size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}</ul>
  </article>;
}

function PrimaryFindingCard({ title, icon: Icon, statistic, points, index }: { title: string; icon: typeof Search; statistic?: string; points: string[]; index: number }) {
  return <BlurFade inView delay={index * 0.06} yOffset={7} className="h-full">
    <article className="group h-full rounded-3xl border border-blue-200 bg-blue-50/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/25 dark:hover:border-blue-800 sm:p-6">
      <div className="flex min-h-10 items-center justify-between gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-blue-800 dark:bg-blue-950 dark:text-blue-200"><Icon size={18} aria-hidden="true" /></span>
        {statistic && <p className="inline-flex shrink-0 items-baseline gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 dark:border-blue-800 dark:bg-blue-950"><span className="text-sm font-semibold leading-none tracking-tight text-blue-700 dark:text-blue-300">{statistic}</span><span className="text-[9px] font-medium uppercase leading-none tracking-wide text-blue-700/70 dark:text-blue-300/70">Participants</span></p>}
      </div>
      <h4 className="mt-4 text-sm font-semibold leading-5 text-blue-950 dark:text-blue-100">{title}</h4>
      <ul className="mt-5 space-y-3 border-t border-blue-200/70 pt-4 dark:border-blue-900/70">{points.map((point) => <li key={point} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-2 size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{point}</li>)}</ul>
    </article>
  </BlurFade>;
}

type PersonaCardData = (typeof personas)[number];

function PersonaLayout({ persona, index }: { persona: PersonaCardData; index: number }) {
  return (
    <BlurFade inView delay={index * 0.08} yOffset={8} className="mb-8 last:mb-0">
      <article className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/70 dark:bg-background">
        <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="min-w-0 border-b border-blue-200/80 bg-blue-50/70 p-5 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-7 lg:border-b-0 lg:border-r">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">{persona.type}</p>
            <div className="mt-5 flex items-center gap-4">
              <Image src={persona.avatar} alt={`${persona.name} portrait`} width={88} height={88} className="size-[72px] shrink-0 rounded-full border-4 border-white object-cover shadow-sm dark:border-blue-950 sm:size-[88px]" />
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight text-blue-950 dark:text-blue-100 sm:text-2xl">{persona.name}</h3>
                <p className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-300">Age {persona.age}</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {persona.details.map(({ label, value }) => <div key={label} className="min-w-0 rounded-2xl border border-blue-200/80 bg-white/80 p-3 dark:border-blue-900/60 dark:bg-background/70">
                <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-blue-700/75 dark:text-blue-300/75">{label}</dt>
                <dd className="mt-1.5 text-xs leading-5 text-slate-800 dark:text-slate-200">{value}</dd>
              </div>)}
            </dl>
            <div className="mt-5">
              <h4 className="text-xs font-semibold text-blue-950 dark:text-blue-100">Background</h4>
              <p className="mt-2 text-xs leading-6 text-slate-700 dark:text-slate-300">{persona.background}</p>
            </div>
            <blockquote className="mt-5 rounded-2xl border-l-2 border-blue-500 bg-white/80 px-4 py-3 text-xs italic leading-6 text-slate-800 dark:bg-background/70 dark:text-slate-200">
              “{persona.statement}”
            </blockquote>
          </div>

          <div className="grid min-w-0 gap-3 p-4 sm:grid-cols-2 sm:p-6">
            {persona.groups.map(({ title, icon: Icon, items }) => <section key={title} className="min-w-0 rounded-2xl border border-blue-200/80 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/60 dark:bg-blue-950/15 dark:hover:border-blue-800 sm:p-5">
              <h4 className="flex items-center gap-2 text-xs font-semibold text-blue-950 dark:text-blue-100"><span className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200"><Icon size={15} aria-hidden="true" /></span>{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => <li key={item} className="flex items-start gap-2 text-[11px] leading-[1.65] text-slate-700 dark:text-slate-300"><span className="mt-[7px] size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}
              </ul>
            </section>)}
          </div>
        </div>
      </article>
    </BlurFade>
  );
}

function EmpathyMapLayout({ map, index }: { map: (typeof empathyMaps)[number]; index: number }) {
  return (
    <BlurFade inView delay={index * 0.08} yOffset={8} className="mb-10 last:mb-0">
      <article className="rounded-3xl border border-blue-200 bg-white p-4 shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/70 dark:bg-background sm:p-6">
        <header className="mb-6 flex min-w-0 items-center gap-3 sm:mb-7">
          <Image src={map.avatar} alt={`${map.persona} portrait`} width={56} height={56} className="size-12 shrink-0 rounded-full border-2 border-blue-100 object-cover shadow-sm dark:border-blue-900 sm:size-14" />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">{map.profile}</p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight text-blue-950 dark:text-blue-100 sm:text-xl">{map.persona}</h3>
            <p className="mt-1 max-w-3xl text-xs leading-5 text-slate-600 dark:text-slate-400">{map.context}</p>
          </div>
        </header>

        <div className="relative">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {map.quadrants.map(({ title, icon: Icon, items }, quadrantIndex) => <section key={title} className="group min-w-0 rounded-2xl border border-blue-200 bg-blue-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/20 dark:hover:border-blue-800 sm:min-h-[230px] sm:p-5 lg:min-h-[250px] lg:p-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-950 dark:text-blue-100 sm:text-sm"><span className="grid size-8 place-items-center rounded-xl bg-white text-blue-800 shadow-sm dark:bg-blue-950 dark:text-blue-200"><Icon size={16} aria-hidden="true" /></span>{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-[7px] size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}
              </ul>
              <span className="sr-only">Quadrant {quadrantIndex + 1} of 4</span>
            </section>)}
          </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block" aria-hidden="true">
            <Image src={map.avatar} alt="" width={80} height={80} className="size-16 rounded-full border-[5px] border-white object-cover shadow-md ring-1 ring-blue-200 dark:border-background dark:ring-blue-800 lg:size-[76px]" />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:mt-5">
          <section className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-5">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-950 dark:text-blue-100"><span className="grid size-8 place-items-center rounded-xl bg-white text-blue-800 dark:bg-blue-950 dark:text-blue-200"><TriangleAlert size={16} aria-hidden="true" /></span>Pains</h4>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">{map.pains.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-[7px] size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}</ul>
          </section>
          <section className="rounded-2xl border border-blue-200 bg-white p-4 dark:border-blue-900/70 dark:bg-blue-950/10 sm:p-5">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-950 dark:text-blue-100"><span className="grid size-8 place-items-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200"><Sparkles size={16} aria-hidden="true" /></span>Gains</h4>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">{map.gains.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-[7px] size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}</ul>
          </section>
        </div>
      </article>
    </BlurFade>
  );
}

type UserJourney = (typeof userJourneys)[number];

function JourneyList({ items }: { items: string[] }) {
  return <ul className="space-y-2">{items.map((item) => <li key={item} className="flex items-start gap-2 text-[11px] leading-[1.6] text-slate-700 dark:text-slate-300"><span className="mt-[6px] size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{item}</li>)}</ul>;
}

function UserJourneyLayout({ journey, index }: { journey: UserJourney; index: number }) {
  const stageTone = [
    "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200",
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200",
    "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200",
  ];

  return (
    <BlurFade inView delay={index * 0.08} yOffset={8} className="mb-10 last:mb-0">
      <article className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/70 dark:bg-background">
        <header className="border-b border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">{journey.type}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-blue-950 dark:text-blue-100 sm:text-xl">{journey.persona}</h3>
            </div>
            <span className="rounded-full border border-blue-200 bg-white px-3 py-1 text-[10px] font-medium text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200">4 stages</span>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-700 dark:text-slate-300"><span className="font-semibold text-blue-950 dark:text-blue-100">Scenario: </span>{journey.scenario}</p>
          <ol className="mt-5 grid grid-cols-2 items-stretch gap-3 sm:grid-cols-4" aria-label={`${journey.persona} journey stages`}>
            {journey.stages.map(({ title, icon: Icon }, stageIndex) => <li key={title} className="relative flex h-full min-w-0 items-center gap-2 rounded-xl border border-blue-200/80 bg-white/80 px-2.5 py-2.5 dark:border-blue-900/60 dark:bg-background/70 sm:px-3">
              <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${stageTone[stageIndex]}`}><Icon size={14} aria-hidden="true" /></span>
              <span className="min-w-0"><span className="block font-mono text-[9px] text-blue-600 dark:text-blue-300">0{stageIndex + 1}</span><span className="block text-[10px] font-medium leading-4 text-slate-800 dark:text-slate-200">{title}</span></span>
              {stageIndex < journey.stages.length - 1 && <ArrowUpRight size={12} className="pointer-events-none absolute -right-1.5 z-10 hidden translate-x-1/2 text-blue-500 sm:block" aria-hidden="true" />}
            </li>)}
          </ol>
        </header>

        <div className="hidden overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 md:block" role="region" aria-label={`${journey.persona} six-column journey map`} tabIndex={0}>
          <table className="w-full min-w-[700px] table-fixed border-collapse text-left lg:min-w-0">
            <colgroup><col className="w-[16%]" /><col className="w-[17.5%]" /><col className="w-[16%]" /><col className="w-[14.5%]" /><col className="w-[17.5%]" /><col className="w-[18.5%]" /></colgroup>
            <thead className="bg-blue-100/80 text-blue-950 dark:bg-blue-950/70 dark:text-blue-100">
              <tr>
                <th scope="col" className="border-b border-r border-blue-200 px-2.5 py-3 text-left align-middle text-[9.5px] font-semibold uppercase tracking-wide dark:border-blue-900/70">Stages</th>
                {journeyColumns.map(({ key, label, icon: Icon }) => <th key={key} scope="col" className="border-b border-r border-blue-200 px-2.5 py-3 text-left align-middle text-[9.5px] font-semibold uppercase tracking-wide last:border-r-0 dark:border-blue-900/70"><span className="flex items-center gap-1.5"><Icon size={12} className="shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" /><span className="truncate">{label}</span></span></th>)}
              </tr>
            </thead>
            <tbody>
              {journey.stages.map((stage, stageIndex) => <tr key={stage.title} className="bg-white transition-colors hover:bg-blue-50/50 dark:bg-background dark:hover:bg-blue-950/15 [&:last-child>*]:border-b-0">
                <th scope="row" className="border-b border-r border-blue-100 px-2.5 py-4 text-left align-top dark:border-blue-900/50">
                  <div className="flex items-start gap-2"><span className={`grid size-6 shrink-0 place-items-center rounded-lg text-[9.5px] font-semibold ${stageTone[stageIndex]}`}>0{stageIndex + 1}</span><span className="pt-0.5 text-[10.5px] font-semibold leading-4 text-blue-950 dark:text-blue-100">{stage.title}</span></div>
                </th>
                {journeyColumns.map(({ key }) => <td key={key} className="border-b border-r border-blue-100 px-2.5 py-4 text-left align-top last:border-r-0 dark:border-blue-900/50"><JourneyList items={stage[key]} /></td>)}
              </tr>)}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 p-4 md:hidden sm:p-5">
          {journey.stages.map((stage, stageIndex) => <article key={stage.title} className="overflow-hidden rounded-2xl border border-blue-200 bg-white dark:border-blue-900/70 dark:bg-blue-950/10">
            <h4 className="flex items-center gap-2 border-b border-blue-200/80 bg-blue-50/70 p-3 text-xs font-semibold text-blue-950 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-100"><span className={`grid size-7 place-items-center rounded-lg text-[10px] ${stageTone[stageIndex]}`}>0{stageIndex + 1}</span>{stage.title}</h4>
            <dl className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">
              {journeyColumns.map(({ key, label, icon: Icon }) => <div key={key} className={`min-w-0 rounded-xl p-3 ${key === "emotions" ? "bg-amber-50 dark:bg-amber-950/20" : key === "painPoints" ? "bg-rose-50/70 dark:bg-rose-950/20" : key === "opportunities" ? "bg-blue-50/80 dark:bg-blue-950/30" : "bg-slate-50 dark:bg-slate-900/40"}`}>
                <dt className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-blue-950 dark:text-blue-100"><Icon size={13} className="text-blue-700 dark:text-blue-300" aria-hidden="true" />{label}</dt>
                <dd><JourneyList items={stage[key]} /></dd>
              </div>)}
            </dl>
          </article>)}
        </div>
      </article>
    </BlurFade>
  );
}

function PainPointGroupCard({ group, index }: { group: (typeof painPointGroups)[number]; index: number }) {
  const Icon = group.icon;
  const isHigh = group.priority === "High";

  return <BlurFade inView delay={index * 0.06} yOffset={7} className="h-full">
    <article className="group h-full rounded-3xl border border-blue-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/15 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-800 transition-transform duration-300 group-hover:scale-105 dark:bg-blue-900/60 dark:text-blue-200 motion-reduce:transform-none motion-reduce:transition-none"><Icon size={19} aria-hidden="true" /></span>
          <div className="min-w-0"><p className="font-mono text-[10px] font-medium tracking-[0.16em] text-blue-700/70 dark:text-blue-300/70">0{index + 1}</p><h4 className="text-sm font-semibold leading-5 text-blue-950 dark:text-blue-100">{group.title}</h4></div>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide ${isHigh ? "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"}`}><span className={`mr-1 inline-block size-1.5 rounded-full align-middle ${isHigh ? "bg-blue-600 dark:bg-blue-300" : "bg-amber-600 dark:bg-amber-300"}`} aria-hidden="true" />{group.priority}</span>
      </div>
      <ul className="mt-5 space-y-3 border-t border-blue-200/70 pt-4 dark:border-blue-900/60">{group.points.map((point) => <li key={point} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-2 size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{point}</li>)}</ul>
    </article>
  </BlurFade>;
}

function ExtractingPainPoints() {
  return (
    <section id="extracting-pain-points" className="scroll-mt-8">
      <SectionTitle index="10" eyebrow="Research synthesis" title="Extracting Pain Points" />

      <div>
        <ResearchSubheading icon={FileSearch} title="Pain Points Identification" />
        <p className="mb-5 text-xs leading-6 text-muted-foreground">The pain points identified from the research were grouped into four themes.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {painPointGroups.map((group, index) => <PainPointGroupCard key={group.title} group={group} index={index} />)}
        </div>
      </div>

      <div className="mt-10">
        <ResearchSubheading icon={Target} title="Pain Points Prioritization" />
        <div className="overflow-x-auto rounded-2xl border border-blue-200 dark:border-blue-900/70" role="region" aria-label="Pain point priority table" tabIndex={0}>
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead className="bg-blue-100/80 text-blue-950 dark:bg-blue-950/70 dark:text-blue-100"><tr><th scope="col" className="border-b border-r border-blue-200 px-4 py-3 font-semibold dark:border-blue-900/70">Pain Point Group</th><th scope="col" className="w-36 border-b border-blue-200 px-4 py-3 font-semibold dark:border-blue-900/70">Priority</th></tr></thead>
            <tbody>{priorityOrder.map((title) => { const group = painPointGroups.find((item) => item.title === title); if (!group) return null; const isHigh = group.priority === "High"; return <tr key={title} className="bg-white transition-colors hover:bg-blue-50/70 dark:bg-background dark:hover:bg-blue-950/20"><th scope="row" className="border-b border-r border-blue-100 px-4 py-3.5 text-left font-medium text-blue-950 dark:border-blue-900/50 dark:text-blue-100">{title}</th><td className="border-b border-blue-100 px-4 py-3.5 dark:border-blue-900/50"><span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${isHigh ? "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"}`}><span className={`size-1.5 rounded-full ${isHigh ? "bg-blue-600 dark:bg-blue-300" : "bg-amber-600 dark:bg-amber-300"}`} aria-hidden="true" />{group.priority}</span></td></tr>; })}</tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <ResearchSubheading icon={Lightbulb} title="How Might We (HMW)?" />
        <div className="grid gap-3 sm:grid-cols-2">
          {hmwQuestions.map((question, index) => <BlurFade key={question} inView delay={index * 0.05} yOffset={6} className="h-full">
            <article className="group h-full rounded-2xl border border-blue-200 bg-blue-50/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/25 dark:hover:border-blue-800 sm:p-6">
              <p className="font-mono text-[10px] font-semibold tracking-[0.15em] text-blue-700 dark:text-blue-300">HMW 0{index + 1}</p>
              <p className="mt-3 text-sm font-medium leading-6 text-blue-950 dark:text-blue-100">{question}</p>
            </article>
          </BlurFade>)}
        </div>
      </div>

      <div className="mt-10">
        <ResearchSubheading icon={Lightbulb} title="Prioritized Ideas" />
        <div className="overflow-x-auto rounded-2xl border border-blue-200 dark:border-blue-900/70" role="region" aria-label="Prioritized ideas and reasons" tabIndex={0}>
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead className="bg-blue-100/80 text-blue-950 dark:bg-blue-950/70 dark:text-blue-100"><tr><th scope="col" className="w-[38%] border-b border-r border-blue-200 px-4 py-3 font-semibold dark:border-blue-900/70">Idea</th><th scope="col" className="border-b border-blue-200 px-4 py-3 font-semibold dark:border-blue-900/70">Reason</th></tr></thead>
            <tbody>{prioritizedIdeas.map(({ idea, reason }, index) => <tr key={idea} className="bg-white transition-colors hover:bg-blue-50/70 dark:bg-background dark:hover:bg-blue-950/20"><th scope="row" className="border-b border-r border-blue-100 px-4 py-4 text-left font-medium leading-5 text-blue-950 dark:border-blue-900/50 dark:text-blue-100"><span className="mr-2 font-mono text-[10px] text-blue-600 dark:text-blue-300">{String(index + 1).padStart(2, "0")}.</span>{idea}</th><td className="border-b border-blue-100 px-4 py-4 leading-5 text-slate-700 dark:border-blue-900/50 dark:text-slate-300">{reason}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function InformationArchitectureSection() {
  return <section id="information-architecture" className="scroll-mt-8">
    <SectionTitle index="11" eyebrow="Application structure" title="Information Architecture" />
    <p className="-mt-3 mb-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">The Information Architecture defines the structure and navigation of the Document Keeper application, helping users easily navigate between document storage, search, upload and settings.</p>
    <InformationArchitectureFlow />
  </section>;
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
            <h1 className="text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-6xl">Document Keeper<span className="text-blue-600">.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">A dedicated project case study. The product description and implementation details will be filled in from the source code.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-border/70 bg-muted/50 px-3 py-1.5 text-xs text-foreground/80">Project case study</span>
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
            <a href="#overview" className="mt-8 inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Explore the case study <ArrowDown size={14} /></a>
          </div>
          <div className="glass-panel relative min-h-[430px] min-w-0 overflow-hidden rounded-[2rem] px-5 py-10 sm:min-h-[520px]">
            <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "linear-gradient(rgba(100,116,139,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.16) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            <PhoneShowcase />
          </div>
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
              <p className="-mt-3 mb-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">Document Keeper explores a centralized document management experience that helps users:</p>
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

            <section id="design-process" className="scroll-mt-8">
              <SectionTitle index="04" eyebrow="Design approach" title="Design Process" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {designSteps.map(({ title, icon: Icon, items }, index) => <BlurFade key={title} inView delay={index * 0.07} yOffset={8} className="h-full">
                  <article className="group h-full rounded-3xl border border-blue-500/15 bg-blue-500/[0.045] p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-500/[0.075] hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-blue-500/15 bg-background/80 text-blue-700 transition-transform duration-300 group-hover:scale-105 dark:text-blue-300 motion-reduce:transform-none motion-reduce:transition-none"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                      <div><p className="font-mono text-[10px] font-medium tracking-[0.16em] text-blue-700/70 dark:text-blue-300/70">0{index + 1}</p><h3 className="text-sm font-semibold text-foreground">{title}</h3></div>
                    </div>
                    <ul className="mt-5 space-y-2 border-t border-blue-500/10 pt-4">
                      {items.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><span className="mt-2 size-1 shrink-0 rounded-full bg-blue-500/70" aria-hidden="true" />{item}</li>)}
                    </ul>
                  </article>
                </BlurFade>)}
              </div>
            </section>

            <section id="secondary-research" className="scroll-mt-8">
              <SectionTitle index="05" eyebrow="Competitor analysis" title="Secondary Research" />
              <div className="mb-9 rounded-3xl border border-blue-200 bg-blue-50/80 p-5 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-blue-800 shadow-sm dark:bg-blue-950 dark:text-blue-200"><Search size={18} aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-sm font-semibold text-blue-950 dark:text-blue-100">Research Objective</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 dark:text-slate-300">To understand how existing document management applications help users store, organize, find, and access important documents, and to identify opportunities for improving the overall experience.</p>
                  </div>
                </div>
              </div>

              <div>
                <ResearchSubheading icon={FolderOpen} title="Competitors Analysed" />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {competitors.map(({ name, icon: Icon, points }, index) => <BlurFade key={name} inView delay={index * 0.06} yOffset={7} className="h-full">
                    <article className="group h-full rounded-3xl border border-blue-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/20 dark:hover:border-blue-800 sm:p-6">
                      <div className="flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-800 transition-transform duration-300 group-hover:scale-105 dark:bg-blue-900/60 dark:text-blue-200 motion-reduce:transform-none motion-reduce:transition-none"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
                        <div><p className="font-mono text-[10px] font-medium tracking-[0.16em] text-blue-700/70 dark:text-blue-300/70">0{index + 1}</p><h4 className="text-sm font-semibold leading-5 text-blue-950 dark:text-blue-100">{name}</h4></div>
                      </div>
                      <ul className="mt-5 space-y-3">
                        {points.map((point) => <li key={point} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300"><span className="mt-2 size-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />{point}</li>)}
                      </ul>
                    </article>
                  </BlurFade>)}
                </div>
              </div>

              <div className="mt-10">
                <ResearchSubheading icon={FileSearch} title="Feature Comparison" />
                <div className="overflow-x-auto rounded-2xl border border-blue-200 dark:border-blue-900/70" role="region" aria-label="Competitor feature comparison" tabIndex={0}>
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead className="bg-blue-100/80 text-blue-950 dark:bg-blue-950/70 dark:text-blue-100">
                      <tr>{["Feature", "DigiLocker", "Document Organizer", "iSafe"].map((heading) => <th key={heading} scope="col" className="border-b border-r border-blue-200 px-4 py-3 font-semibold last:border-r-0 dark:border-blue-900/70">{heading}</th>)}</tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map(([feature, ...values]) => { const FeatureIcon = comparisonIcons[feature]; return <tr key={feature} className="bg-white transition-colors hover:bg-blue-50/70 dark:bg-background dark:hover:bg-blue-950/25">
                        <th scope="row" className="border-b border-r border-blue-100 px-4 py-3 font-medium text-blue-950 dark:border-blue-900/50 dark:text-blue-100"><span className="flex items-center gap-2"><FeatureIcon size={14} className="shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />{feature}</span></th>
                        {values.map((value, index) => <td key={`${feature}-${index}`} className="border-b border-r border-blue-100 px-4 py-3 text-slate-700 last:border-r-0 dark:border-blue-900/50 dark:text-slate-300">{value}</td>)}
                      </tr>; })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-10 grid gap-4 lg:grid-cols-2">
                <ResearchListCard icon={Lightbulb} title="Key Findings" items={researchFindings} />
                <ResearchListCard icon={Target} title="Opportunities to Explore" items={researchOpportunities} />
              </div>
            </section>

            <section id="primary-research" className="scroll-mt-8">
              <SectionTitle index="06" eyebrow="User interviews" title="Primary Research" />
              <div>
                <ResearchSubheading icon={MessagesSquare} title="User Interview" />
                <div className="mb-10 rounded-3xl border border-blue-200 bg-blue-50/80 p-5 dark:border-blue-900/70 dark:bg-blue-950/25 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-blue-800 shadow-sm dark:bg-blue-950 dark:text-blue-200"><Search size={18} aria-hidden="true" /></span>
                    <div>
                      <h4 className="text-sm font-semibold text-blue-950 dark:text-blue-100">Research Objective</h4>
                      <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 dark:text-slate-300">Understand how users currently store, organize and access their digital documents, including the types of documents they keep, their preferred upload methods and the challenges they face.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <ResearchSubheading icon={UsersRound} title="Target Audience" />
                <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {targetAudiences.map(({ title, icon: Icon }, index) => <BlurFade key={title} inView delay={index * 0.06} yOffset={7} className="h-full">
                    <article className="group flex h-full min-h-36 flex-col items-center justify-center gap-3 rounded-3xl border border-blue-200 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/20 dark:hover:border-blue-800">
                      <span className="grid size-16 place-items-center rounded-full bg-blue-100 text-blue-800 transition-transform duration-300 group-hover:scale-105 dark:bg-blue-900/60 dark:text-blue-200 motion-reduce:transform-none motion-reduce:transition-none"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                      <h4 className="text-sm font-semibold text-blue-950 dark:text-blue-100">{title}</h4>
                    </article>
                  </BlurFade>)}
                </div>
              </div>

              <div>
                <ResearchSubheading icon={MessagesSquare} title="Interview Questions" />
                <ol className="grid gap-3 sm:grid-cols-2">
                  {interviewQuestions.map((question, index) => <BlurFade key={question} inView delay={index * 0.025} yOffset={6} className="h-full">
                    <li className="flex h-full min-h-24 items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm motion-reduce:transition-none dark:border-blue-900/70 dark:bg-blue-950/20 dark:hover:bg-blue-950/40 sm:p-5">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white font-mono text-[10px] font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-200">{String(index + 1).padStart(2, "0")}</span>
                      <p className="text-xs leading-6 text-slate-800 dark:text-slate-200">{question}</p>
                    </li>
                  </BlurFade>)}
                </ol>
              </div>

              <div className="mt-10">
                <ResearchSubheading icon={Lightbulb} title="Key Findings" />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {primaryFindings.map((finding, index) => <PrimaryFindingCard key={finding.title} {...finding} index={index} />)}
                </div>
              </div>
            </section>

            <section id="personas" className="scroll-mt-8">
              <SectionTitle index="07" eyebrow="User profiles" title="User Persona" />
              {personas.map((persona, index) => <PersonaLayout key={persona.type} persona={persona} index={index} />)}
            </section>

            <section id="empathy-mapping" className="scroll-mt-8">
              <SectionTitle index="08" eyebrow="User understanding" title="Empathy Mapping" />
              {empathyMaps.map((map, index) => <EmpathyMapLayout key={map.persona} map={map} index={index} />)}
            </section>

            <section id="user-journey-mapping" className="scroll-mt-8">
              <SectionTitle index="09" eyebrow="Experience mapping" title="User Journey Mapping" />
              {userJourneys.map((journey, index) => <UserJourneyLayout key={journey.persona} journey={journey} index={index} />)}
            </section>

            <ExtractingPainPoints />

            <InformationArchitectureSection />

            <section id="workflow" className="scroll-mt-8"><SectionTitle index="12" eyebrow="App navigation" title="User Flow" /><DocumentKeeperUserFlow /></section>

            <section id="task-flow" className="scroll-mt-8"><SectionTitle index="13" eyebrow="Task journeys" title="Task Flow" /><DocumentKeeperTaskFlow /></section>

            <section id="design-system" className="scroll-mt-8"><SectionTitle index="14" eyebrow="Visual language" title="Design System" /><DocumentKeeperDesignSystem /></section>

            <section id="wireframe" className="scroll-mt-8"><SectionTitle index="15" eyebrow="Screen architecture" title="Wireframe" /><DocumentKeeperWireframe /></section>

            <section id="visual-design" className="scroll-mt-8"><SectionTitle index="16" eyebrow="Annotated screens" title="Visual Design" /><DocumentKeeperVisualDesign /></section>

            <section id="high-fidelity-ui" className="scroll-mt-8"><SectionTitle index="17" eyebrow="Complete app showcase" title="High Fidelity UI" /><DocumentKeeperHighFidelityUI /></section>

            <ThankYouSection />
          </div>
        </div>

        <footer className="border-t border-border/70 py-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Document Keeper <span className="px-2 text-blue-600 dark:text-blue-400">/</span> Case study</footer>
      </div>
    </main>
  );
}

function ThankYouSection() {
  return (
    <section id="thank-you" className="scroll-mt-8">
      <SectionTitle index="18" eyebrow="Closing note" title="Thank You" />
      <BlurFade inView yOffset={8}>
        <div className="dk-inter flex flex-col items-center justify-center rounded-3xl border border-blue-200/90 bg-[#FFFFFF] px-6 py-14 text-center shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60 sm:px-10 sm:py-20">
          <div className="mb-7 grid size-24 place-items-center rounded-full bg-[#F2FAE6] ring-1 ring-[#70B900]/20 sm:size-28" aria-hidden="true">
            <svg viewBox="0 0 96 96" className="size-16 sm:size-20" fill="none">
              <circle cx="48" cy="48" r="36" fill="#FFFFFF" stroke="#70B900" strokeWidth="2.5" />
              <circle cx="36" cy="41" r="3.2" fill="#070707" />
              <circle cx="60" cy="41" r="3.2" fill="#070707" />
              <path
                d="M34 55c3.5 6 8.5 9 14 9s10.5-3 14-9"
                stroke="#70B900"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M75 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z"
                fill="#70B900"
              />
              <path
                d="M19 67l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5 1.5-3.5Z"
                fill="#8BC34A"
              />
            </svg>
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-[#070707] sm:text-4xl">
            Thank you for your time <span className="text-[#70B900]">:)</span>
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#333333] sm:text-base">
            Feel free to provide your valuable suggestion and comment 💚
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.figma.com/design/3wK8doj4lOKzdRUwQzSNT1/Project-1?node-id=0-1&p=f&t=PdHxcrJ8FKtatoZl-0"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50/70 px-5 text-sm font-medium text-[#070707] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#70B900]/50 hover:bg-[#F2FAE6]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]"
            >
              <Image src="/images/tools/figma.svg" alt="" aria-hidden="true" width={16} height={16} className="size-4 shrink-0 object-contain" />
              <span>View Figma Design</span>
              <ArrowUpRight size={14} className="text-[#70B900] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="https://app.notion.com/p/Secondary-Research-3e22a9350835801d8c53ef28ee8695e2"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50/70 px-5 text-sm font-medium text-[#070707] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#70B900]/50 hover:bg-[#F2FAE6]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]"
            >
              <Image src="/images/tools/notion.svg" alt="" aria-hidden="true" width={16} height={16} className="size-4 shrink-0 object-contain" />
              <span>View Secondary Research</span>
              <ArrowUpRight size={14} className="text-[#70B900] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#70B900]/35 bg-[#F2FAE6] px-5 text-sm font-medium text-[#4B7E00] transition-colors hover:bg-[#E7F5D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to projects
            </Link>
            <a
              href="#overview"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#333333] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70B900]"
            >
              Back to top
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
