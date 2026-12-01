"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  BatteryFull,
  Camera,
  ChevronRight,
  Folder,
  Home,
  Pencil,
  Plus,
  RotateCw,
  Settings,
  Share,
  Trash2,
  Upload,
  User,
  Wifi,
} from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { WhatsAppGlyph } from "@/components/document-keeper-design-system";

type AnnotationSide = "left" | "right";

type ScreenAnnotation = {
  id: string;
  side: AnnotationSide;
  title: string;
  description: string;
  labelTopPct: number;
  anchorXPct: number;
  anchorYPct: number;
  targetXPct: number;
  targetYPct: number;
};

type VisualDesignScreen = {
  id: string;
  stepLabel: string;
  screenTitle: string;
  renderScreen: () => ReactNode;
  annotations: ScreenAnnotation[];
};

function MobileDeviceMockup({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-[224px] rounded-[2.2rem] border border-zinc-400 bg-zinc-900 p-[6px] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] lg:w-[238px]">
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.8rem] border border-zinc-200 bg-white">
        {children}
        <div
          className="pointer-events-none absolute left-1/2 top-1.5 z-20 h-3.5 w-[32%] -translate-x-1/2 rounded-full bg-black"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function ScreenStatusBar() {
  return (
    <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[7px] font-semibold text-[#070707]">
      <span>9:41</span>
      <div className="flex items-center gap-1" aria-hidden="true">
        <Wifi size={8} strokeWidth={2.2} />
        <BatteryFull size={9} strokeWidth={2} />
      </div>
    </div>
  );
}

function ScreenHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-3.5 pb-2 pt-2">
      <span className="grid size-6 place-items-center rounded-lg border border-[#E2E4E8] bg-white text-[#070707]">
        <ArrowLeft size={11} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="text-[10.5px] font-semibold tracking-tight text-[#070707]">{title}</span>
      <span className="size-6" aria-hidden="true" />
    </div>
  );
}

function PdfBottomNav({ active = "none" }: { active?: "Home" | "Upload" | "Settings" | "none" }) {
  const items = [
    { key: "Home" as const, icon: Home, label: "Home" },
    { key: "Upload" as const, icon: Upload, label: "Upload" },
    { key: "Settings" as const, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="mt-auto grid grid-cols-3 border-t border-[#E5E7EB] bg-[#FAFAFA] px-2 py-2">
      {items.map(({ key, icon: Icon, label }) => {
        const isActive = active === key;
        return (
          <div
            key={key}
            className={`flex flex-col items-center gap-0.5 ${
              isActive ? "text-[#0F4C96]" : "text-[#070707]"
            }`}
          >
            <Icon size={13} strokeWidth={isActive ? 2.1 : 1.75} aria-hidden="true" />
            <span className={`text-[7px] ${isActive ? "font-semibold" : "font-medium"}`}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function UploadDocumentPdfScreen() {
  const methods = [
    {
      title: "Take a Photo",
      desc: "Capture a document using your camera.",
      icon: <Camera size={14} strokeWidth={1.9} className="text-[#0F4C96]" aria-hidden="true" />,
    },
    {
      title: "Browse Files",
      desc: "Choose PDFs and images from your device.",
      icon: <Folder size={14} strokeWidth={1.9} className="text-[#0F4C96]" aria-hidden="true" />,
    },
    {
      title: "Import from Watsapp",
      desc: "Import documents shared through watsapp.",
      icon: <span className="scale-85 text-[#0F4C96]"><WhatsAppGlyph /></span>,
    },
  ];

  return (
    <div className="dk-inter flex h-full w-full flex-col bg-[#F7F7F8] text-[#070707]">
      <ScreenStatusBar />
      <ScreenHeader title="Upload document" />

      <div className="space-y-3 px-3.5 pt-2">
        <p className="text-[8.5px] leading-3.5 text-[#252525]">
          Upload your documents with ease.
          <br />
          Choose your preferred method to add files securely.
        </p>

        <div className="space-y-2.5 pt-1">
          {methods.map((method) => (
            <div
              key={method.title}
              className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <span className="grid size-6 shrink-0 place-items-center">{method.icon}</span>
              <div className="min-w-0">
                <p className="text-[9.5px] font-medium text-[#070707]">{method.title}</p>
                <p className="mt-0.5 text-[7.5px] leading-3 text-[#6E6E6F]">{method.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PdfBottomNav active="Upload" />
    </div>
  );
}

function CategoryListPdfScreen() {
  const docs = ["Aadhar Card", "PAN Card", "Voter ID", "Driving Licence", "Passport"];

  return (
    <div className="dk-inter flex h-full w-full flex-col bg-[#F7F7F8] text-[#070707]">
      <ScreenStatusBar />
      <ScreenHeader title="Category List" />

      <div className="px-3.5 pt-1">
        <div className="flex items-center gap-2.5 pb-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#E3EDF9] text-[8px] font-semibold text-[#0F4C96]">
            ID
          </span>
          <div>
            <p className="text-[10px] font-semibold leading-tight text-[#070707]">Identity</p>
            <p className="text-[7.5px] text-[#6E6E6F]">4 documents</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {docs.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-6 place-items-center rounded-md bg-[#E3EDF9] text-[7.5px] font-semibold text-[#0F4C96]">
                  ID
                </span>
                <span className="text-[9px] font-normal text-[#070707]">{item}</span>
              </div>
              <ChevronRight size={10} className="text-[#6E6E6F]" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E4E8] bg-white py-2 text-[9px] font-medium text-[#0F4C96] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <Plus size={11} strokeWidth={2} aria-hidden="true" />
          <span>Add document type</span>
        </div>
      </div>

      <PdfBottomNav />
    </div>
  );
}

function ViewDocumentPdfScreen() {
  return (
    <div className="dk-inter flex h-full w-full flex-col bg-[#F7F7F8] text-[#070707]">
      <ScreenStatusBar />
      <ScreenHeader title="View document" />

      <div className="space-y-2 px-3.5 pt-0.5">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.12)]">
          <div className="flex items-start justify-between gap-2 pb-1">
            <div>
              <p className="text-[6.5px] font-bold text-[#1E3A5F]">भारत सरकार</p>
              <p className="text-[5.5px] font-semibold tracking-wide text-[#334155]">GOVERNMENT OF INDIA</p>
            </div>
            <div className="text-right">
              <p className="text-[5px] font-semibold text-[#1E3A5F]">भारतीय विशिष्ट पहचान प्राधिकरण</p>
              <p className="text-[5px] font-bold text-[#334155]">UIDAI</p>
            </div>
          </div>

          <div className="flex items-start gap-2 pt-0.5">
            <div className="relative grid h-13 w-10 shrink-0 place-items-center rounded bg-[#E2E8F0] text-[#475569]">
              <User size={18} aria-hidden="true" />
              <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full bg-[#B45309] text-white ring-1 ring-white">
                <BadgeCheck size={10} aria-hidden="true" />
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-0.5 text-[6px] leading-tight text-[#1E293B]">
              <p className="text-[7px] font-bold text-[#0F172A]">कबीर शर्मा</p>
              <p className="text-[7.5px] font-bold text-[#1E3A5F]">Kabir Sharma</p>
              <p>जन्म तिथि / DOB: 14/08/1996</p>
              <p>लिंग / Gender: पुरुष / MALE</p>
              <div className="mt-1 rounded bg-[#F1F5F9] px-1.5 py-0.5">
                <p className="text-[4.8px] text-[#475569]">VID (आभासी पहचान):</p>
                <p className="font-mono text-[6px] font-bold tracking-tight text-[#0F172A]">
                  9182 3746 5109 2837
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center text-[7px] text-[#6E6E6F]">
          <span>2 pages &nbsp;&nbsp; 1.5 MB</span>
          <RotateCw size={10} className="absolute right-0 text-[#6E6E6F]" aria-hidden="true" />
        </div>

        <div className="space-y-0.5">
          <p className="text-[8px] font-medium text-[#070707]">Category</p>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F2F2F3] px-2.5 py-1.5 text-[8.5px] text-[#252525]">
            Identity
          </div>
        </div>

        <div className="space-y-0.5">
          <p className="text-[8px] font-medium text-[#070707]">Document Name</p>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F2F2F3] px-2.5 py-1.5 text-[8.5px] text-[#252525]">
            Aadhar card
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 pt-0.5">
          {[
            { label: "Edit", icon: Pencil },
            { label: "Share", icon: Share },
            { label: "Delete", icon: Trash2 },
          ].map(({ label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <span className="grid size-6.5 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F4C96]">
                <Icon size={11} strokeWidth={1.85} aria-hidden="true" />
              </span>
              <span className="text-[7px] text-[#333333]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <PdfBottomNav />
    </div>
  );
}

const VISUAL_DESIGN_SCREENS: VisualDesignScreen[] = [
  {
    id: "home",
    stepLabel: "Screen 01",
    screenTitle: "Home Dashboard",
    renderScreen: () => (
      <Image
        src="/images/document-keeper-home.png"
        alt="Document Keeper Home Dashboard Screen"
        fill
        sizes="(max-width: 768px) 224px, 238px"
        className="object-cover"
      />
    ),
    annotations: [
      {
        id: "home-header",
        side: "left",
        title: "Header",
        description: "Branded \"Document Keeper\" title with \"Everything in one place\" subtitle.",
        labelTopPct: 6,
        anchorXPct: 29,
        anchorYPct: 10,
        targetXPct: 41,
        targetYPct: 10,
      },
      {
        id: "home-profile",
        side: "left",
        title: "Profile Switcher",
        description: "\"My Documents\" dropdown switches cleanly between personal and family workspaces.",
        labelTopPct: 22,
        anchorXPct: 29,
        anchorYPct: 24,
        targetXPct: 47,
        targetYPct: 18,
      },
      {
        id: "home-search",
        side: "left",
        title: "Search",
        description: "\"Search all documents\" input provides instant lookup across stored records.",
        labelTopPct: 38,
        anchorXPct: 29,
        anchorYPct: 40,
        targetXPct: 41,
        targetYPct: 25,
      },
      {
        id: "home-recent",
        side: "left",
        title: "Document Cards",
        description: "Recently viewed rows show Aadhar card and Passbook with category and date.",
        labelTopPct: 72,
        anchorXPct: 29,
        anchorYPct: 76,
        targetXPct: 43,
        targetYPct: 77,
      },
      {
        id: "home-categories",
        side: "right",
        title: "Document Categories",
        description: "2×2 grid organizes Identity, Education, Finance, and Medical with tinted badges.",
        labelTopPct: 38,
        anchorXPct: 71,
        anchorYPct: 42,
        targetXPct: 60,
        targetYPct: 46,
      },
      {
        id: "home-links",
        side: "right",
        title: "Section Links",
        description: "\"See all →\" and \"All →\" triggers open full category and history lists.",
        labelTopPct: 60,
        anchorXPct: 71,
        anchorYPct: 64,
        targetXPct: 62,
        targetYPct: 70,
      },
      {
        id: "home-nav",
        side: "right",
        title: "Navigation Bar",
        description: "Three-tab footer (Home, Upload, Settings) highlights the active Home tab.",
        labelTopPct: 84,
        anchorXPct: 71,
        anchorYPct: 90,
        targetXPct: 59,
        targetYPct: 93,
      },
    ],
  },
  {
    id: "upload",
    stepLabel: "Screen 02",
    screenTitle: "Upload Document",
    renderScreen: () => <UploadDocumentPdfScreen />,
    annotations: [
      {
        id: "upload-back",
        side: "left",
        title: "Back Navigation",
        description: "Framed back-arrow button returns directly to the Home dashboard.",
        labelTopPct: 8,
        anchorXPct: 29,
        anchorYPct: 11,
        targetXPct: 38,
        targetYPct: 11,
      },
      {
        id: "upload-camera",
        side: "left",
        title: "Take a Photo",
        description: "Camera capture option lets users scan physical documents on the go.",
        labelTopPct: 28,
        anchorXPct: 29,
        anchorYPct: 31,
        targetXPct: 42,
        targetYPct: 32,
      },
      {
        id: "upload-whatsapp",
        side: "left",
        title: "WhatsApp Import",
        description: "Direct import option captures documents received through WhatsApp chats.",
        labelTopPct: 58,
        anchorXPct: 29,
        anchorYPct: 61,
        targetXPct: 42,
        targetYPct: 57,
      },
      {
        id: "upload-header",
        side: "right",
        title: "Header",
        description: "Centered \"Upload document\" title with clear helper instructions underneath.",
        labelTopPct: 12,
        anchorXPct: 71,
        anchorYPct: 15,
        targetXPct: 56,
        targetYPct: 11,
      },
      {
        id: "upload-files",
        side: "right",
        title: "Browse Files",
        description: "Allows selecting stored PDFs and images directly from local device folders.",
        labelTopPct: 41,
        anchorXPct: 71,
        anchorYPct: 45,
        targetXPct: 60,
        targetYPct: 45,
      },
      {
        id: "upload-nav",
        side: "right",
        title: "Navigation Bar",
        description: "Highlights the active Upload tab in primary blue (#0F4C96).",
        labelTopPct: 84,
        anchorXPct: 71,
        anchorYPct: 90,
        targetXPct: 50,
        targetYPct: 93,
      },
    ],
  },
  {
    id: "category-list",
    stepLabel: "Screen 03",
    screenTitle: "Category List",
    renderScreen: () => <CategoryListPdfScreen />,
    annotations: [
      {
        id: "cat-back",
        side: "left",
        title: "Back Navigation",
        description: "Framed back button returns users cleanly to the category overview.",
        labelTopPct: 8,
        anchorXPct: 29,
        anchorYPct: 11,
        targetXPct: 38,
        targetYPct: 11,
      },
      {
        id: "cat-summary",
        side: "left",
        title: "Category Header",
        description: "Shows the tinted ID badge, \"Identity\" title, and \"4 documents\" count.",
        labelTopPct: 24,
        anchorXPct: 29,
        anchorYPct: 28,
        targetXPct: 43,
        targetYPct: 20,
      },
      {
        id: "cat-add",
        side: "left",
        title: "Add Document Type",
        description: "Secondary button lets users add custom document types under Identity.",
        labelTopPct: 68,
        anchorXPct: 29,
        anchorYPct: 72,
        targetXPct: 45,
        targetYPct: 72,
      },
      {
        id: "cat-title",
        side: "right",
        title: "Header",
        description: "Centered \"Category List\" title anchors the user within the selected folder.",
        labelTopPct: 8,
        anchorXPct: 71,
        anchorYPct: 11,
        targetXPct: 56,
        targetYPct: 11,
      },
      {
        id: "cat-cards",
        side: "right",
        title: "Document Cards",
        description: "Lists Aadhar Card, PAN Card, Voter ID, Driving Licence, and Passport rows.",
        labelTopPct: 40,
        anchorXPct: 71,
        anchorYPct: 44,
        targetXPct: 61,
        targetYPct: 44,
      },
      {
        id: "cat-nav",
        side: "right",
        title: "Navigation Bar",
        description: "Consistent three-tab footer keeps Home, Upload, and Settings accessible.",
        labelTopPct: 84,
        anchorXPct: 71,
        anchorYPct: 90,
        targetXPct: 59,
        targetYPct: 93,
      },
    ],
  },
  {
    id: "view-document",
    stepLabel: "Screen 04",
    screenTitle: "View Document",
    renderScreen: () => <ViewDocumentPdfScreen />,
    annotations: [
      {
        id: "view-preview",
        side: "left",
        title: "Document Preview",
        description: "Displays the Aadhaar card with Government of India header, portrait, and verified badge.",
        labelTopPct: 18,
        anchorXPct: 29,
        anchorYPct: 22,
        targetXPct: 42,
        targetYPct: 26,
      },
      {
        id: "view-fields",
        side: "left",
        title: "Metadata Fields",
        description: "Read-only Category (Identity) and Document Name (Aadhar card) inputs.",
        labelTopPct: 52,
        anchorXPct: 29,
        anchorYPct: 56,
        targetXPct: 41,
        targetYPct: 59,
      },
      {
        id: "view-actions",
        side: "left",
        title: "Document Actions",
        description: "Quick Edit, Share, and Delete icon buttons for managing the stored file.",
        labelTopPct: 74,
        anchorXPct: 29,
        anchorYPct: 78,
        targetXPct: 44,
        targetYPct: 77,
      },
      {
        id: "view-header",
        side: "right",
        title: "Header",
        description: "Back button and \"View document\" title frame the document detail view.",
        labelTopPct: 8,
        anchorXPct: 71,
        anchorYPct: 11,
        targetXPct: 56,
        targetYPct: 11,
      },
      {
        id: "view-vid",
        side: "right",
        title: "VID & Rotate Control",
        description: "Shows the 16-digit VID, file info (2 pages · 1.5 MB), and rotate button.",
        labelTopPct: 38,
        anchorXPct: 71,
        anchorYPct: 42,
        targetXPct: 62,
        targetYPct: 42,
      },
      {
        id: "view-nav",
        side: "right",
        title: "Navigation Bar",
        description: "Bottom navigation keeps Home, Upload, and Settings reachable from previews.",
        labelTopPct: 84,
        anchorXPct: 71,
        anchorYPct: 90,
        targetXPct: 59,
        targetYPct: 93,
      },
    ],
  },
];

function AnnotationLabel({ annotation }: { annotation: ScreenAnnotation }) {
  const isLeft = annotation.side === "left";

  return (
    <div
      style={{ top: `${annotation.labelTopPct}%` }}
      className={`dk-inter absolute z-30 max-w-[190px] ${
        isLeft ? "left-0 pr-3 text-right" : "right-0 pl-3 text-left"
      }`}
    >
      <h4 className="text-[12px] font-bold leading-4 text-[#70B900]">{annotation.title}</h4>
      <p className="mt-1 text-[11px] leading-[15px] text-[#333333]">{annotation.description}</p>
    </div>
  );
}

function AnnotatedScreenPresentation({ config }: { config: VisualDesignScreen }) {
  const leftAnnotations = config.annotations.filter((item) => item.side === "left");
  const rightAnnotations = config.annotations.filter((item) => item.side === "right");

  return (
    <BlurFade inView yOffset={8}>
      <article className="dk-inter py-8 first:pt-2 last:pb-2">
        <div className="mb-6 flex items-center justify-center gap-2 text-center">
          <span className="inline-block size-2 rounded-full bg-[#70B900]" aria-hidden="true" />
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#333333]">
            {config.stepLabel} <span className="text-[#70B900]">/</span> {config.screenTitle}
          </p>
        </div>

        {/* Desktop & Tablet: Centered mobile device mockup with left & right SVG-connected annotations */}
        <div className="relative mx-auto hidden h-[520px] w-full max-w-[732px] md:block">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            {config.annotations.map((ann) => {
              const elbowX =
                ann.side === "left"
                  ? Math.min(ann.anchorXPct + 4, ann.targetXPct - 2)
                  : Math.max(ann.anchorXPct - 4, ann.targetXPct + 2);
              const points = `${ann.anchorXPct},${ann.anchorYPct} ${elbowX},${ann.anchorYPct} ${ann.targetXPct},${ann.targetYPct}`;

              return (
                <polyline
                  key={ann.id}
                  points={points}
                  fill="none"
                  stroke="#8BC34A"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
            {config.annotations.map((ann) => (
              <span key={ann.id}>
                <span
                  style={{ left: `${ann.anchorXPct}%`, top: `${ann.anchorYPct}%` }}
                  className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#70B900]"
                />
                <span
                  style={{ left: `${ann.targetXPct}%`, top: `${ann.targetYPct}%` }}
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#70B900] shadow-xs"
                />
              </span>
            ))}
          </div>

          <div className="relative z-10 grid h-full grid-cols-[minmax(0,1fr)_224px_minmax(0,1fr)] items-center lg:grid-cols-[minmax(0,1fr)_238px_minmax(0,1fr)]">
            <div className="relative h-full">
              {leftAnnotations.map((ann) => (
                <AnnotationLabel key={ann.id} annotation={ann} />
              ))}
            </div>

            <div className="flex justify-center">
              <MobileDeviceMockup>{config.renderScreen()}</MobileDeviceMockup>
            </div>

            <div className="relative h-full">
              {rightAnnotations.map((ann) => (
                <AnnotationLabel key={ann.id} annotation={ann} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Mockup screen first, annotations stacked cleanly below */}
        <div className="flex flex-col items-center gap-6 md:hidden">
          <MobileDeviceMockup>{config.renderScreen()}</MobileDeviceMockup>

          <div className="grid w-full gap-3 sm:grid-cols-2">
            {config.annotations.map((ann) => (
              <div key={ann.id} className="flex items-start gap-2.5 px-1 py-1">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#70B900]" aria-hidden="true" />
                <div>
                  <h4 className="text-[12px] font-bold leading-4 text-[#70B900]">{ann.title}</h4>
                  <p className="mt-0.5 text-[11px] leading-4 text-[#333333]">{ann.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </BlurFade>
  );
}

export function DocumentKeeperVisualDesign() {
  return (
    <div className="dk-inter rounded-3xl border border-blue-200/90 bg-[#FFFFFF] px-4 py-8 text-[#333333] shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60 sm:px-8 sm:py-10">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight text-[#070707] sm:text-3xl">
          Visual <span className="text-[#70B900]">Design</span>
        </h3>
        <div className="mx-auto mt-2.5 h-[2px] w-12 rounded-full bg-[#70B900]" aria-hidden="true" />
      </div>

      <div className="divide-y divide-[#EFEFEF]">
        {VISUAL_DESIGN_SCREENS.map((screenConfig) => (
          <AnnotatedScreenPresentation key={screenConfig.id} config={screenConfig} />
        ))}
      </div>
    </div>
  );
}
