"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BatteryFull,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Delete,
  Eye,
  FolderOpen,
  Home,
  Info,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Settings,
  Share2,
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
  DocumentKeeperAppIcon,
  DocumentKeeperLogo,
  GoogleGlyph,
  WhatsAppGlyph,
} from "@/components/document-keeper-design-system";

export type WireframeScreenId =
  | "splash"
  | "login"
  | "signup"
  | "home"
  | "profile"
  | "categories"
  | "upload"
  | "preview"
  | "search"
  | "recent"
  | "settings"
  | "security";

type ScreenMeta = {
  id: WireframeScreenId;
  label: string;
  render: () => ReactNode;
};

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-3 pt-2 pb-1 text-[7px] font-semibold text-[#070707]">
      <span>9:41</span>
      <div className="flex items-center gap-1 text-[#070707]" aria-hidden="true">
        <span className="flex items-end gap-[1px]">
          <span className="h-[3px] w-[1.5px] rounded-xs bg-current" />
          <span className="h-[4.5px] w-[1.5px] rounded-xs bg-current" />
          <span className="h-[6px] w-[1.5px] rounded-xs bg-current" />
        </span>
        <Wifi size={8} strokeWidth={2.2} />
        <BatteryFull size={9} strokeWidth={2} />
      </div>
    </div>
  );
}

function PhoneBottomNav({ active }: { active: "Home" | "Upload" | "Settings" | "none" }) {
  const items = [
    { key: "Home" as const, icon: Home, label: "Home" },
    { key: "Upload" as const, icon: Upload, label: "Upload" },
    { key: "Settings" as const, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="mt-auto grid grid-cols-3 border-t border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5">
      {items.map(({ key, icon: Icon, label }) => {
        const isActive = active === key;
        return (
          <div key={key} className="flex flex-col items-center gap-0.5">
            <span
              className={`grid h-4 w-7 place-items-center rounded-full ${
                isActive ? "bg-[#E5E5E5] text-[#070707]" : "text-[#6E6E6F]"
              }`}
            >
              <Icon size={9} strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
            </span>
            <span
              className={`text-[6px] ${
                isActive ? "font-semibold text-[#070707]" : "text-[#6E6E6F]"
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

function ScreenTopBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5">
      <ArrowLeft size={9} className="shrink-0 text-[#070707]" aria-hidden="true" />
      <span className="text-[9px] font-semibold text-[#070707]">{title}</span>
    </div>
  );
}

function SplashScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-between px-4 py-6 text-center">
      <div />
      <div className="flex flex-col items-center gap-2.5">
        <div className="grayscale">
          <DocumentKeeperAppIcon size={42} />
        </div>
        <div>
          <p className="text-[11px] font-bold tracking-tight text-[#070707]">Document Keeper</p>
          <p className="mt-0.5 text-[5.5px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6F]">
            SECURE DIGITAL ARCHIVING
          </p>
        </div>
      </div>
      <div className="w-full space-y-2">
        <p className="text-[7.5px] font-semibold text-[#070707]">Your Documents, One Safe Place.</p>
        <div className="mx-auto w-full rounded-lg bg-[#1F1F1F] py-1.5 text-[7.5px] font-medium text-white">
          Get Started
        </div>
      </div>
    </div>
  );
}

function LoginScreen() {
  return (
    <div className="flex h-full flex-col px-3.5 pb-3 pt-1">
      <ArrowLeft size={9} className="text-[#070707]" aria-hidden="true" />
      <div className="mt-2.5">
        <p className="text-[11px] font-bold text-[#070707]">Welcome Back</p>
        <p className="mt-0.5 text-[6.5px] leading-2.5 text-[#6E6E6F]">
          Sign in to access your important documents, safe and organized.
        </p>
      </div>

      <div className="mt-3 space-y-2">
        <div>
          <p className="mb-0.5 text-[6.5px] font-medium text-[#070707]">Email Address</p>
          <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F5F5] px-2 py-1.5 text-[6.5px] text-[#6E6E6F]">
            Enter your email address
          </div>
        </div>
        <div>
          <p className="mb-0.5 text-[6.5px] font-medium text-[#070707]">Password</p>
          <div className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#F5F5F5] px-2 py-1.5 text-[6.5px] text-[#6E6E6F]">
            <span>Enter your password</span>
            <Eye size={8} aria-hidden="true" />
          </div>
          <p className="mt-0.5 text-right text-[6px] font-medium text-[#262626]">Forgot password?</p>
        </div>
      </div>

      <div className="mt-2.5 rounded-lg bg-[#1F1F1F] py-1.5 text-center text-[7.5px] font-medium text-white">
        Sign In
      </div>

      <div className="my-2 flex items-center gap-1.5 text-[5.5px] text-[#6E6E6F]">
        <span className="h-px flex-1 bg-[#D9D9D9]" />
        <span>Or continue with</span>
        <span className="h-px flex-1 bg-[#D9D9D9]" />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] py-1 text-[6.5px] font-medium text-[#070707]">
          <span className="scale-55 grayscale"><GoogleGlyph /></span>
          <span>Continue with Google</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] py-1 text-[6.5px] font-medium text-[#070707]">
          <span className="scale-55 grayscale"><AppleGlyph /></span>
          <span>Continue with Apple</span>
        </div>
      </div>

      <p className="mt-auto text-center text-[6px] text-[#6E6E6F]">
        Don&apos;t have an account? <span className="font-semibold text-[#070707]">Sign up</span>
      </p>
    </div>
  );
}

function SignUpScreen() {
  return (
    <div className="flex h-full flex-col px-3.5 pb-3 pt-1">
      <ArrowLeft size={9} className="text-[#070707]" aria-hidden="true" />
      <div className="mt-2.5">
        <p className="text-[11px] font-bold text-[#070707]">Create Account</p>
        <p className="mt-0.5 text-[6.5px] leading-2.5 text-[#6E6E6F]">
          Sign up to keep your important documents safe and organized.
        </p>
      </div>

      <div className="mt-3.5 space-y-2">
        <div>
          <p className="mb-0.5 text-[6.5px] font-medium text-[#070707]">Email Address</p>
          <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F5F5] px-2 py-1.5 text-[6.5px] text-[#6E6E6F]">
            Enter your email address
          </div>
        </div>
        <div className="rounded-lg bg-[#1F1F1F] py-1.5 text-center text-[7.5px] font-medium text-white">
          Continue with Email
        </div>
      </div>

      <div className="my-2.5 flex items-center gap-1.5 text-[5.5px] text-[#6E6E6F]">
        <span className="h-px flex-1 bg-[#D9D9D9]" />
        <span>Or continue with</span>
        <span className="h-px flex-1 bg-[#D9D9D9]" />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] py-1.5 text-[6.5px] font-medium text-[#070707]">
          <span className="scale-55 grayscale"><GoogleGlyph /></span>
          <span>Continue with Google</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] py-1.5 text-[6.5px] font-medium text-[#070707]">
          <span className="scale-55 grayscale"><AppleGlyph /></span>
          <span>Continue with Apple</span>
        </div>
      </div>

      <div className="mt-auto space-y-1">
        <div className="flex items-center justify-center gap-1 text-[5.5px] text-[#262626]">
          <ShieldCheck size={7} aria-hidden="true" />
          <span>Your documents stay private and encrypted</span>
        </div>
        <p className="text-center text-[6px] text-[#6E6E6F]">
          Already have an account? <span className="font-semibold text-[#070707]">Sign in</span>
        </p>
      </div>
    </div>
  );
}

function HomeScreen() {
  const categories = [
    { code: "ID", label: "Identity" },
    { code: "ED", label: "Education" },
    { code: "₹", label: "Finance" },
    { code: "ME", label: "Medical" },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2 px-3 pt-1">
        <div>
          <p className="text-[10px] font-bold text-[#070707]">Document Keeper</p>
          <p className="text-[6px] text-[#6E6E6F]">Everything in one place</p>
        </div>

        <div className="inline-flex items-center gap-1 text-[7px] font-semibold text-[#070707]">
          <span>My Documents</span>
          <ChevronDown size={8} aria-hidden="true" />
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#F5F5F5] px-2 py-1 text-[6.5px] text-[#6E6E6F]">
          <Search size={8} aria-hidden="true" />
          <span>Search all documents</span>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[7px] font-semibold text-[#070707]">Browse categories</span>
            <span className="text-[6px] font-medium text-[#525252]">See all →</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {categories.map((cat) => (
              <div
                key={cat.label}
                className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] p-1.5"
              >
                <div className="flex items-center gap-1.5">
                  <span className="grid size-5 place-items-center rounded-md bg-[#E5E5E5] text-[6.5px] font-bold text-[#171717]">
                    {cat.code}
                  </span>
                  <span className="text-[6.5px] font-medium text-[#070707]">{cat.label}</span>
                </div>
                <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[7px] font-semibold text-[#070707]">Recently viewed</span>
            <span className="text-[6px] font-medium text-[#525252]">All →</span>
          </div>
          <div className="space-y-1">
            {[
              { code: "ID", title: "Aadhar card", meta: "Identity · 12 may 2026" },
              { code: "₹", title: "Passbook", meta: "Finance · 12 may 2026" },
            ].map((doc) => (
              <div
                key={doc.title}
                className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1"
              >
                <div className="flex items-center gap-1.5">
                  <span className="grid size-4 place-items-center rounded bg-[#E5E5E5] text-[6px] font-bold text-[#171717]">
                    {doc.code}
                  </span>
                  <div>
                    <p className="text-[6.5px] font-medium text-[#070707]">{doc.title}</p>
                    <p className="text-[5px] text-[#6E6E6F]">{doc.meta}</p>
                  </div>
                </div>
                <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <PhoneBottomNav active="Home" />
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2 px-3 pt-1">
        <div>
          <p className="text-[10px] font-bold text-[#070707]">Document Keeper</p>
          <p className="text-[6px] text-[#6E6E6F]">Family &amp; Profile Workspace</p>
        </div>

        <div className="space-y-1 rounded-xl border border-[#D4D4D4] bg-[#F4F4F4] p-2">
          <div className="flex items-center justify-between text-[7px] font-semibold text-[#070707]">
            <span className="inline-flex items-center gap-1">
              <User size={8} className="text-[#171717]" aria-hidden="true" />
              My Documents
            </span>
            <ChevronDown size={8} className="text-[#6E6E6F]" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#D9D9D9] bg-white px-2 py-1 text-[7px] font-semibold text-[#070707]">
            <span className="inline-flex items-center gap-1">
              <User size={8} aria-hidden="true" />
              Arjun
            </span>
            <Check size={8} aria-hidden="true" />
          </div>
          <div className="flex items-center gap-1 rounded-md border border-dashed border-[#A3A3A3] bg-white px-2 py-1 text-[6.5px] font-medium text-[#262626]">
            <Plus size={7} aria-hidden="true" />
            <span>Add Family Member</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {[
            { code: "ID", label: "Identity" },
            { code: "ED", label: "Education" },
          ].map((cat) => (
            <div
              key={cat.label}
              className="flex items-center gap-1.5 rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] p-1.5"
            >
              <span className="grid size-5 place-items-center rounded-md bg-[#E5E5E5] text-[6.5px] font-bold text-[#171717]">
                {cat.code}
              </span>
              <span className="text-[6.5px] font-medium text-[#070707]">{cat.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded bg-[#E5E5E5] text-[6px] font-bold text-[#171717]">
              ID
            </span>
            <div>
              <p className="text-[6.5px] font-medium text-[#070707]">Aadhar card</p>
              <p className="text-[5px] text-[#6E6E6F]">Identity · 12 may 2026</p>
            </div>
          </div>
          <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
        </div>
      </div>
      <PhoneBottomNav active="Home" />
    </div>
  );
}

function CategoriesScreen() {
  const items = ["Aadhar Card", "PAN Card", "Voter ID", "Driving Licence", "Passport"];

  return (
    <div className="flex h-full flex-col">
      <ScreenTopBar title="Category List" />
      <div className="space-y-1.5 px-3">
        <div className="flex items-center gap-2 rounded-lg border border-[#D9D9D9] bg-[#F4F4F4] p-2">
          <span className="grid size-6 place-items-center rounded-md bg-[#1F1F1F] text-[7px] font-bold text-white">
            ID
          </span>
          <div>
            <p className="text-[7.5px] font-semibold text-[#070707]">Identity</p>
            <p className="text-[5.5px] text-[#6E6E6F]">5 documents</p>
          </div>
        </div>

        <div className="space-y-1">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="grid size-4 place-items-center rounded bg-[#E5E5E5] text-[5.5px] font-bold text-[#171717]">
                  ID
                </span>
                <span className="text-[6.5px] font-medium text-[#070707]">{item}</span>
              </div>
              <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1 rounded-lg border border-[#D9D9D9] bg-[#E5E5E5] py-1.5 text-[6.5px] font-medium text-[#070707]">
          <Plus size={7} className="text-[#171717]" aria-hidden="true" />
          <span>Add document type</span>
        </div>
      </div>
      <PhoneBottomNav active="Home" />
    </div>
  );
}

function UploadScreen() {
  const methods = [
    {
      title: "Take a Photo",
      desc: "Capture a document using your camera.",
      icon: <Camera size={10} className="text-[#171717]" aria-hidden="true" />,
    },
    {
      title: "Browse Files",
      desc: "Choose PDFs and images from your device.",
      icon: <FolderOpen size={10} className="text-[#171717]" aria-hidden="true" />,
    },
    {
      title: "Import from WhatsApp",
      desc: "Import documents shared through WhatsApp.",
      icon: <span className="scale-55 text-[#171717]"><WhatsAppGlyph /></span>,
    },
  ];

  return (
    <div className="flex h-full flex-col">
      <ScreenTopBar title="Upload document" />
      <div className="space-y-2 px-3 pt-1">
        <p className="text-[6.5px] leading-2.5 text-[#6E6E6F]">
          Upload your documents with ease. Choose your preferred method to add files securely.
        </p>

        <div className="space-y-1.5 pt-1">
          {methods.map((method) => (
            <div
              key={method.title}
              className="flex items-start gap-2 rounded-xl border border-[#D9D9D9] bg-[#FAFAFA] p-2"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#E5E5E5]">
                {method.icon}
              </span>
              <div className="min-w-0">
                <p className="text-[7px] font-semibold text-[#070707]">{method.title}</p>
                <p className="mt-0.5 text-[5.5px] leading-2 text-[#6E6E6F]">{method.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <PhoneBottomNav active="Upload" />
    </div>
  );
}

function DocumentPreviewScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenTopBar title="View document" />
      <div className="space-y-2 px-3">
        <div className="overflow-hidden rounded-xl border border-[#D9D9D9] bg-white shadow-2xs">
          <div className="h-1 w-full bg-gradient-to-r from-[#404040] via-[#D4D4D4] to-[#171717]" />
          <div className="p-2">
            <div className="flex items-center justify-between border-b border-[#D9D9D9] pb-1 text-[5px] font-semibold text-[#070707]">
              <span>GOVERNMENT OF INDIA</span>
              <span className="rounded bg-[#E5E5E5] px-1 text-[#171717]">UIDAI</span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="grid size-8 shrink-0 place-items-center rounded bg-[#EAEAEA] text-[#525252]">
                <User size={13} aria-hidden="true" />
              </div>
              <div className="min-w-0 text-[5.5px] leading-2.5 text-[#252525]">
                <p className="text-[6.5px] font-bold text-[#070707]">Kabir Sharma</p>
                <p>DOB: 14/08/1996</p>
                <p>Gender: MALE</p>
              </div>
            </div>
            <p className="mt-1.5 rounded bg-[#F4F4F4] py-0.5 text-center font-mono text-[6px] font-bold text-[#070707]">
              9182 3746 5109 2837
            </p>
          </div>
        </div>

        <p className="text-center text-[5.5px] text-[#6E6E6F]">2 pages · 1.5 MB</p>

        <div className="space-y-1">
          <div className="rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1">
            <p className="text-[5px] text-[#6E6E6F]">Category</p>
            <p className="text-[6.5px] font-medium text-[#070707]">Identity</p>
          </div>
          <div className="rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1">
            <p className="text-[5px] text-[#6E6E6F]">Document Name</p>
            <p className="text-[6.5px] font-medium text-[#070707]">Aadhar card</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1 pt-0.5 text-center text-[5.5px] font-medium">
          <div className="flex flex-col items-center gap-0.5 rounded-lg border border-[#D9D9D9] bg-[#F4F4F4] py-1 text-[#171717]">
            <Pencil size={8} aria-hidden="true" />
            <span>Edit</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 rounded-lg border border-[#D9D9D9] bg-[#F4F4F4] py-1 text-[#171717]">
            <Share2 size={8} aria-hidden="true" />
            <span>Share</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 rounded-lg border border-[#D9D9D9] bg-[#E5E5E5] py-1 text-[#070707]">
            <Trash2 size={8} aria-hidden="true" />
            <span>Delete</span>
          </div>
        </div>
      </div>
      <PhoneBottomNav active="Home" />
    </div>
  );
}

function SearchScreen() {
  const recentQueries = ["Aadhar card", "PAN card", "Debit card", "10th marksheet"];

  return (
    <div className="flex h-full flex-col">
      <ScreenTopBar title="Search" />
      <div className="space-y-2 px-3">
        <div className="flex items-center gap-1.5 rounded-lg border border-[#525252] bg-[#F5F5F5] px-2 py-1.5 text-[6.5px] text-[#070707]">
          <Search size={8} className="text-[#171717]" aria-hidden="true" />
          <span>Aadhar card</span>
        </div>

        <div>
          <p className="mb-1 text-[6.5px] font-semibold text-[#070707]">Search Result</p>
          <div className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="grid size-4 place-items-center rounded bg-[#E5E5E5] text-[5.5px] font-bold text-[#171717]">
                ID
              </span>
              <div>
                <p className="text-[6.5px] font-medium text-[#070707]">Aadhar card</p>
                <p className="text-[5px] text-[#6E6E6F]">Identity · 12 may 2026</p>
              </div>
            </div>
            <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
          </div>
        </div>

        <div>
          <p className="mb-1 text-[6.5px] font-semibold text-[#070707]">Recent searches</p>
          <div className="space-y-1">
            {recentQueries.map((query) => (
              <div key={query} className="flex items-center justify-between text-[6.5px] text-[#252525]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={7} className="text-[#6E6E6F]" aria-hidden="true" />
                  {query}
                </span>
                <X size={7} className="text-[#6E6E6F]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <PhoneBottomNav active="Home" />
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
    <div className="flex h-full flex-col">
      <ScreenTopBar title="Recently viewed" />
      <div className="space-y-1.5 px-3">
        {docs.map((doc) => (
          <div
            key={doc.title}
            className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5"
          >
            <div className="flex items-center gap-1.5">
              <span className="grid size-4 place-items-center rounded bg-[#E5E5E5] text-[5.5px] font-bold text-[#171717]">
                {doc.code}
              </span>
              <div>
                <p className="text-[6.5px] font-medium text-[#070707]">{doc.title}</p>
                <p className="text-[5px] text-[#6E6E6F]">{doc.meta}</p>
              </div>
            </div>
            <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
          </div>
        ))}
      </div>
      <PhoneBottomNav active="Home" />
    </div>
  );
}

function SettingsScreen() {
  const rows = [
    { label: "Customize category", icon: FolderOpen },
    { label: "Passwords", icon: Lock },
    { label: "Trust & Security", icon: ShieldCheck },
    { label: "About us", icon: Info },
    { label: "Log out", icon: LogOut },
  ];

  return (
    <div className="flex h-full flex-col">
      <ScreenTopBar title="Settings" />
      <div className="space-y-2 px-3">
        <div className="flex items-center gap-2 rounded-xl border border-[#D9D9D9] bg-[#FAFAFA] p-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#E5E5E5] text-[#171717]">
            <User size={12} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[7.5px] font-semibold text-[#070707]">Kabir Sharma</p>
            <p className="truncate text-[5.5px] text-[#6E6E6F]">kabir.sharma@gmail.com</p>
          </div>
        </div>

        <div className="space-y-1">
          {rows.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-lg border border-[#D9D9D9] bg-[#FAFAFA] px-2 py-1.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[6.5px] font-medium text-[#070707]">
                <Icon size={8} className="text-[#262626]" aria-hidden="true" />
                {label}
              </span>
              <ChevronRight size={7} className="text-[#6E6E6F]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <PhoneBottomNav active="Settings" />
    </div>
  );
}

function SecurityScreen() {
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div className="flex h-full flex-col items-center px-3.5 py-3 text-center">
      <div className="scale-75 grayscale">
        <DocumentKeeperLogo compact />
      </div>

      <p className="mt-2.5 text-[9.5px] font-bold text-[#070707]">Welcome Back!</p>
      <p className="mt-0.5 text-[6px] text-[#6E6E6F]">Enter your PIN to access your documents.</p>

      <div className="mt-2.5 flex items-center gap-1.5">
        {Array.from({ length: 6 }, (_, idx) => (
          <span
            key={idx}
            className={`size-2 rounded-full border ${
              idx < 2 ? "border-[#171717] bg-[#171717]" : "border-[#D4D4D4] bg-[#FAFAFA]"
            }`}
          />
        ))}
      </div>

      <div className="mt-3 grid w-full max-w-[116px] grid-cols-3 gap-1.5">
        {digits.map((digit) => (
          <div
            key={digit}
            className="grid h-6 place-items-center rounded-full bg-[#F4F4F4] text-[8px] font-semibold text-[#070707]"
          >
            {digit}
          </div>
        ))}
        <span />
        <div className="grid h-6 place-items-center rounded-full bg-[#F4F4F4] text-[8px] font-semibold text-[#070707]">
          0
        </div>
        <div className="grid h-6 place-items-center rounded-full bg-[#F4F4F4] text-[#252525]">
          <Delete size={8} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-auto text-[6.5px] font-medium text-[#171717]">Forgot PIN?</p>
    </div>
  );
}

const SCREENS: Record<WireframeScreenId, ScreenMeta> = {
  splash: { id: "splash", label: "Splash Screen", render: () => <SplashScreen /> },
  login: { id: "login", label: "Login", render: () => <LoginScreen /> },
  signup: { id: "signup", label: "Sign Up", render: () => <SignUpScreen /> },
  home: { id: "home", label: "Home Dashboard", render: () => <HomeScreen /> },
  profile: { id: "profile", label: "Profile", render: () => <ProfileScreen /> },
  categories: { id: "categories", label: "Categories", render: () => <CategoriesScreen /> },
  upload: { id: "upload", label: "Upload", render: () => <UploadScreen /> },
  preview: { id: "preview", label: "Document Preview", render: () => <DocumentPreviewScreen /> },
  search: { id: "search", label: "Search", render: () => <SearchScreen /> },
  recent: { id: "recent", label: "Recently Viewed", render: () => <RecentlyViewedScreen /> },
  settings: { id: "settings", label: "Settings", render: () => <SettingsScreen /> },
  security: { id: "security", label: "Security (PIN)", render: () => <SecurityScreen /> },
};

const SCREEN_ORDER: WireframeScreenId[] = [
  "splash",
  "login",
  "signup",
  "home",
  "categories",
  "upload",
  "preview",
  "search",
  "recent",
  "settings",
  "profile",
  "security",
];

type PlacedScreen = {
  id: WireframeScreenId;
  left: number;
  top: number;
  rotate: number;
  zIndex: number;
  blurred?: boolean;
  floatVariant?: "slow" | "gentle";
  floatDelay?: string;
};

const DESKTOP_LAYOUT: PlacedScreen[] = [
  { id: "recent", left: -24, top: -185, rotate: -19, zIndex: 5, blurred: true, floatVariant: "slow", floatDelay: "0s" },
  { id: "splash", left: 162, top: -132, rotate: -17, zIndex: 8, blurred: true, floatVariant: "gentle", floatDelay: "0.7s" },
  { id: "home", left: 348, top: -76, rotate: -18, zIndex: 18, floatVariant: "slow", floatDelay: "1.2s" },
  { id: "search", left: 536, top: -22, rotate: -20, zIndex: 6, blurred: true, floatVariant: "gentle", floatDelay: "0.4s" },

  { id: "categories", left: -116, top: 145, rotate: -19, zIndex: 12, blurred: true, floatVariant: "gentle", floatDelay: "1.5s" },
  { id: "login", left: 68, top: 196, rotate: -16, zIndex: 24, floatVariant: "slow", floatDelay: "0.3s" },
  { id: "signup", left: 256, top: 248, rotate: -18, zIndex: 28, floatVariant: "gentle", floatDelay: "1.1s" },
  { id: "preview", left: 444, top: 294, rotate: -15, zIndex: 26, floatVariant: "slow", floatDelay: "1.8s" },
  { id: "profile", left: 616, top: 215, rotate: -20, zIndex: 10, blurred: true, floatVariant: "gentle", floatDelay: "0.6s" },

  { id: "upload", left: -42, top: 515, rotate: -18, zIndex: 16, floatVariant: "slow", floatDelay: "0.9s" },
  { id: "security", left: 146, top: 562, rotate: -17, zIndex: 20, floatVariant: "gentle", floatDelay: "1.4s" },
  { id: "settings", left: 505, top: 525, rotate: -14, zIndex: 30, floatVariant: "slow", floatDelay: "0.2s" },
];

const TABLET_LAYOUT: PlacedScreen[] = [
  { id: "splash", left: 20, top: -115, rotate: -18, zIndex: 8, blurred: true, floatVariant: "slow", floatDelay: "0s" },
  { id: "home", left: 215, top: -60, rotate: -17, zIndex: 16, floatVariant: "gentle", floatDelay: "0.6s" },
  { id: "search", left: 410, top: -15, rotate: -19, zIndex: 6, blurred: true, floatVariant: "slow", floatDelay: "1.1s" },
  { id: "login", left: 32, top: 210, rotate: -16, zIndex: 24, floatVariant: "gentle", floatDelay: "0.3s" },
  { id: "preview", left: 228, top: 255, rotate: -18, zIndex: 28, floatVariant: "slow", floatDelay: "1.3s" },
  { id: "settings", left: 424, top: 295, rotate: -15, zIndex: 22, floatVariant: "gentle", floatDelay: "0.8s" },
];

const MOBILE_LAYOUT: PlacedScreen[] = [
  { id: "login", left: -14, top: 54, rotate: -10, zIndex: 12, floatVariant: "slow", floatDelay: "0s" },
  { id: "home", left: 88, top: 18, rotate: -6, zIndex: 24, floatVariant: "gentle", floatDelay: "0.5s" },
  { id: "preview", left: 186, top: 76, rotate: -11, zIndex: 18, floatVariant: "slow", floatDelay: "1s" },
];

export function MobileMockup({
  screen,
  placement,
  highlighted,
  onSelect,
  compactSize = false,
}: {
  screen: ScreenMeta;
  placement: PlacedScreen;
  highlighted: boolean;
  onSelect: (id: WireframeScreenId) => void;
  compactSize?: boolean;
}) {
  const floatClass =
    placement.floatVariant === "gentle" ? "dk-float-gentle" : "dk-float-slow";

  return (
    <div
      style={{
        left: `${placement.left}px`,
        top: `${placement.top}px`,
        zIndex: highlighted ? 45 : placement.zIndex,
        transform: `perspective(1200px) rotateX(4deg) rotateY(-4deg) rotateZ(${placement.rotate}deg)`,
      }}
      className="group absolute transition-[transform,z-index] duration-300 ease-out hover:z-50"
    >
      <div
        style={{ animationDelay: placement.floatDelay ?? "0s" }}
        className={floatClass}
      >
        <button
          type="button"
          onClick={() => onSelect(screen.id)}
          aria-label={`Inspect ${screen.label} wireframe screen`}
          className={`dk-inter relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] border bg-[#FFFFFF] text-left transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06] group-hover:border-[#171717]/45 group-hover:blur-none group-hover:opacity-100 group-hover:shadow-[0_28px_60px_-14px_rgba(15,23,42,0.22),0_10px_24px_-8px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] ${
            compactSize ? "h-[312px] w-[150px]" : "h-[356px] w-[172px]"
          } ${
            highlighted
              ? "border-[#171717] ring-2 ring-[#171717]/25 shadow-[0_28px_60px_-14px_rgba(15,23,42,0.25)] blur-none opacity-100"
              : placement.blurred
                ? "border-[#D9D9D9]/80 opacity-88 blur-[0.6px] shadow-[0_18px_38px_-14px_rgba(15,23,42,0.12)]"
                : "border-[#D9D9D9] shadow-[0_22px_48px_-14px_rgba(15,23,42,0.16),0_6px_18px_-6px_rgba(15,23,42,0.08)]"
          }`}
        >
          <StatusBar />
          <div className="min-h-0 flex-1 overflow-hidden grayscale">{screen.render()}</div>
          <div className="flex justify-center pb-1.5 pt-1" aria-hidden="true">
            <span className="h-[3px] w-12 rounded-full bg-[#070707]/15" />
          </div>
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-[#171717] px-2 py-0.5 text-[8px] font-semibold text-white opacity-0 shadow-xs transition-opacity duration-200 group-hover:opacity-100">
            {screen.label}
          </span>
        </button>
      </div>
    </div>
  );
}

export function DocumentKeeperWireframe() {
  const [selectedScreen, setSelectedScreen] = useState<WireframeScreenId | null>(null);
  const activeScreen = selectedScreen ? SCREENS[selectedScreen] : null;

  return (
    <div className="space-y-5">
      <p className="-mt-3 !mb-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
        A monochrome diagonal mobile wireframe presentation of the Document Keeper application screens, showcasing authentication, document categorization, upload, preview, search, family profiles, and security flows.
      </p>

      <BlurFade inView yOffset={8}>
        <div className="relative w-full overflow-hidden rounded-3xl border border-blue-200/90 bg-[#FFFFFF] shadow-sm shadow-blue-950/[0.03] dark:border-blue-900/60">
          {/* Desktop: 12 tilted overlapping screens */}
          <div
            className="relative hidden h-[760px] w-full overflow-hidden bg-[#FFFFFF] lg:block"
            role="region"
            aria-label="Document Keeper diagonal wireframe showcase on desktop"
          >
            {DESKTOP_LAYOUT.map((placement) => (
              <MobileMockup
                key={placement.id}
                screen={SCREENS[placement.id]}
                placement={placement}
                highlighted={selectedScreen === placement.id}
                onSelect={(id) => setSelectedScreen((prev) => (prev === id ? null : id))}
              />
            ))}
          </div>

          {/* Tablet: 6 tilted overlapping screens */}
          <div
            className="relative hidden h-[600px] w-full overflow-hidden bg-[#FFFFFF] sm:block lg:hidden"
            role="region"
            aria-label="Document Keeper diagonal wireframe showcase on tablet"
          >
            {TABLET_LAYOUT.map((placement) => (
              <MobileMockup
                key={placement.id}
                screen={SCREENS[placement.id]}
                placement={placement}
                highlighted={selectedScreen === placement.id}
                onSelect={(id) => setSelectedScreen((prev) => (prev === id ? null : id))}
                compactSize
              />
            ))}
          </div>

          {/* Mobile: 3 tilted overlapping screens */}
          <div
            className="relative block h-[430px] w-full overflow-hidden bg-[#FFFFFF] sm:hidden"
            role="region"
            aria-label="Document Keeper diagonal wireframe showcase on mobile"
          >
            {MOBILE_LAYOUT.map((placement) => (
              <MobileMockup
                key={placement.id}
                screen={SCREENS[placement.id]}
                placement={placement}
                highlighted={selectedScreen === placement.id}
                onSelect={(id) => setSelectedScreen((prev) => (prev === id ? null : id))}
                compactSize
              />
            ))}
          </div>
        </div>
      </BlurFade>

      <div className="flex flex-wrap items-center gap-2">
        {SCREEN_ORDER.map((id) => {
          const isSelected = selectedScreen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedScreen((prev) => (prev === id ? null : id))}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                isSelected
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-500 hover:bg-neutral-100"
              }`}
            >
              {SCREENS[id].label}
            </button>
          );
        })}
      </div>

      {activeScreen && (
        <div className="dk-inter flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#D9D9D9] bg-[#FAFAFA] p-5 sm:flex-row sm:p-7">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-flex rounded-full bg-[#E5E5E5] px-3 py-1 text-[11px] font-semibold text-[#171717]">
              Selected Wireframe Screen
            </span>
            <h3 className="text-xl font-bold text-[#070707]">{activeScreen.label}</h3>
            <p className="max-w-md text-xs leading-6 text-[#6E6E6F]">
              Black-and-white wireframe preview rendered directly with reusable Document Keeper React components and Inter typography.
            </p>
            <button
              type="button"
              onClick={() => setSelectedScreen(null)}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D9D9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#070707] transition-colors hover:border-[#171717]/40 hover:bg-[#F4F4F4]"
            >
              <X size={13} aria-hidden="true" />
              Close preview
            </button>
          </div>

          <div className="flex h-[390px] w-[190px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-[#D9D9D9] bg-[#FFFFFF] shadow-[0_24px_54px_-16px_rgba(15,23,42,0.18)]">
            <StatusBar />
            <div className="min-h-0 flex-1 overflow-hidden grayscale">{activeScreen.render()}</div>
            <div className="flex justify-center pb-1.5 pt-1" aria-hidden="true">
              <span className="h-[3px] w-14 rounded-full bg-[#070707]/15" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
