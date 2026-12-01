"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { ChevronDown, ChevronRight, Expand, Focus, Minus, Plus, Shrink } from "lucide-react";

type TreeItem = {
  id: string;
  label: string;
  kind: "root" | "section" | "page";
  children?: TreeItem[];
};

type FlowNodeData = {
  label: string;
  kind: TreeItem["kind"];
  hasChildren: boolean;
  expanded: boolean;
  onToggle: (id: string) => void;
};

const tree: TreeItem = {
  id: "document-keeper",
  label: "Document Keeper",
  kind: "root",
  children: [
    {
      id: "splash-screen",
      label: "Splash Screen",
      kind: "section",
      children: [
        { id: "get-started", label: "Get Started", kind: "page", children: [
          { id: "create-account", label: "Create Account", kind: "page", children: [
            { id: "verify-email", label: "Verify Email", kind: "page" },
            { id: "pin-setup", label: "PIN Setup", kind: "page" },
          ] },
          { id: "sign-in", label: "Sign In", kind: "page", children: [
            { id: "forgot-password", label: "Forgot Password", kind: "page" },
            { id: "enter-pin", label: "Enter PIN", kind: "page" },
          ] },
        ] },
      ],
    },
    {
      id: "home",
      label: "Home",
      kind: "section",
      children: [
        { id: "browse-categories", label: "Browse Categories", kind: "page", children: [
          { id: "identity-documents", label: "Identity Documents", kind: "page", children: [{ id: "identity-category-list", label: "Category List", kind: "page" }] },
          { id: "educational-documents", label: "Educational Documents", kind: "page", children: [{ id: "educational-category-list", label: "Category List", kind: "page" }] },
          { id: "financial-documents", label: "Financial Documents", kind: "page", children: [{ id: "financial-category-list", label: "Category List", kind: "page" }] },
          { id: "medical-documents", label: "Medical Documents", kind: "page", children: [{ id: "medical-category-list", label: "Category List", kind: "page" }] },
        ] },
        { id: "search", label: "Search", kind: "page", children: [{ id: "search-result", label: "Search Result", kind: "page" }] },
        { id: "recently-viewed", label: "Recently Viewed", kind: "page", children: [{ id: "recently-viewed-page", label: "Recently Viewed Page", kind: "page" }] },
      ],
    },
    {
      id: "upload",
      label: "Upload",
      kind: "section",
      children: [
        { id: "choose-method", label: "Choose Method", kind: "page", children: [
          { id: "camera", label: "Camera", kind: "page" },
          { id: "files", label: "Files", kind: "page" },
          { id: "whatsapp", label: "WhatsApp", kind: "page" },
        ] },
        { id: "review-save", label: "Review & Save", kind: "page" },
        { id: "upload-confirmation", label: "Upload Confirmation", kind: "page" },
        { id: "view-document", label: "View Document", kind: "page" },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      kind: "section",
      children: [
        { id: "profile", label: "Profile", kind: "page" },
        { id: "customize-categories", label: "Customize Categories", kind: "page" },
        { id: "passwords", label: "Passwords", kind: "page" },
        { id: "trust-security", label: "Trust & Security", kind: "page" },
        { id: "about-us", label: "About Us", kind: "page" },
        { id: "log-out", label: "Log Out", kind: "page" },
      ],
    },
  ],
};

function collectExpandableIds(item: TreeItem): string[] {
  if (!item.children?.length) return [];
  return [
    ...(item.kind === "root" ? [] : [item.id]),
    ...item.children.flatMap(collectExpandableIds),
  ];
}

const allExpandableIds = collectExpandableIds(tree);

const nodeTypes = { architecture: ArchitectureNode };

function ArchitectureNode({ id, data }: NodeProps<Node<FlowNodeData>>) {
  const nodeData = data as FlowNodeData;
  const root = nodeData.kind === "root";
  const section = nodeData.kind === "section";

  return <div className={`ia-node relative flex min-h-[62px] w-[206px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${root ? "border-blue-950 bg-blue-950 text-white shadow-blue-950/10 dark:border-blue-700 dark:bg-blue-900" : section ? "border-blue-900 bg-blue-900 text-white shadow-blue-950/10 dark:border-blue-700 dark:bg-blue-800" : "border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-100"}`}>
    <Handle type="target" position={Position.Left} className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
    <div className="min-w-0">
      {root && <p className="mb-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-blue-200">Application</p>}
      {section && <p className="mb-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-blue-200">Main section</p>}
      <p className="text-xs font-semibold leading-5">{nodeData.label}</p>
    </div>
    {nodeData.hasChildren ? <button type="button" className={`nodrag grid size-8 shrink-0 place-items-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${root || section ? "bg-white/10 text-white hover:bg-white/20" : "bg-white text-blue-800 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-200 dark:hover:bg-blue-900"}`} onClick={(event) => { event.stopPropagation(); nodeData.onToggle(id); }} aria-label={`${nodeData.expanded ? "Collapse" : "Expand"} ${nodeData.label} branch`} aria-expanded={nodeData.expanded}>
      {nodeData.expanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
    </button> : <span className={`size-1.5 shrink-0 rounded-full ${root || section ? "bg-blue-200" : "bg-blue-500"}`} aria-hidden="true" />}
    <Handle type="source" position={Position.Right} className="!size-2 !border-2 !border-white !bg-blue-500 dark:!border-slate-950" />
  </div>;
}

function visibleLeafCount(item: TreeItem, expanded: Set<string>): number {
  if (!item.children?.length || (item.kind !== "root" && !expanded.has(item.id))) return 1;
  return item.children.reduce((count, child) => count + visibleLeafCount(child, expanded), 0);
}

function createLayout(expanded: Set<string>, onToggle: (id: string) => void) {
  const nodes: Node<FlowNodeData>[] = [];
  const edges: Edge[] = [];
  const horizontalGap = 270;
  const verticalGap = 88;
  const rootLeaves = visibleLeafCount(tree, expanded);

  const place = (item: TreeItem, depth: number, startLeaf: number): { endLeaf: number; y: number } => {
    const visibleChildren = item.children?.length && (item.kind === "root" || expanded.has(item.id)) ? item.children : [];
    const nodeLeafCount = visibleChildren.length
      ? visibleChildren.reduce((sum, child) => sum + visibleLeafCount(child, expanded), 0)
      : 1;
    const y = (startLeaf + (nodeLeafCount - 1) / 2) * verticalGap;
    nodes.push({
      id: item.id,
      type: "architecture",
      position: { x: depth * horizontalGap, y },
      data: { label: item.label, kind: item.kind, hasChildren: Boolean(item.children?.length && item.kind !== "root"), expanded: Boolean(item.children?.length && (item.kind === "root" || expanded.has(item.id))), onToggle },
      className: "ia-flow-node",
      draggable: false,
      selectable: false,
    });

    let childStart = startLeaf;
    visibleChildren.forEach((child) => {
      place(child, depth + 1, childStart);
      edges.push({
        id: `edge-${item.id}-${child.id}`,
        source: item.id,
        target: child.id,
        type: "smoothstep",
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed, color: "#3b82f6", width: 16, height: 16 },
        style: { stroke: "#60a5fa", strokeWidth: 1.5 },
      });
      childStart += visibleLeafCount(child, expanded);
    });

    return { endLeaf: startLeaf + nodeLeafCount, y };
  };

  place(tree, 0, 0);
  return { nodes, edges };
}

function FlowToolbar({ onToggleAll, allExpanded, onFullscreen, isFullscreen }: { onToggleAll: () => void; allExpanded: boolean; onFullscreen: () => void; isFullscreen: boolean }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const buttonClass = "inline-flex h-9 items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-blue-900 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-blue-950";

  return <Panel position="top-left" className="!m-3 !flex !flex-wrap gap-2 rounded-2xl border border-blue-100 bg-white/95 p-2 shadow-lg shadow-blue-950/5 backdrop-blur dark:border-blue-900 dark:bg-slate-950/95">
    <button type="button" className={buttonClass} onClick={() => void fitView({ padding: 0.16, duration: 450, maxZoom: 0.9 })}><Focus size={14} /> Fit view</button>
    <button type="button" className={buttonClass} onClick={() => void zoomIn({ duration: 180 })} aria-label="Zoom in"><Plus size={14} /></button>
    <button type="button" className={buttonClass} onClick={() => void zoomOut({ duration: 180 })} aria-label="Zoom out"><Minus size={14} /></button>
    <button type="button" className={buttonClass} onClick={onToggleAll}>{allExpanded ? "Collapse all" : "Expand all"}</button>
    <button type="button" className={buttonClass} onClick={onFullscreen}>{isFullscreen ? <Shrink size={14} /> : <Expand size={14} />}{isFullscreen ? "Exit presentation" : "Present"}</button>
  </Panel>;
}

function FlowCanvas() {
  const flowRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(allExpandableIds));
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { fitView } = useReactFlow();
  const toggleBranch = useCallback((id: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const allExpanded = expanded.size === allExpandableIds.length;
  const { nodes, edges } = useMemo(() => createLayout(expanded, toggleBranch), [expanded, toggleBranch]);

  const toggleAll = useCallback(() => setExpanded(allExpanded ? new Set() : new Set(allExpandableIds)), [allExpanded]);
  const toggleFullscreen = useCallback(async () => {
    if (!flowRef.current) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await flowRef.current.requestFullscreen();
  }, []);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === flowRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => void fitView({ padding: 0.16, duration: 420, maxZoom: 0.9 }));
    return () => window.cancelAnimationFrame(frame);
  }, [nodes, fitView]);

  return <div ref={flowRef} className={`ia-flow-shell relative h-[min(74vh,880px)] min-h-[590px] w-full overflow-hidden rounded-3xl border border-blue-200/90 bg-[radial-gradient(#bfdbfe_0.7px,transparent_0.7px)] [background-size:22px_22px] dark:border-blue-900/70 dark:bg-[radial-gradient(#1e3a5f_0.7px,transparent_0.7px)] ${isFullscreen ? "!h-screen !min-h-0 !rounded-none" : ""}`}>
    <ReactFlow<Node<FlowNodeData>, Edge>
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.16, maxZoom: 0.9 }}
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
      <MiniMap pannable zoomable nodeColor={(node) => node.data.kind === "root" ? "#172554" : node.data.kind === "section" ? "#1e40af" : "#dbeafe"} maskColor="rgba(15, 23, 42, 0.08)" className="!m-3 !rounded-2xl !border !border-blue-100 !bg-white/95 dark:!border-blue-900 dark:!bg-slate-950/95" />
      <FlowToolbar onToggleAll={toggleAll} allExpanded={allExpanded} onFullscreen={() => void toggleFullscreen()} isFullscreen={isFullscreen} />
    </ReactFlow>
  </div>;
}

export function InformationArchitectureFlow() {
  return <ReactFlowProvider><FlowCanvas /></ReactFlowProvider>;
}
