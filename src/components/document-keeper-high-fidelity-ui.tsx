"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  BatteryFull,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Delete,
  Eye,
  Folder,
  FolderOpen,
  Home,
  Info,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  RotateCw,
  Search,
  Settings,
  Share,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  Wifi,
  X,
} from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import {
  AppleGlyph,
  DocumentKeeperLogo,
  GoogleGlyph,
  WhatsAppGlyph,
} from "@/components/document-keeper-design-system";

type ScreenGroup =
  | "Authentication"
  | "Home & Categories"
  | "Document Management"
  | "Success & Settings";

type HighFidelityScreen = {
  id: string;
  number: string;
  title: string;
  group: ScreenGroup;
  render: () => ReactNode;
};

function MobileFrame({
  number,
  title,
  onInspect,
  children,
}: {
  number: string;
  title: string;
  onInspect: () => void;
  children: ReactNode;
}) {
  return (
    <div className="dk-inter group flex flex-col items-center">
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${number} ${title} screen`}
        className="w-full max-w-[214px] cursor-pointer rounded-[2.05rem] border border-zinc-400 bg-zinc-900 p-[5.5px] text-left shadow-[0_22px_48px_-20px_rgba(15,23,42,0.28)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-18px_rgba(15,76,150,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C96] focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.72rem] border border-zinc-200 bg-white">
          {children}
          <div
            className="pointer-events-none absolute left-1/2 top-1.5 z-20 h-3 w-[32%] -translate-x-1/2 rounded-full bg-black"
            aria-hidden="true"
          />
        </div>
      </button>
      <div className="mt-2.5 flex items-center gap-1.5 text-center">
        <span className="rounded bg-[#E3EDF9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0F4C96]">
          {number}
        </span>
        <p className="text-xs font-medium text-[#252525]">{title}</p>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-3.5 pt-1.5 pb-0.5 text-[6.5px] font-semibold text-[#070707]">
      <span>9:41</span>
      <div className="flex items-center gap-1" aria-hidden="true">
        <Wifi size={7.5} strokeWidth={2.2} />
        <BatteryFull size={8.5} strokeWidth={2} />
      </div>
    </div>
  );
}

function HeaderBar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-3 pb-1.5 pt-1.5">
      <span className="grid size-5.5 place-items-center rounded-lg border border-[#E2E4E8] bg-white text-[#070707]">
        <ArrowLeft size={10} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="text-[9.5px] font-semibold tracking-tight text-[#070707]">{title}</span>
      <span className="size-5.5" aria-hidden="true" />
    </div>
  );
}

function BackOnlyBar() {
  return (
    <div className="px-3 pt-1.5">
      <span className="grid size-5.5 place-items-center rounded-lg border border-[#E2E4E8] bg-white text-[#070707]">
        <ArrowLeft size={10} strokeWidth={2} aria-hidden="true" />
      </span>
    </div>
  );
}

function BottomNav({ active = "none" }: { active?: "Home" | "Upload" | "Settings" | "none" }) {
  const items = [
    { key: "Home" as const, icon: Home, label: "Home" },
    { key: "Upload" as const, icon: Upload, label: "Upload" },
    { key: "Settings" as const, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="mt-auto grid grid-cols-3 border-t border-[#E5E7EB] bg-[#FAFAFA] px-2 py-1.5">
      {items.map(({ key, icon: Icon, label }) => {
        const isActive = active === key;
        return (
          <div key={key} className="flex flex-col items-center gap-0.5">
            <span
              className={`grid h-4.5 w-7.5 place-items-center rounded-full ${
                isActive ? "bg-[#E3EDF9] text-[#0F4C96]" : "text-[#070707]"
              }`}
            >
              <Icon size={10.5} strokeWidth={isActive ? 2.1 : 1.75} aria-hidden="true" />
            </span>
            <span
              className={`text-[6.5px] ${
                isActive ? "font-semibold text-[#0F4C96]" : "font-medium text-[#595C60]"
              }`}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function CreateAccountScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <BackOnlyBar />
      <div className="flex flex-1 flex-col px-3 pb-4 pt-3">
        <h4 className="text-[11.5px] font-bold tracking-tight">Create Account</h4>
        <p className="mt-0.5 text-[7px] leading-2.5 text-[#6E6E6F]">
          Sign up to keep your important documents safe and organized.
        </p>

        <div className="mt-3 space-y-2">
          <div>
            <p className="mb-1 text-[7px] font-medium">Email Address</p>
            <div className="rounded-xl border border-[#D9D9D9] bg-white px-2.5 py-1.5 text-[7px] text-[#6E6E6F]">
              Enter your email address
            </div>
          </div>
          <div className="rounded-xl bg-[#0F4C96] py-2 text-center text-[8px] font-medium text-white">
            Continue with Email
          </div>
        </div>

        <div className="my-2.5 flex items-center gap-1.5 text-[6px] text-[#6E6E6F]">
          <span className="h-px flex-1 bg-[#D9D9D9]" />
          <span>Or continue with</span>
          <span className="h-px flex-1 bg-[#D9D9D9]" />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white py-1.5 text-[7px] font-medium">
            <span className="scale-60"><GoogleGlyph /></span>
            <span>Continue with Google</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white py-1.5 text-[7px] font-medium">
            <span className="scale-60"><AppleGlyph /></span>
            <span>Continue with Apple</span>
          </div>
        </div>

        <p className="mt-auto text-center text-[6.5px] text-[#6E6E6F]">
          Already have an account? <span className="font-semibold text-[#0F4C96]">Sign in</span>
        </p>
      </div>
    </div>
  );
}

function VerifyEmailScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <BackOnlyBar />
      <div className="flex flex-1 flex-col px-3 pb-4 pt-3">
        <span className="grid size-7 place-items-center rounded-xl bg-[#E3EDF9] text-[#0F4C96]">
          <Mail size={13} aria-hidden="true" />
        </span>
        <h4 className="mt-2.5 text-[11.5px] font-bold tracking-tight">Verify Your Email</h4>
        <p className="mt-0.5 text-[7px] leading-2.5 text-[#6E6E6F]">
          Enter the 6-digit code we sent to your email address.
        </p>

        <div className="mt-4 grid grid-cols-6 gap-1">
          {["4", "8", "2", "9", "", ""].map((digit, idx) => (
            <div
              key={idx}
              className={`grid h-7 place-items-center rounded-lg border bg-white text-[9px] font-semibold ${
                digit ? "border-[#0F4C96] text-[#070707]" : "border-[#D9D9D9]"
              }`}
            >
              {digit}
            </div>
          ))}
        </div>

        <div className="mt-3.5 rounded-xl bg-[#0F4C96] py-2 text-center text-[8px] font-medium text-white">
          Verify and Continue
        </div>

        <p className="mt-2.5 text-center text-[6.5px] text-[#6E6E6F]">
          Didn&apos;t receive a code? <span className="font-semibold text-[#0F4C96]">Resend</span>
        </p>

        <div className="mt-auto flex items-center justify-center gap-1 rounded-xl bg-[#E3EDF9]/70 px-2 py-1.5 text-[6.5px] font-medium text-[#0F4C96]">
          <ShieldCheck size={9} aria-hidden="true" />
          <span>Your documents stay private and encrypted</span>
        </div>
      </div>
    </div>
  );
}

function LoginScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <BackOnlyBar />
      <div className="flex flex-1 flex-col px-3 pb-3.5 pt-2.5">
        <h4 className="text-[11.5px] font-bold tracking-tight">Welcome Back</h4>
        <p className="mt-0.5 text-[7px] leading-2.5 text-[#6E6E6F]">
          Sign in to access your important documents, safe and organized.
        </p>

        <div className="mt-2.5 space-y-2">
          <div>
            <p className="mb-0.5 text-[7px] font-medium">Email Address</p>
            <div className="rounded-xl border border-[#D9D9D9] bg-white px-2.5 py-1.5 text-[7px] text-[#6E6E6F]">
              Enter your email address
            </div>
          </div>
          <div>
            <p className="mb-0.5 text-[7px] font-medium">Password</p>
            <div className="flex items-center justify-between rounded-xl border border-[#D9D9D9] bg-white px-2.5 py-1.5 text-[7px] text-[#6E6E6F]">
              <span>Enter your password</span>
              <Eye size={8.5} aria-hidden="true" />
            </div>
            <p className="mt-0.5 text-right text-[6.5px] font-medium text-[#0F4C96]">Forgot password?</p>
          </div>
        </div>

        <div className="mt-2 rounded-xl bg-[#0F4C96] py-2 text-center text-[8px] font-medium text-white">
          Sign In
        </div>

        <div className="my-2 flex items-center gap-1.5 text-[6px] text-[#6E6E6F]">
          <span className="h-px flex-1 bg-[#D9D9D9]" />
          <span>Or continue with</span>
          <span className="h-px flex-1 bg-[#D9D9D9]" />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white py-1.5 text-[7px] font-medium">
            <span className="scale-60"><GoogleGlyph /></span>
            <span>Continue with Google</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white py-1.5 text-[7px] font-medium">
            <span className="scale-60"><AppleGlyph /></span>
            <span>Continue with Apple</span>
          </div>
        </div>

        <p className="mt-auto text-center text-[6.5px] text-[#6E6E6F]">
          Don&apos;t have an account? <span className="font-semibold text-[#0F4C96]">Sign up</span>
        </p>
      </div>
    </div>
  );
}

function ForgotPasswordScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <BackOnlyBar />
      <div className="flex flex-1 flex-col px-3 pb-4 pt-3">
        <span className="grid size-7 place-items-center rounded-xl bg-[#E3EDF9] text-[#0F4C96]">
          <Lock size={13} aria-hidden="true" />
        </span>
        <h4 className="mt-2.5 text-[11.5px] font-bold tracking-tight">Forgot Password?</h4>
        <p className="mt-0.5 text-[7px] leading-2.5 text-[#6E6E6F]">
          Enter the email linked to your account and we&apos;ll send you a code to reset your password.
        </p>

        <div className="mt-4 space-y-2.5">
          <div>
            <p className="mb-1 text-[7px] font-medium">Email Address</p>
            <div className="flex items-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white px-2.5 py-1.5 text-[7px] text-[#6E6E6F]">
              <Mail size={8.5} aria-hidden="true" />
              <span>Enter your email address</span>
            </div>
          </div>
          <div className="rounded-xl bg-[#0F4C96] py-2 text-center text-[8px] font-medium text-white">
            Send Reset Code
          </div>
        </div>

        <p className="mt-4 text-center text-[6.5px] text-[#6E6E6F]">
          Remember your password? <span className="font-semibold text-[#0F4C96]">Sign in</span>
        </p>
      </div>
    </div>
  );
}

function SetPinScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <BackOnlyBar />
      <div className="flex flex-1 flex-col px-3 pb-4 pt-3">
        <span className="grid size-7 place-items-center rounded-xl bg-[#E3EDF9] text-[#0F4C96]">
          <Lock size={13} aria-hidden="true" />
        </span>
        <h4 className="mt-2.5 text-[11.5px] font-bold tracking-tight">Set Your PIN</h4>
        <p className="mt-0.5 text-[7px] leading-2.5 text-[#6E6E6F]">
          Create a 6-digit PIN to protect your documents.
        </p>

        <div className="mt-4">
          <p className="mb-1 text-[7px] font-medium">Enter PIN</p>
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 6 }, (_, idx) => (
              <div
                key={idx}
                className="grid h-7 place-items-center rounded-lg border border-[#D9D9D9] bg-white"
              >
                <span className={`size-1.5 rounded-full ${idx < 4 ? "bg-[#0F4C96]" : "bg-[#D9D9D9]"}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-[#0F4C96] py-2 text-center text-[8px] font-medium text-white">
          Save PIN
        </div>
      </div>
    </div>
  );
}

function PinPadScreen({ isError = false }: { isError?: boolean }) {
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div className="flex h-full flex-col items-center bg-[#F7F7F8] px-3.5 pb-4 pt-1.5 text-center text-[#070707]">
      <div className="w-full"><StatusBar /></div>
      <div className="mt-2 scale-75">
        <DocumentKeeperLogo compact />
      </div>

      <h4 className="mt-3 text-[11px] font-bold">Welcome Back!</h4>
      <p className="mt-0.5 text-[6.5px] text-[#6E6E6F]">Enter your PIN to access your documents.</p>

      <div className="mt-2.5 flex items-center gap-1.5">
        {Array.from({ length: 6 }, (_, idx) => (
          <span
            key={idx}
            className={`size-2 rounded-full border ${
              isError
                ? "border-[#FF2828] bg-[#FF2828]/15"
                : "border-[#D9D9D9] bg-white"
            }`}
          />
        ))}
      </div>

      <div className="mt-1.5 min-h-3">
        {isError && (
          <p className="text-[6.5px] font-medium text-[#FF2828]">Incorrect PIN. Please try again.</p>
        )}
      </div>

      <div className="mt-2 grid w-full max-w-[126px] grid-cols-3 gap-1.5">
        {digits.map((digit) => (
          <div
            key={digit}
            className="grid h-6.5 place-items-center rounded-full bg-white text-[9px] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
          >
            {digit}
          </div>
        ))}
        <span />
        <div className="grid h-6.5 place-items-center rounded-full bg-white text-[9px] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
          0
        </div>
        <div className="grid h-6.5 place-items-center rounded-full bg-white text-[#252525] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
          <Delete size={9} aria-hidden="true" />
        </div>
      </div>

      <span className="mt-auto text-[7px] font-medium text-[#0F4C96]">Forgot PIN?</span>
    </div>
  );
}

function HomeDashboardAlternateScreen() {
  const categories = [
    { code: "ID", label: "Identity" },
    { code: "ED", label: "Education" },
    { code: "₹", label: "Finance" },
    { code: "ME", label: "Medical" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <div className="space-y-2 px-3 pt-1">
        <div>
          <p className="text-[11px] font-bold tracking-tight">
            <span className="text-[#0F4C96]">Document</span> Keeper
          </p>
          <p className="text-[6.5px] text-[#6E6E6F]">Everything in one place</p>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[8.5px] font-semibold">
          <span>Arjun</span>
          <span className="grid size-3.5 place-items-center rounded-full border border-[#D9D9D9] bg-white text-[#0F4C96]">
            <ChevronDown size={7.5} aria-hidden="true" />
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[7.5px] text-[#6E6E6F]">
          <Search size={9} aria-hidden="true" />
          <span>Search all documents</span>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] font-semibold">Browse categories</span>
            <span className="text-[6.5px] text-[#6E6E6F]">See all →</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {categories.map((cat) => (
              <div
                key={cat.label}
                className="flex flex-col gap-1.5 rounded-xl border border-[#E5E7EB] bg-white p-2"
              >
                <span className="grid size-5 place-items-center rounded-md bg-[#E3EDF9] text-[6.5px] font-semibold text-[#0F4C96]">
                  {cat.code}
                </span>
                <span className="text-[7.5px] font-medium">{cat.label} ›</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] font-semibold">Recently viewed</span>
            <span className="text-[6.5px] text-[#6E6E6F]">All →</span>
          </div>
          <div className="space-y-1">
            {[
              { code: "ID", title: "Aadhar card", meta: "Identity · 12 may 2026" },
              { code: "₹", title: "Passbook", meta: "Finance · 12 may 2026" },
            ].map((doc) => (
              <div
                key={doc.title}
                className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-md bg-[#E3EDF9] text-[6.5px] font-semibold text-[#0F4C96]">
                    {doc.code}
                  </span>
                  <div>
                    <p className="text-[7.5px] font-medium">{doc.title}</p>
                    <p className="text-[6px] text-[#6E6E6F]">{doc.meta}</p>
                  </div>
                </div>
                <ChevronRight size={8.5} className="text-[#6E6E6F]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="Home" />
    </div>
  );
}

function CategoryListScreen({
  code,
  category,
  countText,
  items,
}: {
  code: string;
  category: string;
  countText: string;
  items: string[];
}) {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Category List" />

      <div className="px-3 pt-0.5">
        <div className="flex items-center gap-2 pb-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#E3EDF9] text-[7px] font-semibold text-[#0F4C96]">
            {code}
          </span>
          <div>
            <p className="text-[8.5px] font-semibold leading-tight">{category}</p>
            <p className="text-[6.5px] text-[#6E6E6F]">{countText}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-md bg-[#E3EDF9] text-[6.5px] font-semibold text-[#0F4C96]">
                  {code}
                </span>
                <span className="text-[8px] font-normal">{item}</span>
              </div>
              <ChevronRight size={8.5} className="text-[#6E6E6F]" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-1 rounded-xl border border-[#E2E4E8] bg-white py-1.5 text-[7.5px] font-medium text-[#0F4C96]">
          <Plus size={9.5} strokeWidth={2} aria-hidden="true" />
          <span>Add document type</span>
        </div>
      </div>

      <BottomNav active="Home" />
    </div>
  );
}

function UploadDocumentScreen() {
  const methods = [
    {
      title: "Take a Photo",
      desc: "Capture a document using your camera.",
      icon: <Camera size={12} className="text-[#0F4C96]" aria-hidden="true" />,
    },
    {
      title: "Browse Files",
      desc: "Choose PDFs and images from your device.",
      icon: <Folder size={12} className="text-[#0F4C96]" aria-hidden="true" />,
    },
    {
      title: "Import from Watsapp",
      desc: "Import documents shared through watsapp.",
      icon: <span className="scale-70 text-[#0F4C96]"><WhatsAppGlyph /></span>,
    },
  ];

  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Upload document" />

      <div className="space-y-2 px-3 pt-1">
        <p className="text-[7px] leading-2.5 text-[#6E6E6F]">
          Upload your documents with ease. Choose your preferred method to add files securely.
        </p>

        <div className="space-y-1.5 pt-1">
          {methods.map((method) => (
            <div
              key={method.title}
              className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white p-2.5"
            >
              <span className="grid size-6 shrink-0 place-items-center">{method.icon}</span>
              <div className="min-w-0">
                <p className="text-[8px] font-semibold">{method.title}</p>
                <p className="mt-0.5 text-[6.5px] leading-2.5 text-[#6E6E6F]">{method.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="Upload" />
    </div>
  );
}

function SearchScreen() {
  const recentQueries = ["Aadhar card", "PAN card", "Debit card", "10th marksheet"];

  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Search" />

      <div className="space-y-2.5 px-3 pt-1">
        <div className="flex items-center gap-1.5 rounded-xl border border-[#D9D9D9] bg-white px-2.5 py-1.5 text-[7.5px] text-[#6E6E6F]">
          <Search size={9.5} aria-hidden="true" />
          <span>Type document name</span>
        </div>

        <div>
          <p className="mb-1.5 text-[7.5px] font-semibold">Recent searches</p>
          <div className="space-y-1.5 rounded-xl border border-[#E5E7EB] bg-white p-2.5">
            {recentQueries.map((query) => (
              <div key={query} className="flex items-center justify-between text-[7.5px] text-[#252525]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={8} className="text-[#6E6E6F]" aria-hidden="true" />
                  {query}
                </span>
                <X size={8} className="text-[#6E6E6F]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="Home" />
    </div>
  );
}

function SearchResultScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Search Result" />

      <div className="space-y-2.5 px-3 pt-1">
        <div className="flex items-center gap-1.5 rounded-xl border border-[#0F4C96]/45 bg-white px-2.5 py-1.5 text-[7.5px]">
          <Search size={9.5} className="text-[#0F4C96]" aria-hidden="true" />
          <span>Aadhar card</span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-2">
          <div className="flex items-center gap-2">
            <span className="grid size-5.5 place-items-center rounded-md bg-[#E3EDF9] text-[6.5px] font-semibold text-[#0F4C96]">
              ID
            </span>
            <div>
              <p className="text-[8px] font-medium">Aadhar card</p>
              <p className="text-[6px] text-[#6E6E6F]">Identity · 12 may 2026</p>
            </div>
          </div>
          <ChevronRight size={9} className="text-[#6E6E6F]" aria-hidden="true" />
        </div>
      </div>

      <BottomNav active="Home" />
    </div>
  );
}

function RecentlyViewedScreen() {
  const docs = [
    { code: "ID", title: "Aadhar card", meta: "Identity · 12 may 2026" },
    { code: "₹", title: "Passbook", meta: "Finance · 12 may 2026" },
    { code: "ED", title: "Marksheet", meta: "Education · 12 may 2026" },
    { code: "ID", title: "PAN card", meta: "Identity · 12 may 2026" },
    { code: "₹", title: "Debit card", meta: "Finance · 12 may 2026" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Recently viewed" />

      <div className="space-y-1.5 px-3 pt-0.5">
        {docs.map((doc) => (
          <div
            key={doc.title}
            className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-md bg-[#E3EDF9] text-[6.5px] font-semibold text-[#0F4C96]">
                {doc.code}
              </span>
              <div>
                <p className="text-[8px] font-medium">{doc.title}</p>
                <p className="text-[6px] text-[#6E6E6F]">{doc.meta}</p>
              </div>
            </div>
            <ChevronRight size={8.5} className="text-[#6E6E6F]" aria-hidden="true" />
          </div>
        ))}
      </div>

      <BottomNav active="Home" />
    </div>
  );
}

function AadhaarFrontCard() {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-[0_4px_12px_-6px_rgba(15,23,42,0.12)]">
      <div className="flex items-start justify-between gap-1.5 pb-1">
        <div>
          <p className="text-[5.5px] font-bold text-[#1E3A5F]">भारत सरकार</p>
          <p className="text-[4.8px] font-semibold tracking-wide text-[#334155]">GOVERNMENT OF INDIA</p>
        </div>
        <div className="text-right">
          <p className="text-[4.5px] font-semibold text-[#1E3A5F]">भारतीय विशिष्ट पहचान प्राधिकरण</p>
          <p className="text-[4.5px] font-bold text-[#334155]">UIDAI</p>
        </div>
      </div>

      <div className="flex items-start gap-2 pt-0.5">
        <div className="relative grid h-11 w-9 shrink-0 place-items-center rounded bg-[#E2E8F0] text-[#475569]">
          <User size={15} aria-hidden="true" />
          <span className="absolute -bottom-1 -right-1 grid size-3.5 place-items-center rounded-full bg-[#B45309] text-white ring-1 ring-white">
            <BadgeCheck size={8} aria-hidden="true" />
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-0.5 text-[5.2px] leading-tight text-[#1E293B]">
          <p className="text-[6px] font-bold text-[#0F172A]">कबीर शर्मा</p>
          <p className="text-[6.5px] font-bold text-[#1E3A5F]">Kabir Sharma</p>
          <p>जन्म तिथि / DOB: 14/08/1996</p>
          <p>लिंग / Gender: पुरुष / MALE</p>
          <div className="mt-0.5 rounded bg-[#F1F5F9] px-1 py-0.5">
            <p className="text-[4.3px] text-[#475569]">VID (आभासी पहचान):</p>
            <p className="font-mono text-[5.3px] font-bold text-[#0F172A]">9182 3746 5109 2837</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniQrSvg() {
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
    <svg viewBox="0 0 90 90" className="size-9 rounded border border-[#D9D9D9] bg-white p-0.5" aria-hidden="true">
      {blocks.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="8.5" height="8.5" rx="1" fill="#070707" />
      ))}
    </svg>
  );
}

function AadhaarBackCard() {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-[0_4px_12px_-6px_rgba(15,23,42,0.12)]">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-1">
        <span className="text-[5.5px] font-semibold text-[#1E3A5F]">पता विवरण / Address Details</span>
        <span className="rounded-full bg-[#E3EDF9] px-1.5 py-0.5 text-[4.5px] font-bold text-[#0F4C96]">
          QR SECURE
        </span>
      </div>
      <div className="mt-1.5 flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5 text-[5px] leading-2 text-[#252525]">
          <p className="font-semibold text-[#070707]">Address:</p>
          <p>
            S/O: Ramesh Sharma, 402, Shanti Niketan Apartments, MG Road, Sector 14, Gurugram, Haryana - 122001
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-0.5">
          <MiniQrSvg />
          <span className="text-[4px] font-semibold text-[#6E6E6F]">OFFLINE XML QR</span>
        </div>
      </div>
    </div>
  );
}

function DocumentInspectionScreen({
  mode,
  side,
}: {
  mode: "review" | "view";
  side: "front" | "back";
}) {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title={mode === "review" ? "Review & Save" : "View document"} />

      <div className="space-y-1.5 px-3 pt-0.5">
        {side === "front" ? <AadhaarFrontCard /> : <AadhaarBackCard />}

        <div className="relative flex items-center justify-center text-[6px] text-[#6E6E6F]">
          <span>2 pages &nbsp;&nbsp; 1.5 MB</span>
          <RotateCw size={8.5} className="absolute right-0 text-[#6E6E6F]" aria-hidden="true" />
        </div>

        <div className="space-y-0.5">
          <p className="text-[7px] font-medium">Category</p>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F2F2F3] px-2.5 py-1 text-[7.5px] text-[#252525]">
            Identity
          </div>
        </div>

        <div className="space-y-0.5">
          <p className="text-[7px] font-medium">Document Name</p>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F2F2F3] px-2.5 py-1 text-[7.5px] text-[#252525]">
            Aadhar card
          </div>
        </div>

        {mode === "review" ? (
          <div className="mt-1 flex items-center justify-center gap-1 rounded-xl bg-[#0F4C96] py-1.5 text-[7.5px] font-medium text-white">
            <span>Save document</span>
            <Check size={8.5} aria-hidden="true" />
          </div>
        ) : (
          <div className="flex items-center justify-center gap-3.5 pt-0.5">
            {[
              { label: "Edit", icon: Pencil },
              { label: "Share", icon: Share },
              { label: "Delete", icon: Trash2 },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <span className="grid size-6 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F4C96]">
                  <Icon size={10} strokeWidth={1.85} aria-hidden="true" />
                </span>
                <span className="text-[6.5px] text-[#333333]">{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav active="Home" />
    </div>
  );
}

function UploadSuccessScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center px-3.5 text-center">
        <span className="grid size-11 place-items-center rounded-full bg-[#E3EDF9] text-[#0F4C96]">
          <Check size={20} strokeWidth={2.4} aria-hidden="true" />
        </span>

        <h4 className="mt-3 text-[11px] font-bold leading-tight">
          File uploaded successfully
        </h4>
        <p className="mt-1 text-[6.8px] text-[#6E6E6F]">
          Your document is saved and ready to view.
        </p>

        <div className="mt-3 w-full space-y-1.5 rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-left">
          <div>
            <p className="text-[6px] text-[#6E6E6F]">Category</p>
            <p className="text-[7.5px] font-semibold">Identity</p>
          </div>
          <div className="border-t border-[#E5E7EB] pt-1.5">
            <p className="text-[6px] text-[#6E6E6F]">Document type</p>
            <p className="text-[7.5px] font-semibold">Aadhar card</p>
          </div>
        </div>

        <div className="mt-3 w-full rounded-xl bg-[#0F4C96] py-2 text-[7.5px] font-medium text-white">
          View document
        </div>
        <div className="mt-1.5 w-full rounded-xl border border-[#D9D9D9] bg-white py-1.5 text-[7.5px] font-medium text-[#070707]">
          Done
        </div>
      </div>
      <BottomNav active="Upload" />
    </div>
  );
}

function SettingsScreen() {
  const rows = [
    { label: "Customize category", icon: FolderOpen },
    { label: "Passwords", icon: Lock },
    { label: "Trust & Security", icon: ShieldCheck },
    { label: "About us", icon: Info },
    { label: "Log out", icon: LogOut, danger: true },
  ];

  return (
    <div className="flex h-full flex-col bg-[#F7F7F8] text-[#070707]">
      <StatusBar />
      <HeaderBar title="Settings" />

      <div className="space-y-2 px-3 pt-1">
        <div className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2">
          <span className="grid size-7.5 shrink-0 place-items-center rounded-full bg-[#E3EDF9] text-[#0F4C96]">
            <User size={13} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[8.5px] font-semibold">Kabir Sharma</p>
            <p className="truncate text-[6.5px] text-[#6E6E6F]">kabir.sharma@gmail.com</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {rows.map(({ label, icon: Icon, danger }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5"
            >
              <span
                className={`inline-flex items-center gap-1.5 text-[7.5px] font-medium ${
                  danger ? "text-[#FF2828]" : "text-[#070707]"
                }`}
              >
                <Icon
                  size={9.5}
                  className={danger ? "text-[#FF2828]" : "text-[#0F4C96]"}
                  aria-hidden="true"
                />
                {label}
              </span>
              <ChevronRight size={8.5} className="text-[#6E6E6F]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="Settings" />
    </div>
  );
}

const ALL_SCREENS: HighFidelityScreen[] = [
  {
    id: "splash",
    number: "01",
    title: "Splash Screen",
    group: "Authentication",
    render: () => (
      <Image
        src="/images/document-keeper-splash.png"
        alt="Document Keeper Splash Screen"
        fill
        sizes="214px"
        className="object-cover"
      />
    ),
  },
  {
    id: "onboarding",
    number: "02",
    title: "Welcome / Onboarding",
    group: "Authentication",
    render: () => (
      <Image
        src="/images/document-keeper-onboarding.png"
        alt="Document Keeper Onboarding Screen"
        fill
        sizes="214px"
        className="object-cover"
      />
    ),
  },
  {
    id: "create-account",
    number: "03",
    title: "Create Account",
    group: "Authentication",
    render: () => <CreateAccountScreen />,
  },
  {
    id: "verify-email",
    number: "04",
    title: "Verify Your Email",
    group: "Authentication",
    render: () => <VerifyEmailScreen />,
  },
  {
    id: "sign-in",
    number: "05",
    title: "Welcome Back / Sign In",
    group: "Authentication",
    render: () => <LoginScreen />,
  },
  {
    id: "forgot-password",
    number: "06",
    title: "Forgot Password",
    group: "Authentication",
    render: () => <ForgotPasswordScreen />,
  },
  {
    id: "set-pin",
    number: "07",
    title: "Set Your PIN",
    group: "Authentication",
    render: () => <SetPinScreen />,
  },
  {
    id: "pin-entry",
    number: "08",
    title: "PIN Entry Screen",
    group: "Authentication",
    render: () => <PinPadScreen />,
  },
  {
    id: "pin-error",
    number: "09",
    title: "Incorrect PIN State",
    group: "Authentication",
    render: () => <PinPadScreen isError />,
  },

  {
    id: "home-main",
    number: "10",
    title: "Home Dashboard",
    group: "Home & Categories",
    render: () => (
      <Image
        src="/images/document-keeper-home.png"
        alt="Document Keeper Home Dashboard"
        fill
        sizes="214px"
        className="object-cover"
      />
    ),
  },
  {
    id: "home-arjun",
    number: "11",
    title: "Home – Family Profile",
    group: "Home & Categories",
    render: () => <HomeDashboardAlternateScreen />,
  },
  {
    id: "cat-identity",
    number: "12",
    title: "Identity Category",
    group: "Home & Categories",
    render: () => (
      <CategoryListScreen
        code="ID"
        category="Identity"
        countText="4 documents"
        items={["Aadhar Card", "PAN Card", "Voter ID", "Driving Licence", "Passport"]}
      />
    ),
  },
  {
    id: "cat-education",
    number: "13",
    title: "Education Category",
    group: "Home & Categories",
    render: () => (
      <CategoryListScreen
        code="ED"
        category="Education"
        countText="5 documents"
        items={["10th Marksheet", "12th Marksheet", "UG Marksheet", "School TC", "UG TC"]}
      />
    ),
  },
  {
    id: "cat-finance",
    number: "14",
    title: "Finance Category",
    group: "Home & Categories",
    render: () => (
      <CategoryListScreen
        code="₹"
        category="Finance"
        countText="3 documents"
        items={["Bank Passbook", "Debit Card", "Credit Card"]}
      />
    ),
  },
  {
    id: "cat-medical",
    number: "15",
    title: "Medical Category",
    group: "Home & Categories",
    render: () => (
      <CategoryListScreen
        code="ME"
        category="Medical"
        countText="2 documents"
        items={["Checkup Report", "Health Insurance"]}
      />
    ),
  },

  {
    id: "upload",
    number: "16",
    title: "Upload Document",
    group: "Document Management",
    render: () => <UploadDocumentScreen />,
  },
  {
    id: "search",
    number: "17",
    title: "Search Screen",
    group: "Document Management",
    render: () => <SearchScreen />,
  },
  {
    id: "search-results",
    number: "18",
    title: "Search Results",
    group: "Document Management",
    render: () => <SearchResultScreen />,
  },
  {
    id: "recently-viewed",
    number: "19",
    title: "Recently Viewed",
    group: "Document Management",
    render: () => <RecentlyViewedScreen />,
  },
  {
    id: "review-front",
    number: "20",
    title: "Review & Save – Front",
    group: "Document Management",
    render: () => <DocumentInspectionScreen mode="review" side="front" />,
  },
  {
    id: "review-back",
    number: "21",
    title: "Review & Save – Back",
    group: "Document Management",
    render: () => <DocumentInspectionScreen mode="review" side="back" />,
  },
  {
    id: "view-front",
    number: "22",
    title: "View Document – Front",
    group: "Document Management",
    render: () => <DocumentInspectionScreen mode="view" side="front" />,
  },
  {
    id: "view-back",
    number: "23",
    title: "View Document – Back",
    group: "Document Management",
    render: () => <DocumentInspectionScreen mode="view" side="back" />,
  },

  {
    id: "upload-success",
    number: "24",
    title: "File Uploaded Success",
    group: "Success & Settings",
    render: () => <UploadSuccessScreen />,
  },
  {
    id: "settings",
    number: "25",
    title: "Settings & Profile",
    group: "Success & Settings",
    render: () => <SettingsScreen />,
  },
];

const SCREEN_GROUPS: { group: ScreenGroup; subtitle: string }[] = [
  { group: "Authentication", subtitle: "Splash, onboarding, account creation, recovery, and PIN security" },
  { group: "Home & Categories", subtitle: "Primary dashboard, family workspace switcher, and category lists" },
  { group: "Document Management", subtitle: "Upload options, search, history, review & save, and front/back previews" },
  { group: "Success & Settings", subtitle: "Upload confirmation, user profile, preferences, and security settings" },
];

export function DocumentKeeperHighFidelityUI() {
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const inspectedScreen = inspectedId ? ALL_SCREENS.find((item) => item.id === inspectedId) : null;

  useEffect(() => {
    if (!inspectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInspectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedId]);

  return (
    <div className="dk-inter space-y-6">
      <p className="-mt-3 !mb-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
        Complete high-fidelity UI design presentation board covering all 25 Document Keeper screens inside consistent smartphone mockups. Click any screen to inspect it enlarged.
      </p>

      <BlurFade inView yOffset={8}>
        <div className="space-y-10 rounded-3xl border border-blue-200/90 bg-[#F4F6FA] p-5 shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60 sm:p-7">
          {SCREEN_GROUPS.map(({ group, subtitle }) => {
            const screens = ALL_SCREENS.filter((item) => item.group === group);
            return (
              <section key={group} aria-label={group} className="space-y-5">
                <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/90 pb-3">
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-[#070707] sm:text-lg">
                      {group}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6E6E6F]">{subtitle}</p>
                  </div>
                  <span className="rounded-full bg-[#E3EDF9] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F4C96]">
                    {screens.length} {screens.length === 1 ? "screen" : "screens"}
                  </span>
                </header>

                <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                  {screens.map((screen) => (
                    <MobileFrame
                      key={screen.id}
                      number={screen.number}
                      title={screen.title}
                      onInspect={() => setInspectedId(screen.id)}
                    >
                      {screen.render()}
                    </MobileFrame>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </BlurFade>

      {inspectedScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectedScreen.title} enlarged mockup`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setInspectedId(null)}
        >
          <div
            className="dk-inter flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#E3EDF9] px-2 py-0.5 font-mono text-xs font-semibold text-[#0F4C96]">
                  {inspectedScreen.number}
                </span>
                <h4 className="text-base font-bold text-[#070707]">{inspectedScreen.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setInspectedId(null)}
                aria-label="Close enlarged screen preview"
                className="grid size-8 cursor-pointer place-items-center rounded-full border border-slate-200 text-[#252525] transition-colors hover:bg-slate-100"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="w-[260px] rounded-[2.4rem] border border-zinc-400 bg-zinc-900 p-[7px] shadow-xl">
              <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2rem] border border-zinc-200 bg-white">
                {inspectedScreen.render()}
                <div
                  className="pointer-events-none absolute left-1/2 top-2 z-20 h-4 w-[32%] -translate-x-1/2 rounded-full bg-black"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
