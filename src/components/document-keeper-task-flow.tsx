"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
} from "@xyflow/react";
import { FlowNode, FlowNodeData, UserFlowToolbar, userFlowNodeTypes } from "@/components/document-keeper-user-flow";

const taskNode = (id: string, label: string, x: number, y: number, kind: FlowNodeData["kind"] = "screen"): FlowNode => ({
  id,
  type: "userFlow",
  position: { x, y },
  data: { label, kind },
  className: "ia-flow-node",
  draggable: false,
  selectable: false,
});

const nodes: FlowNode[] = [
  taskNode("uploading-title", "Uploading documents", 0, 0, "label"),
  taskNode("upload-start", "Start", 0, 75, "start"),
  taskNode("tap-upload", "Tap upload", 0, 195),
  taskNode("choose-method", "Choose upload method", 0, 315),
  taskNode("select-documents", "Select documents", 0, 435),
  taskNode("choose-category", "Choose category", 0, 555),
  taskNode("choose-name", "Choose document name", 0, 675),
  taskNode("save", "Save", 0, 795),
  taskNode("upload-confirmation", "Uploaded Confirmation", 0, 915, "decision"),
  taskNode("upload-view-document", "View document", 0, 1055),
  taskNode("upload-end", "End", 0, 1175, "start"),

  taskNode("finding-title", "Finding documents", 720, 0, "label"),
  taskNode("finding-start", "Start", 720, 75, "start"),
  taskNode("finding-choice", "Finding documents", 720, 195, "decision"),
  taskNode("select-category", "Select a category", 720, 335),
  taskNode("view-category-documents", "View documents in category", 720, 455),
  taskNode("select-document", "Select the document", 720, 575),
  taskNode("finding-view-document", "View document", 720, 695),
  taskNode("finding-end", "End", 720, 815, "start"),

  taskNode("search", "Search", 1000, 195),
  taskNode("enter-search", "Enter document name or category", 1000, 335),
  taskNode("search-results", "Search results", 1000, 475),
];

const taskEdge = (source: string, target: string, label?: string, handles: Pick<Edge, "sourceHandle" | "targetHandle"> = {}): Edge => ({
  id: `task-${source}-${target}`,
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
  ...handles,
});

const edges: Edge[] = [
  taskEdge("upload-start", "tap-upload", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("tap-upload", "choose-method", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("choose-method", "select-documents", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("select-documents", "choose-category", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("choose-category", "choose-name", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("choose-name", "save", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("save", "upload-confirmation", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("upload-confirmation", "upload-view-document", "Yes", { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("upload-view-document", "upload-end", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("upload-confirmation", "tap-upload", "No", { sourceHandle: "right-out", targetHandle: "right-in" }),

  taskEdge("finding-start", "finding-choice", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("finding-choice", "select-category", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("select-category", "view-category-documents", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("view-category-documents", "select-document", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("finding-choice", "search"),
  taskEdge("search", "enter-search", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("enter-search", "search-results", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("search-results", "select-document", undefined, { sourceHandle: "left-out", targetHandle: "right-in" }),
  taskEdge("select-document", "finding-view-document", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
  taskEdge("finding-view-document", "finding-end", undefined, { sourceHandle: "bottom-out", targetHandle: "top-in" }),
];

function TaskFlowCanvas() {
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

export function DocumentKeeperTaskFlow() {
  return <ReactFlowProvider><TaskFlowCanvas /></ReactFlowProvider>;
}
