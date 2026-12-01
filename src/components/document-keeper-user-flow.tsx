"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { Expand, Focus, Minus, Plus, Shrink } from "lucide-react";

export type FlowNodeData = { label: string; kind?: "start" | "screen" | "decision" | "label" };
export type FlowNode = Node<FlowNodeData>;

const node = (id: string, label: string, x: number, y: number, kind: FlowNodeData["kind"] = "screen"): FlowNode => ({
  id,
  type: "userFlow",
  position: { x, y },
  data: { label, kind },
  className: "ia-flow-node",
  draggable: false,
  selectable: false,
});

const nodes: FlowNode[] = [
  node("splash", "Splash Screen", 0, 360, "start"),
  node("get-started", "Get Started Screen", 230, 360),
  node("new-existing", "New / Existing\nUsers", 470, 350, "decision"),
  node("sign-up", "Sign Up Screen", 730, 205),
  node("verify-email", "Verify email", 960, 205),
  node("setup-pin", "Set up PIN", 1190, 205),
  node("sign-in", "Sign In Screen", 730, 475),
  node("social-sign-in", "Social Sign In\nGoogle / Apple", 730, 655),
  node("forgot-password", "Forgot Password", 730, 825),
  node("password-recovery", "Password Recovery Screen", 960, 825),
  node("enter-pin", "Enter PIN", 960, 475),
  node("pin-correct", "PIN correct?", 1190, 465, "decision"),
  node("home", "Home Screen", 1450, 475),

  node("browse-categories", "Browse Categories\nIdentity / Education / Finance / Medical", 1710, 95),
  node("category-list", "Category List Screen\nSelected Category", 1950, 95),
  node("select-saved", "Select Saved Document", 2190, 95),
  node("category-view-document", "View Document", 2430, 95),
  node("add-document-type", "Add Document Type", 1710, 260),

  node("search", "Search", 1710, 390),
  node("search-page", "Search page", 1950, 390),
  node("search-results", "Search Results", 2190, 390),
  node("search-view-document", "View Document", 2430, 390),

  node("upload", "Upload", 1710, 650),
  node("upload-document", "Upload Document\nTake photo / Browse files / WhatsApp", 1950, 650),
  node("select-documents", "Select Documents", 2190, 650),
  node("review-save", "Review & Save\nPreview / Select category / Select document name", 2430, 650),
  node("save-document", "Save Document", 2670, 650),
  node("upload-confirmation", "Uploaded confirmation\nscreen", 2910, 640, "decision"),
  node("view-done", "View Document / Done", 3160, 650),
  node("open-stored", "Open Stored Document", 3400, 650),
  node("return-home", "Return Home", 3160, 835),

  node("recently-viewed", "Recently Viewed", 1710, 935),
  node("recently-viewed-list", "Recently Viewed List\nPreviously opened documents", 1950, 935),
  node("recent-view-document", "View Document", 2190, 935),

  node("settings", "Settings", 1710, 1170),
  node("settings-screen", "Settings Screen\nProfile / Passwords / Customize category / Trust & Security / Logout", 1950, 1170),
];

const edge = (source: string, target: string, label?: string, options: Partial<Edge> = {}): Edge => ({
  id: `${source}-${target}`,
  source,
  target,
  type: "smoothstep",
  animated: true,
  label,
  labelStyle: { fill: "#1e3a8a", fontSize: 10, fontWeight: 600 },
  labelBgStyle: { fill: "#eff6ff", fillOpacity: 0.95 },
  labelBgPadding: [5, 3],
  markerEnd: { type: MarkerType.ArrowClosed, color: "#3b82f6", width: 14, height: 14 },
  style: { stroke: "#60a5fa", strokeWidth: 1.5 },
  ...options,
});

const edges: Edge[] = [
  edge("splash", "get-started"),
  edge("get-started", "new-existing"),
  edge("new-existing", "sign-up", "New"),
  edge("new-existing", "sign-in", "Existing", { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("sign-up", "verify-email"),
  edge("verify-email", "setup-pin"),
  edge("setup-pin", "home", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("sign-in", "enter-pin"),
  edge("sign-in", "social-sign-in", "Google / Apple", { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("social-sign-in", "enter-pin", undefined, { sourceHandle: "right-out", targetHandle: "bottom-in" }),
  edge("sign-in", "forgot-password", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("forgot-password", "password-recovery"),
  edge("enter-pin", "pin-correct"),
  edge("pin-correct", "home", "Correct"),
  edge("pin-correct", "enter-pin", "Incorrect", { sourceHandle: "bottom-out", targetHandle: "bottom-in" }),

  edge("home", "browse-categories", undefined, { sourceHandle: "top-out", targetHandle: "top-in" }),
  edge("browse-categories", "category-list"),
  edge("category-list", "select-saved"),
  edge("select-saved", "category-view-document"),
  edge("add-document-type", "category-list", undefined, { sourceHandle: "right-out", targetHandle: "bottom-in" }),

  edge("home", "search"),
  edge("search", "search-page"),
  edge("search-page", "search-results"),
  edge("search-results", "search-view-document", "Selected document"),

  edge("home", "upload", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("upload", "upload-document"),
  edge("upload-document", "select-documents"),
  edge("select-documents", "review-save"),
  edge("review-save", "save-document"),
  edge("save-document", "upload-confirmation"),
  edge("upload-confirmation", "view-done", "Success"),
  edge("view-done", "open-stored", "View Document"),
  edge("view-done", "return-home", "Done", { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("upload-confirmation", "upload-document", "Failed", { sourceHandle: "bottom-out", targetHandle: "bottom-in" }),

  edge("home", "recently-viewed", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("recently-viewed", "recently-viewed-list"),
  edge("recently-viewed-list", "recent-view-document", "Selected document"),
  edge("home", "settings", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  edge("settings", "settings-screen"),
];

export function UserFlowNode({ data }: NodeProps<FlowNode>) {
  const kind = data.kind ?? "screen";
  if (kind === "label") return <div className="ia-node w-[210px] bg-transparent px-1 py-2 text-center text-sm font-semibold text-blue-950 shadow-none dark:bg-transparent dark:text-blue-100"><span className="whitespace-pre-line">{data.label}</span></div>;
  if (kind === "decision") return <div className="ia-node relative grid h-[92px] w-[184px] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)] place-items-center bg-white px-8 text-center text-[10px] font-semibold leading-4 text-blue-950 shadow-sm dark:bg-slate-950 dark:text-blue-100">
    <Handle type="target" position={Position.Left} id="left-in" className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <Handle type="source" position={Position.Right} id="right-out" className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <Handle type="target" position={Position.Top} id="top-in" className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <Handle type="source" position={Position.Bottom} id="bottom-out" className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <Handle type="target" position={Position.Bottom} id="bottom-in" className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <span className="whitespace-pre-line">{data.label}</span>
  </div>;

  return <div className={`ia-node relative flex min-h-[62px] w-[190px] items-center rounded-2xl border px-4 py-3 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${kind === "start" ? "justify-center rounded-full border-blue-950 bg-blue-950 text-white dark:border-blue-700 dark:bg-blue-900" : "justify-center border-blue-900 bg-blue-900 text-white dark:border-blue-700 dark:bg-blue-800"}`}>
    <Handle type="target" position={Position.Left} id="left-in" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="source" position={Position.Left} id="left-out" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="target" position={Position.Right} id="right-in" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="source" position={Position.Right} id="right-out" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="source" position={Position.Top} id="top-out" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="target" position={Position.Top} id="top-in" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="source" position={Position.Bottom} id="bottom-out" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <Handle type="target" position={Position.Bottom} id="bottom-in" className="!size-2 !border-2 !border-white !bg-blue-300 dark:!border-slate-950" />
    <span className="whitespace-pre-line text-[10px] font-semibold leading-4">{data.label}</span>
  </div>;
}

export const userFlowNodeTypes = { userFlow: UserFlowNode };

export function UserFlowToolbar({ fullscreen, onFullscreen }: { fullscreen: boolean; onFullscreen: () => void }) {
  const { fitView, zoomIn, zoomOut } = useReactFlow();
  const buttonClass = "inline-flex h-9 items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-blue-900 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-blue-950";
  return <Panel position="top-left" className="!m-3 !flex !flex-wrap gap-2 rounded-2xl border border-blue-100 bg-white/95 p-2 shadow-lg shadow-blue-950/5 backdrop-blur dark:border-blue-900 dark:bg-slate-950/95">
    <button type="button" className={buttonClass} onClick={() => void fitView({ padding: 0.14, duration: 420, maxZoom: 0.9 })}><Focus size={14} /> Fit view</button>
    <button type="button" className={buttonClass} onClick={() => void zoomIn({ duration: 180 })} aria-label="Zoom in"><Plus size={14} /></button>
    <button type="button" className={buttonClass} onClick={() => void zoomOut({ duration: 180 })} aria-label="Zoom out"><Minus size={14} /></button>
    <button type="button" className={buttonClass} onClick={onFullscreen}>{fullscreen ? <Shrink size={14} /> : <Expand size={14} />}{fullscreen ? "Exit presentation" : "Present"}</button>
  </Panel>;
}

function UserFlowCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const { fitView } = useReactFlow();

  const toggleFullscreen = useCallback(async () => {
    if (!wrapperRef.current) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await wrapperRef.current.requestFullscreen();
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === wrapperRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    const frame = window.requestAnimationFrame(() => void fitView({ padding: 0.14, duration: 320, maxZoom: 0.9 }));
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.cancelAnimationFrame(frame);
    };
  }, [fitView]);

  return <div ref={wrapperRef} className={`ia-flow-shell relative h-[min(74vh,880px)] min-h-[590px] w-full overflow-hidden rounded-3xl border border-blue-200/90 bg-[radial-gradient(#bfdbfe_0.7px,transparent_0.7px)] [background-size:22px_22px] dark:border-blue-900/70 dark:bg-[radial-gradient(#1e3a5f_0.7px,transparent_0.7px)] ${fullscreen ? "!h-screen !min-h-0 !rounded-none" : ""}`}>
    <ReactFlow<FlowNode, Edge>
      nodes={nodes}
      edges={edges}
      nodeTypes={userFlowNodeTypes}
      fitView
      fitViewOptions={{ padding: 0.14, maxZoom: 0.9 }}
      minZoom={0.12}
      maxZoom={1.5}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      panOnScroll
      panOnDrag
      zoomOnDoubleClick={false}
      proOptions={{ hideAttribution: true }}
      className="!bg-transparent"
    >
      <Background variant={BackgroundVariant.Dots} gap={22} size={0.8} color="#93c5fd" />
      <Controls showInteractive={false} className="!overflow-hidden !rounded-xl !border-blue-200 !bg-white !shadow-md dark:!border-blue-900 dark:!bg-slate-950" />
      <MiniMap pannable zoomable nodeColor={(item) => item.data.kind === "decision" ? "#bfdbfe" : item.data.kind === "start" ? "#172554" : "#1e40af"} maskColor="rgba(15, 23, 42, 0.08)" className="!m-3 !rounded-2xl !border !border-blue-100 !bg-white/95 dark:!border-blue-900 dark:!bg-slate-950/95" />
      <UserFlowToolbar fullscreen={fullscreen} onFullscreen={() => void toggleFullscreen()} />
    </ReactFlow>
  </div>;
}

export function DocumentKeeperUserFlow() {
  return <ReactFlowProvider><UserFlowCanvas /></ReactFlowProvider>;
}
