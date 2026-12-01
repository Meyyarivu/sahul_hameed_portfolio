"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Delete,
  Download,
  Eye,
  Folder,
  Home,
  IndianRupee,
  Info,
  Lock,
  Mail,
  Plus,
  RotateCw,
  Search,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  SquarePen,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";

type ColorToken = {
  name: string;
  hex: string;
  usage: string;
  bordered?: boolean;
};

const COLOR_TOKENS: ColorToken[] = [
  { name: "Primary Blue", hex: "#0F4C96", usage: "Buttons, active navigation" },
  { name: "Primary Text 1", hex: "#070707", usage: "Titles" },
  { name: "Primary Text 2", hex: "#252525", usage: "Body text" },
  { name: "Secondary Text", hex: "#6E6E6F", usage: "Supporting text, inactive navigation" },
  { name: "App Background", hex: "#F4F4F4", usage: "Screen background", bordered: true },
  { name: "Card Background", hex: "#FAFAFA", usage: "Document cards, bottom navigation", bordered: true },
  { name: "Dividers / Secondary", hex: "#D9D9D9", usage: "Outlines, secondary buttons", bordered: true },
  { name: "Button Text", hex: "#FFFFFF", usage: "CTA text", bordered: true },
  { name: "Secondary Color", hex: "#E3EDF9", usage: "Icon backgrounds", bordered: true },
  { name: "Semantic Color", hex: "#FF2828", usage: "Warning and delete icons" },
];

type TypographyToken = {
  role: string;
  spec: string;
  sample: string;
  sizePx: number;
  lineHeightPx: number;
  weight: 400 | 500 | 600 | 700;
  color: string;
};

const TYPOGRAPHY_TOKENS: TypographyToken[] = [
  {
    role: "App Title",
    spec: "24px / 32px – Bold",
    sample: "Document Keeper",
    sizePx: 24,
    lineHeightPx: 32,
    weight: 700,
    color: "#070707",
  },
  {
    role: "Screen / Section",
    spec: "20px / 24px – Semi Bold",
    sample: "Browse categories",
    sizePx: 20,
    lineHeightPx: 24,
    weight: 600,
    color: "#070707",
  },
  {
    role: "Section 2",
    spec: "20px / 24px – Medium",
    sample: "Recent searches",
    sizePx: 20,
    lineHeightPx: 24,
    weight: 500,
    color: "#070707",
  },
  {
    role: "Content Title / Button Text",
    spec: "16px / 20px – Medium",
    sample: "Save document",
    sizePx: 16,
    lineHeightPx: 20,
    weight: 500,
    color: "#070707",
  },
  {
    role: "Body",
    spec: "16px / 20px – Regular",
    sample: "Aadhar card",
    sizePx: 16,
    lineHeightPx: 20,
    weight: 400,
    color: "#252525",
  },
  {
    role: "Supporting",
    spec: "14px / 20px – Regular",
    sample: "Upload your documents",
    sizePx: 14,
    lineHeightPx: 20,
    weight: 400,
    color: "#6E6E6F",
  },
  {
    role: "Caption / Navigation",
    spec: "12px / 16px – Regular",
    sample: "Home · Identity · 12 may 2026",
    sizePx: 12,
    lineHeightPx: 16,
    weight: 400,
    color: "#6E6E6F",
  },
];

const SPACING_SCALE = [
  { label: "04px", px: 4 },
  { label: "08px", px: 8 },
  { label: "12px", px: 12 },
  { label: "16px", px: 16 },
  { label: "20px", px: 20 },
  { label: "24px", px: 24 },
  { label: "32px", px: 32 },
  { label: "40px", px: 40 },
  { label: "48px", px: 48 },
];

const GRID_SPECS = [
  { label: "Columns", value: "4 Columns" },
  { label: "Margin", value: "16px Margin" },
  { label: "Gutter", value: "20px Gutter" },
  { label: "Screen Width", value: "402px Screen Width" },
  { label: "Column Width", value: "77.5px Column Width" },
];

export function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.35 11.1h-9.17v2.92h5.27c-.24 1.48-1.69 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.1 14.68 3.2 12.18 3.2 7.05 3.2 2.9 7.36 2.9 12.5s4.15 9.3 9.28 9.3c5.36 0 8.92-3.77 8.92-9.08 0-.61-.07-1.08-.15-1.62Z"
      />
    </svg>
  );
}

export function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.76c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.6-2.98-1.62-1.26-.13-2.47.74-3.11.74-.64 0-1.63-.72-2.68-.7-1.38.02-2.65.8-3.36 2.04-1.44 2.49-.37 6.18 1.03 8.2.68.99 1.5 2.1 2.57 2.06 1.03-.04 1.42-.67 2.67-.67 1.24 0 1.6.67 2.68.65 1.11-.02 1.81-1.01 2.49-2 .79-1.15 1.11-2.26 1.13-2.32-.03-.01-2.17-.83-2.2-3.28ZM14.32 6.72c.57-.69.95-1.65.85-2.61-.82.03-1.81.55-2.4 1.23-.53.61-.99 1.59-.86 2.53.91.07 1.84-.46 2.41-1.15Z" />
    </svg>
  );
}

const APP_ICONS: { name: string; render: () => ReactNode }[] = [
  { name: "Home", render: () => <Home size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Add", render: () => <Plus size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Settings", render: () => <Settings size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Back", render: () => <ArrowLeft size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Next", render: () => <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Search", render: () => <Search size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Camera", render: () => <Camera size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Folder", render: () => <Folder size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "WhatsApp", render: () => <WhatsAppGlyph /> },
  { name: "Recent", render: () => <Clock size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Close", render: () => <X size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Chevron", render: () => <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Rotate", render: () => <RotateCw size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Save", render: () => <Download size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Customize", render: () => <SquarePen size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Share", render: () => <Share2 size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Delete", render: () => <Trash2 size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Lock", render: () => <Lock size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Security", render: () => <Shield size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "About", render: () => <Info size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Rupee", render: () => <IndianRupee size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Mail", render: () => <Mail size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Eye", render: () => <Eye size={20} strokeWidth={1.75} aria-hidden="true" /> },
  { name: "Google", render: () => <GoogleGlyph /> },
  { name: "Apple", render: () => <AppleGlyph /> },
];

type NavTab = "Home" | "Upload" | "Settings" | "none";

const NAV_ITEMS: { key: Exclude<NavTab, "none">; label: string; icon: typeof Home }[] = [
  { key: "Home", label: "Home", icon: Home },
  { key: "Upload", label: "Upload", icon: Upload },
  { key: "Settings", label: "Settings", icon: Settings },
];

const COMPACT_DOC_LIST = [
  { code: "ID", title: "Aadhar Card" },
  { code: "ED", title: "Aadhar Card" },
  { code: "₹", title: "Aadhar Card" },
  { code: "ME", title: "Aadhar Card" },
];

const DETAILED_DOC_LIST = [
  { code: "ID", title: "Aadhar card", category: "Identity", date: "12 may 2026" },
  { code: "ED", title: "Aadhar card", category: "Education", date: "12 may 2026" },
  { code: "₹", title: "Aadhar card", category: "Finance", date: "12 may 2026" },
];

function CategoryPanel({
  number,
  title,
  subtitle,
  children,
  className = "",
  delay = 0,
}: {
  number: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <BlurFade inView delay={delay} yOffset={8} className={`h-full ${className}`}>
      <article className="dk-inter flex h-full min-w-0 flex-col rounded-3xl border border-blue-200/90 bg-white p-5 text-[#252525] shadow-sm shadow-blue-950/[0.03] transition-[border-color,box-shadow] duration-300 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/[0.06] sm:p-6">
        <header className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D9D9D9]/70 pb-3.5">
          <h3 className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-blue-950 sm:text-lg">
            <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-md bg-[#E3EDF9] px-1.5 font-mono text-[11px] font-semibold text-[#0F4C96]">
              {number}
            </span>
            <span>{title}</span>
          </h3>
          {subtitle && <span className="text-xs font-medium text-[#6E6E6F]">{subtitle}</span>}
        </header>
        <div className="min-w-0 flex-1">{children}</div>
      </article>
    </BlurFade>
  );
}

export function DocumentKeeperAppIcon({ size = 48 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="grid shrink-0 place-items-center rounded-[12px] bg-[#0F4C96] shadow-sm shadow-[#0F4C96]/25"
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="size-[62%]" fill="none">
        <path
          d="M9 5.5h11.5L27 12v18.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-23a2 2 0 0 1 2-2Z"
          fill="#FFFFFF"
        />
        <path d="M20.5 5.5V12H27l-6.5-6.5Z" fill="#B9D2F2" />
        <path
          d="M18 14.2c2.55 1.15 4.5 1.35 4.5 1.35v3.6c0 3.05-1.95 5.3-4.5 6.35-2.55-1.05-4.5-3.3-4.5-6.35v-3.6s1.95-.2 4.5-1.35Z"
          fill="#0F4C96"
        />
        <path
          d="m15.7 19.8 1.55 1.55 3.15-3.2"
          stroke="#FFFFFF"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function DocumentKeeperLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="dk-inter inline-flex items-center gap-2.5">
      <DocumentKeeperAppIcon size={compact ? 36 : 44} />
      <div className="min-w-0 text-left">
        <p className={`font-bold tracking-tight text-[#070707] ${compact ? "text-[15px] leading-5" : "text-[20px] leading-6"}`}>
          Document Keeper
        </p>
        <p className={`font-semibold uppercase tracking-[0.12em] text-[#6E6E6F] ${compact ? "text-[7px]" : "text-[8px]"}`}>
          SECURE DIGITAL ARCHIVING
        </p>
      </div>
    </div>
  );
}

function BottomNavPreview({
  activeTab,
  onSelect,
  interactive = false,
  compact = false,
}: {
  activeTab: NavTab;
  onSelect?: (tab: Exclude<NavTab, "none">) => void;
  interactive?: boolean;
  compact?: boolean;
}) {
  return (
    <nav
      aria-label="Document Keeper bottom navigation preview"
      className={`dk-inter flex w-full max-w-[402px] items-center justify-around rounded-2xl border border-[#D9D9D9] bg-[#FAFAFA] px-2 shadow-xs sm:px-4 ${
        compact ? "h-[74px]" : "h-[88px]"
      }`}
    >
      {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
        const isActive = activeTab === key;
        const color = isActive ? "#0F4C96" : "#595C60";
        const content = (
          <>
            <span
              className={`grid h-8 w-12 place-items-center rounded-full transition-colors duration-200 sm:w-14 ${
                isActive ? "bg-[#E3EDF9]" : "bg-transparent"
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2 : 1.75} style={{ color }} aria-hidden="true" />
            </span>
            <span
              className="text-[12px] leading-[16px]"
              style={{ color, fontWeight: isActive ? 600 : 400 }}
            >
              {label}
            </span>
          </>
        );

        if (interactive && onSelect) {
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              aria-pressed={isActive}
              className="flex min-w-[64px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C96] sm:min-w-[72px]"
            >
              {content}
            </button>
          );
        }

        return (
          <div key={key} className="flex min-w-[64px] flex-col items-center justify-center gap-1 py-1.5 sm:min-w-[72px]">
            {content}
          </div>
        );
      })}
    </nav>
  );
}

function CategoryIconBadge({ code }: { code: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E3EDF9] text-xs font-bold tracking-tight text-[#0F4C96]">
      {code}
    </span>
  );
}

function DocumentListCard({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D9D9D9] bg-[#FAFAFA] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/40 hover:shadow-sm">
      <div className="flex min-w-0 items-center gap-3">
        <CategoryIconBadge code={code} />
        <div className="min-w-0">
          <p className="truncate text-[16px] font-medium leading-[20px] text-[#070707]">{title}</p>
          {subtitle && <p className="mt-0.5 truncate text-[12px] leading-[16px] text-[#6E6E6F]">{subtitle}</p>}
        </div>
      </div>
      <ChevronRight
        size={18}
        className="shrink-0 text-[#6E6E6F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0F4C96]"
        aria-hidden="true"
      />
    </div>
  );
}

function PinScreenPreview({ isError = false }: { isError?: boolean }) {
  const [enteredCount, setEnteredCount] = useState(0);
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  const handleDigit = () => {
    if (isError) return;
    setEnteredCount((prev) => (prev >= 6 ? 1 : prev + 1));
  };

  const handleBackspace = () => {
    if (isError) return;
    setEnteredCount((prev) => Math.max(0, prev - 1));
  };

  const dotCount = isError ? 6 : enteredCount;

  return (
    <div className="dk-inter mx-auto flex w-full max-w-[272px] flex-col items-center rounded-[28px] border border-[#D9D9D9] bg-[#F4F4F4] px-5 py-6 text-center shadow-sm">
      <DocumentKeeperLogo compact />

      <div className="mt-6">
        <h4 className="text-[18px] font-bold leading-[24px] text-[#070707]">Welcome Back!</h4>
        <p className="mt-1 text-[11px] leading-[16px] text-[#6E6E6F]">
          Enter your PIN to access your documents.
        </p>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2.5" aria-label={isError ? "Incorrect PIN dots" : `${dotCount} of 6 PIN digits entered`}>
        {Array.from({ length: 6 }, (_, index) => {
          const filled = index < dotCount;
          return (
            <span
              key={index}
              className={`size-3 rounded-full border transition-all duration-150 ${
                isError
                  ? "border-[#FF2828] bg-[#FF2828]/15"
                  : filled
                    ? "border-[#0F4C96] bg-[#0F4C96]"
                    : "border-[#D9D9D9] bg-white"
              }`}
            />
          );
        })}
      </div>

      <div className="mt-2.5 min-h-[18px]">
        {isError && (
          <p className="text-[11px] font-medium text-[#FF2828]">Incorrect PIN. Please try again.</p>
        )}
      </div>

      <div className="mt-3 grid w-full max-w-[196px] grid-cols-3 gap-x-4 gap-y-2.5">
        {digits.map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={handleDigit}
            disabled={isError}
            className={`grid h-10 place-items-center rounded-full text-[15px] font-semibold text-[#070707] transition-colors ${
              isError ? "cursor-default" : "cursor-pointer hover:bg-[#E3EDF9] active:bg-[#D4E3F6]"
            }`}
          >
            {digit}
          </button>
        ))}
        <span aria-hidden="true" />
        <button
          type="button"
          onClick={handleDigit}
          disabled={isError}
          className={`grid h-10 place-items-center rounded-full text-[15px] font-semibold text-[#070707] transition-colors ${
            isError ? "cursor-default" : "cursor-pointer hover:bg-[#E3EDF9] active:bg-[#D4E3F6]"
          }`}
        >
          0
        </button>
        <button
          type="button"
          onClick={handleBackspace}
          disabled={isError}
          aria-label="Delete PIN digit"
          className={`grid h-10 place-items-center rounded-full text-[#252525] transition-colors ${
            isError ? "cursor-default" : "cursor-pointer hover:bg-[#E3EDF9] active:bg-[#D4E3F6]"
          }`}
        >
          <Delete size={17} aria-hidden="true" />
        </button>
      </div>

      <span className="mt-4 text-[11px] font-medium text-[#0F4C96]">Forgot PIN?</span>
    </div>
  );
}

function ColorsPanel() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex((current) => (current === hex ? null : current)), 1400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <CategoryPanel number="01" title="Colors" subtitle="10 Core & Semantic Tokens">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {COLOR_TOKENS.map((token) => {
          const isCopied = copiedHex === token.hex;
          return (
            <button
              key={token.name}
              type="button"
              onClick={() => void copyHex(token.hex)}
              title={`Copy ${token.hex}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#D9D9D9]/80 bg-[#FAFAFA] p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C96]"
            >
              <div
                className={`relative h-14 w-full rounded-xl transition-transform duration-200 group-hover:scale-[1.01] ${
                  token.bordered ? "border border-[#D9D9D9]" : ""
                }`}
                style={{ backgroundColor: token.hex }}
              >
                <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[9px] font-medium text-[#070707] opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                  {isCopied ? <Check size={10} className="text-[#0F4C96]" /> : <Copy size={10} />}
                  {isCopied ? "Copied" : "Copy"}
                </span>
              </div>
              <div className="mt-2.5 flex-1 space-y-0.5 px-0.5">
                <p className="text-[12px] font-semibold leading-4 text-[#070707]">{token.name}</p>
                <p className="font-mono text-[11px] font-medium text-[#0F4C96]">{token.hex}</p>
                <p className="pt-0.5 text-[10.5px] leading-4 text-[#6E6E6F]">{token.usage}</p>
              </div>
            </button>
          );
        })}
      </div>
    </CategoryPanel>
  );
}

function TypographyPanel() {
  return (
    <CategoryPanel number="02" title="Typography" subtitle="Font Family: Inter" delay={0.03}>
      <div className="divide-y divide-[#D9D9D9]/60">
        {TYPOGRAPHY_TOKENS.map((item) => (
          <div
            key={item.role}
            className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <div className="shrink-0 sm:w-40">
              <p className="text-[11px] font-semibold text-[#0F4C96]">{item.role}</p>
              <p className="text-[11px] text-[#6E6E6F]">{item.spec}</p>
            </div>
            <p
              className="min-w-0 break-words sm:flex-1 sm:text-right"
              style={{
                fontSize: `${item.sizePx}px`,
                lineHeight: `${item.lineHeightPx}px`,
                fontWeight: item.weight,
                color: item.color,
              }}
            >
              {item.sample}
            </p>
          </div>
        ))}
      </div>
    </CategoryPanel>
  );
}

function SpacingPanel() {
  return (
    <CategoryPanel number="03" title="Spacing" subtitle="4px base unit" delay={0.06}>
      <div className="space-y-3">
        {SPACING_SCALE.map((step) => (
          <div
            key={step.label}
            className="group flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-[#F4F4F4]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="w-10 shrink-0 font-mono text-[12px] font-medium text-[#070707]">
                {step.label}
              </span>
              <div className="flex items-center">
                <span
                  className="inline-block h-3 rounded-[3px] bg-[#0F4C96] transition-opacity duration-200 group-hover:opacity-90"
                  style={{ width: `${step.px}px` }}
                  aria-label={`${step.px} pixels`}
                />
              </div>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-[#6E6E6F]">{step.px / 4}×</span>
          </div>
        ))}
      </div>
    </CategoryPanel>
  );
}

function GridPanel() {
  return (
    <CategoryPanel number="04" title="Grid" subtitle="Mobile 4-Column Layout" delay={0.03}>
      <div className="flex flex-col items-center gap-5">
        <div className="flex w-full max-w-[260px] flex-col items-center">
          <div
            className="grid h-[180px] w-full grid-cols-4 rounded-2xl border border-[#D9D9D9] bg-[#FAFAFA] py-3 shadow-xs"
            style={{
              paddingLeft: "3.98%",
              paddingRight: "3.98%",
              columnGap: "4.975%",
            }}
            role="img"
            aria-label="4-column mobile grid with 16px margins, 20px gutters, and 77.5px columns across a 402px screen width"
          >
            {[1, 2, 3, 4].map((col) => (
              <div
                key={col}
                className="grid h-full place-items-center rounded-md border border-[#0F4C96]/15 bg-[#E3EDF9] text-[12px] font-semibold text-[#0F4C96]"
              >
                {col}
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-center text-[11px] font-medium text-[#6E6E6F]">
            Stretch columns · fixed margins and gutters
          </p>
        </div>

        <dl className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {GRID_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#D9D9D9]/70 bg-[#FAFAFA] px-3 py-2"
            >
              <dt className="text-[11px] font-medium text-[#6E6E6F]">{spec.label}</dt>
              <dd className="font-mono text-[11.5px] font-semibold text-[#070707]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </CategoryPanel>
  );
}

function IconsPanel() {
  return (
    <CategoryPanel number="05" title="Icons" subtitle="From the app · 25 Icons" delay={0.06}>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {APP_ICONS.map(({ name, render }) => (
          <div
            key={name}
            className="group flex flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[#FAFAFA] px-1.5 py-2.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/25 hover:bg-[#E3EDF9]/45"
          >
            <span className="text-[#070707] transition-colors duration-200 group-hover:text-[#0F4C96]">
              {render()}
            </span>
            <span className="text-[10px] font-medium leading-tight text-[#6E6E6F] group-hover:text-[#070707]">
              {name}
            </span>
          </div>
        ))}
      </div>
    </CategoryPanel>
  );
}

function ButtonsPanel() {
  return (
    <CategoryPanel number="06" title="Buttons" subtitle="370 × 64 px Touch Targets" delay={0.03}>
      <div className="space-y-4">
        <div className="flex flex-col gap-3 rounded-2xl border border-[#D9D9D9]/70 bg-[#FAFAFA]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="flex h-[64px] w-full max-w-[370px] shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#0F4C96] px-5 text-[16px] font-medium leading-[20px] text-[#FFFFFF] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0c3e7c] hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C96] focus-visible:ring-offset-2"
          >
            <span>Save document</span>
            <Check size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <div className="shrink-0 space-y-0.5 text-left sm:text-right">
            <p className="text-[12px] font-semibold text-[#0F4C96]">Primary Button</p>
            <p className="font-mono text-[11px] text-[#6E6E6F]">370 × 64 px</p>
            <p className="font-mono text-[11px] text-[#6E6E6F]">#0F4C96 · White text</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[#D9D9D9]/70 bg-[#FAFAFA]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="flex h-[64px] w-full max-w-[370px] shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#D9D9D9] bg-[#FAFAFA] px-5 text-[16px] font-medium leading-[20px] text-[#070707] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/50 hover:bg-[#E3EDF9]/40 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C96] focus-visible:ring-offset-2"
          >
            <Plus size={18} strokeWidth={2} aria-hidden="true" />
            <span>Add document type</span>
          </button>
          <div className="shrink-0 space-y-0.5 text-left sm:text-right">
            <p className="text-[12px] font-semibold text-[#070707]">Secondary Button</p>
            <p className="font-mono text-[11px] text-[#6E6E6F]">370 × 64 px</p>
            <p className="font-mono text-[11px] text-[#6E6E6F]">#FAFAFA · #D9D9D9 border</p>
          </div>
        </div>
      </div>
    </CategoryPanel>
  );
}

function NavigationPanel() {
  const [activeTab, setActiveTab] = useState<Exclude<NavTab, "none">>("Home");

  return (
    <CategoryPanel number="07" title="Navigation" subtitle="Bottom Navigation · Interactive" delay={0.05}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <BottomNavPreview activeTab={activeTab} onSelect={setActiveTab} interactive />
        <div className="space-y-1.5 rounded-2xl border border-[#D9D9D9]/70 bg-[#FAFAFA] px-4 py-3 text-[11px] leading-5 text-[#6E6E6F] md:min-w-[230px]">
          <p className="font-medium text-[#070707]">Home · Upload · Settings</p>
          <p className="font-mono">402 × 88 px · 24 px icons · 12 px labels</p>
          <div className="flex flex-wrap items-center gap-3 pt-0.5 font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#0F4C96]">
              <span className="size-2.5 rounded-full bg-[#0F4C96]" />
              Active #0F4C96
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#595C60]">
              <span className="size-2.5 rounded-full bg-[#595C60]" />
              Inactive #595C60
            </span>
          </div>
        </div>
      </div>
    </CategoryPanel>
  );
}

function InputFieldsPanel() {
  return (
    <CategoryPanel number="08" title="Input Fields" subtitle="Form Controls" delay={0.03}>
      <div className="space-y-4">
        <div>
          <label htmlFor="ds-category-input" className="mb-1.5 block text-[14px] font-medium leading-[20px] text-[#070707]">
            Category
          </label>
          <input
            id="ds-category-input"
            type="text"
            defaultValue="Identity"
            placeholder="Identity"
            className="w-full rounded-xl border border-[#D9D9D9] bg-[#FAFAFA] px-4 py-3 text-[16px] leading-[20px] text-[#252525] placeholder:text-[#6E6E6F] transition-colors focus:border-[#0F4C96] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C96]/15"
          />
        </div>

        <div>
          <label htmlFor="ds-document-name-input" className="mb-1.5 block text-[14px] font-medium leading-[20px] text-[#070707]">
            Document Name
          </label>
          <input
            id="ds-document-name-input"
            type="text"
            defaultValue="Aadhar card"
            placeholder="Aadhar card"
            className="w-full rounded-xl border border-[#D9D9D9] bg-[#FAFAFA] px-4 py-3 text-[16px] leading-[20px] text-[#252525] placeholder:text-[#6E6E6F] transition-colors focus:border-[#0F4C96] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C96]/15"
          />
        </div>
      </div>
    </CategoryPanel>
  );
}

function CardsPanel() {
  return (
    <CategoryPanel number="09" title="Cards" subtitle="Category & Document Cards" delay={0.06}>
      <div className="space-y-3">
        <div className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D9D9D9] bg-[#FAFAFA] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/40 hover:shadow-sm">
          <div className="flex min-w-0 items-center gap-3">
            <CategoryIconBadge code="ID" />
            <span className="truncate text-[16px] font-medium leading-[20px] text-[#070707]">Identity</span>
          </div>
          <ChevronRight
            size={18}
            className="shrink-0 text-[#6E6E6F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0F4C96]"
            aria-hidden="true"
          />
        </div>

        <DocumentListCard code="ID" title="Aadhar card" subtitle="Identity · 12 may 2026" />
        <DocumentListCard code="ID" title="Aadhar Card" />
      </div>
    </CategoryPanel>
  );
}

function ComponentsPanel() {
  const [myDocsExpanded, setMyDocsExpanded] = useState(false);

  return (
    <CategoryPanel number="10" title="Components" subtitle="Reusable Component Variants & Auth States" delay={0.04}>
      <div className="space-y-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                Primary &amp; Secondary Buttons
              </p>
              <div className="space-y-2.5">
                <button
                  type="button"
                  className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#0F4C96] px-4 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#0c3e7c]"
                >
                  Save document
                </button>
                <button
                  type="button"
                  className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-[#D9D9D9] bg-white px-4 text-[15px] font-medium text-[#070707] transition-colors hover:border-[#0F4C96]/40 hover:bg-[#E3EDF9]/35"
                >
                  Save document
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                Bottom Navigation Variations
              </p>
              <div className="space-y-2.5">
                {(["none", "Home", "Upload", "Settings"] as NavTab[]).map((tab) => (
                  <BottomNavPreview key={tab} activeTab={tab} compact />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                Document List Items
              </p>
              <div className="space-y-2">
                {COMPACT_DOC_LIST.map((doc) => (
                  <DocumentListCard key={doc.code} code={doc.code} title={doc.title} />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                Document Category Components
              </p>
              <div className="space-y-2">
                {DETAILED_DOC_LIST.map((doc) => (
                  <DocumentListCard
                    key={doc.category}
                    code={doc.code}
                    title={doc.title}
                    subtitle={`${doc.category} · ${doc.date}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
              Document Details Components
            </p>
            <div className="space-y-3">
              <div>
                <p className="mb-1 text-[12px] font-medium text-[#070707]">Category</p>
                <div className="rounded-xl border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-[14px] text-[#252525]">
                  Identity
                </div>
              </div>
              <div>
                <p className="mb-1 text-[12px] font-medium text-[#070707]">Document Name</p>
                <div className="rounded-xl border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-[14px] text-[#252525]">
                  Aadhar card
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                My Documents Cards
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setMyDocsExpanded((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#D9D9D9] bg-white px-3 py-2.5 text-[13px] font-semibold text-[#070707] transition-colors hover:border-[#0F4C96]/40"
                  >
                    <span>My Documents</span>
                    {myDocsExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                  <div className="flex items-center justify-between rounded-xl border border-[#D9D9D9] bg-white px-3 py-2.5 text-[13px] font-semibold text-[#070707]">
                    <span>My Documents</span>
                    <ChevronUp size={15} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-[#D9D9D9] bg-[#E3EDF9]/60 px-3 py-2.5 text-[12.5px] font-medium text-[#0F4C96]">
                    <span className="inline-flex items-center gap-1.5">
                      <User size={14} aria-hidden="true" />
                      My Documents
                    </span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#D9D9D9] bg-[#E3EDF9]/60 px-3 py-2.5 text-[12.5px] font-medium text-[#0F4C96]">
                    <span className="inline-flex items-center gap-1.5">
                      <User size={14} aria-hidden="true" />
                      My Documents
                    </span>
                    <ChevronUp size={14} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
                Add Family Member Button
              </p>
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D9D9D9] bg-white px-4 py-3 text-[14px] font-medium text-[#070707] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/40 hover:bg-[#E3EDF9]/35"
              >
                <Plus size={16} className="text-[#0F4C96]" aria-hidden="true" />
                <span>Add Family Member</span>
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-[#0F4C96]/35 bg-[#FAFAFA]/70 p-4 sm:p-5">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-[#0F4C96]">
            PIN Entry Screen &amp; Incorrect PIN Error State
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col items-center gap-2">
              <PinScreenPreview />
              <span className="text-[11px] font-medium text-[#6E6E6F]">Default PIN Entry (interactive keypad)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <PinScreenPreview isError />
              <span className="text-[11px] font-medium text-[#FF2828]">Incorrect PIN Error State</span>
            </div>
          </div>
        </div>
      </div>
    </CategoryPanel>
  );
}

function AppLogoAndIconPanel() {
  return (
    <CategoryPanel number="11" title="App Logo & Icon" subtitle="Brand Identity" delay={0.03}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex min-h-[168px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#D9D9D9]/80 bg-[#FAFAFA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/35">
          <DocumentKeeperAppIcon size={64} />
          <span className="text-[13px] font-semibold text-[#070707]">Icon</span>
        </div>

        <div className="flex min-h-[168px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#D9D9D9]/80 bg-[#FAFAFA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F4C96]/35">
          <DocumentKeeperLogo />
          <span className="text-[13px] font-semibold text-[#070707]">Logo</span>
        </div>
      </div>
    </CategoryPanel>
  );
}

function QrMatrixSvg() {
  const blocks = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0], [7, 0], [8, 0],
    [0, 1], [2, 1], [5, 1], [6, 1], [8, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2],
    [3, 3], [5, 3],
    [0, 4], [2, 4], [4, 4], [6, 4], [8, 4],
    [1, 5], [3, 5], [7, 5],
    [0, 6], [1, 6], [2, 6], [4, 6], [5, 6], [7, 6],
    [0, 7], [2, 7], [6, 7], [8, 7],
    [0, 8], [1, 8], [2, 8], [4, 8], [6, 8], [8, 8],
  ];

  return (
    <svg viewBox="0 0 90 90" className="size-14 rounded border border-[#D9D9D9] bg-white p-1" aria-label="Offline XML QR code">
      {blocks.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="8.5" height="8.5" rx="1" fill="#070707" />
      ))}
    </svg>
  );
}

function FamilyDocumentsWidget({ highlighted = false }: { highlighted?: boolean }) {
  return (
    <div
      className={`space-y-2 rounded-2xl border p-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
        highlighted
          ? "border-[#0F4C96]/25 bg-[#E3EDF9]"
          : "border-[#D9D9D9] bg-[#FAFAFA]"
      }`}
    >
      <div className="flex items-center justify-between text-[13px] font-semibold text-[#070707]">
        <span className="inline-flex items-center gap-2">
          <User size={15} className="text-[#0F4C96]" aria-hidden="true" />
          My Documents
        </span>
        <ChevronDown size={14} className="text-[#6E6E6F]" aria-hidden="true" />
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-white/85 px-3 py-2 text-[13px] font-medium text-[#252525]">
        <User size={14} className="text-[#0F4C96]" aria-hidden="true" />
        <span>Arjun</span>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#0F4C96]/35 bg-white/75 px-3 py-2 text-[12px] font-medium text-[#0F4C96]">
        <Plus size={14} aria-hidden="true" />
        <span>Add Family Member</span>
      </div>
    </div>
  );
}

function UiElementsPanel() {
  return (
    <CategoryPanel number="12" title="UI Elements" subtitle="Document Preview & Profile Elements" delay={0.06}>
      <div className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-2xl border border-[#D9D9D9] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808]" />
            <div className="p-4">
              <div className="flex items-center justify-between border-b border-[#D9D9D9]/60 pb-2 text-[10px] font-semibold text-[#070707]">
                <span>भारत सरकार · GOVERNMENT OF INDIA</span>
                <span className="rounded bg-[#E3EDF9] px-1.5 py-0.5 text-[9px] font-bold text-[#0F4C96]">UIDAI</span>
              </div>
              <div className="mt-3 flex items-start gap-3.5">
                <div className="grid size-16 shrink-0 place-items-center rounded-lg border border-[#D9D9D9] bg-[#F4F4F4] text-[#6E6E6F]">
                  <User size={26} aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-0.5 text-left">
                  <p className="text-[12px] font-semibold text-[#070707]">कबीर शर्मा</p>
                  <p className="text-[13px] font-bold text-[#070707]">Kabir Sharma</p>
                  <p className="text-[11px] text-[#252525]">जन्म तिथि / DOB: 14/08/1996</p>
                  <p className="text-[11px] text-[#252525]">लिंग / Gender: पुरुष / MALE</p>
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-[#F4F4F4] px-3 py-1.5 text-center">
                <p className="text-[9px] uppercase tracking-wide text-[#6E6E6F]">VID (आभासी पहचान)</p>
                <p className="font-mono text-[13px] font-bold tracking-wider text-[#070707]">
                  9182 3746 5109 2837
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#D9D9D9] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
            <div className="p-4">
              <div className="flex items-center justify-between border-b border-[#D9D9D9]/60 pb-2">
                <span className="text-[11px] font-semibold text-[#070707]">पता विवरण / Address Details</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E3EDF9] px-2 py-0.5 text-[9.5px] font-semibold text-[#0F4C96]">
                  <ShieldCheck size={11} aria-hidden="true" />
                  QR SECURE
                </span>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1 text-[10.5px] leading-4 text-[#252525]">
                  <p className="font-semibold text-[#070707]">Address:</p>
                  <p>
                    S/O: Ramesh Sharma, 402, Shanti Niketan Apartments, MG Road, Sector 14, Gurugram, Haryana - 122001
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-1">
                  <QrMatrixSvg />
                  <span className="text-[8px] font-semibold uppercase tracking-wider text-[#6E6E6F]">
                    OFFLINE XML QR
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <FamilyDocumentsWidget />
          <FamilyDocumentsWidget highlighted />
        </div>
      </div>
    </CategoryPanel>
  );
}

export function DocumentKeeperDesignSystem() {
  return (
    <div className="space-y-5">
      <p className="-mt-3 !mb-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
        The Design System defines the visual language and reusable UI components of the Document Keeper application, ensuring consistency, usability and a unified user experience.
      </p>

      <ColorsPanel />

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <TypographyPanel />
        <SpacingPanel />
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <GridPanel />
        <IconsPanel />
      </div>

      <ButtonsPanel />

      <NavigationPanel />

      <div className="grid gap-5 lg:grid-cols-2">
        <InputFieldsPanel />
        <CardsPanel />
      </div>

      <ComponentsPanel />

      <AppLogoAndIconPanel />

      <UiElementsPanel />
    </div>
  );
}
