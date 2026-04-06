"use client";

import { useMemo, useState, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  type NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { roadmapNodes } from "@/data/roadmap";
import { useProgress } from "@/hooks/useProgress";
import TopicNode from "./TopicNode";
import DetailPanel from "./DetailPanel";

const nodeTypes = { topic: TopicNode };

// ── Layout constants ────────────────────────────────────────────────
const SECTION_H = 40;
const TOPIC_H = 36;
const SUB_H = 32;
const CHILD_GAP = 8;
const SECTION_GAP = 24;
const BRANCH_X = 300;     // horizontal distance from section center to children
const SUB_BRANCH_X = 240; // from child to grandchildren

type NodeData = { depth: number; parentId?: string; side?: "left" | "right" };

function getRoadmapLayout(nodes: Node[]): Node[] {
  const pos = new Map<string, { x: number; y: number }>();
  const sideMeta = new Map<string, "left" | "right">();
  const byParent = new Map<string, Node[]>();

  for (const n of nodes) {
    const pid = (n.data as NodeData).parentId;
    if (pid) {
      if (!byParent.has(pid)) byParent.set(pid, []);
      byParent.get(pid)!.push(n);
    }
  }

  const sections = nodes.filter(
    (n) => (n.data as NodeData).depth === 0 && !(n.data as NodeData).parentId,
  );

  let cursorY = 0;

  for (let si = 0; si < sections.length; si++) {
    const section = sections[si];
    const side: "left" | "right" = si % 2 === 0 ? "right" : "left";
    sideMeta.set(section.id, side);

    // Section centered at x=0
    pos.set(section.id, { x: 0, y: cursorY });

    const children = byParent.get(section.id) ?? [];
    const childX = side === "right" ? BRANCH_X : -BRANCH_X;
    let childY = cursorY;

    for (const child of children) {
      sideMeta.set(child.id, side);
      pos.set(child.id, { x: childX, y: childY });

      // Grandchildren branch further out
      const grandchildren = byParent.get(child.id) ?? [];
      const gcX = side === "right" ? childX + SUB_BRANCH_X : childX - SUB_BRANCH_X;
      let gcY = childY;

      for (const gc of grandchildren) {
        sideMeta.set(gc.id, side);
        pos.set(gc.id, { x: gcX, y: gcY });
        gcY += SUB_H + CHILD_GAP;
      }

      const gcHeight = grandchildren.length > 0
        ? grandchildren.length * (SUB_H + CHILD_GAP) - CHILD_GAP
        : 0;
      childY += Math.max(TOPIC_H, gcHeight) + CHILD_GAP;
    }

    const childrenHeight = children.length > 0 ? childY - cursorY - CHILD_GAP : 0;
    cursorY += Math.max(SECTION_H, childrenHeight) + SECTION_GAP;
  }

  // Write side metadata into node data
  return nodes.map((n) => ({
    ...n,
    data: { ...n.data, side: sideMeta.get(n.id) },
    position: pos.get(n.id) ?? { x: 0, y: 0 },
  }));
}

// Edge style constants matching roadmap.sh
const SPINE_EDGE = { stroke: "#334155", strokeWidth: 2 };
const BRANCH_EDGE = { stroke: "#94a3b8", strokeWidth: 1.5, strokeDasharray: "6 4" };

export default function RoadmapGraph() {
  const { progress, getStatus, cycleStatus, stats } = useProgress();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { nodes, edges } = useMemo(() => {
    const rfNodes: Node[] = roadmapNodes.map((n) => ({
      id: n.id,
      type: "topic",
      position: { x: 0, y: 0 },
      data: { ...n, progress: getStatus(n.id), selected: n.id === selectedId },
    }));

    const layoutedNodes = getRoadmapLayout(rfNodes);

    // Build side lookup from laid-out nodes
    const sideOf = new Map<string, "left" | "right">();
    for (const n of layoutedNodes) {
      const s = (n.data as NodeData).side;
      if (s) sideOf.set(n.id, s);
    }

    // Parent→child edges (dashed branches)
    const rfEdges: Edge[] = roadmapNodes
      .filter((n) => n.parentId)
      .map((n) => {
        const parentSide = sideOf.get(n.parentId!) ?? "right";
        return {
          id: `${n.parentId}-${n.id}`,
          source: n.parentId!,
          sourceHandle: parentSide === "right" ? "right-src" : "left-src",
          target: n.id,
          targetHandle: parentSide === "right" ? "left" : "right",
          type: "smoothstep",
          style: BRANCH_EDGE,
        };
      });

    // Section→section spine edges
    const sections = roadmapNodes.filter((n) => n.depth === 0 && !n.parentId);
    for (let i = 0; i < sections.length - 1; i++) {
      rfEdges.push({
        id: `spine-${sections[i].id}-${sections[i + 1].id}`,
        source: sections[i].id,
        sourceHandle: "bottom",
        target: sections[i + 1].id,
        targetHandle: "top",
        type: "smoothstep",
        style: SPINE_EDGE,
      });
    }

    return { nodes: layoutedNodes, edges: rfEdges };
  }, [progress, selectedId, getStatus]);

  const selectedNode = roadmapNodes.find((n) => n.id === selectedId) ?? null;

  const onNodeClick: NodeMouseHandler = useCallback((_event, node) => {
    setSelectedId((prev) => (prev === node.id ? null : node.id));
  }, []);

  const topicCount = roadmapNodes.filter((n) => n.depth > 0).length;

  return (
    <div className="flex h-screen w-full bg-white">
      {/* Graph */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          defaultViewport={{ x: 500, y: 20, zoom: 0.9 }}
          minZoom={0.15}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
          className="bg-gray-50/50"
        >
          <Background color="#e2e8f0" gap={24} size={1} />
          <Controls
            showInteractive={false}
            className="!bg-white !border-slate-200 !shadow-sm [&>button]:!bg-white [&>button]:!border-slate-200 [&>button]:!text-slate-500 [&>button:hover]:!bg-slate-50"
          />
        </ReactFlow>

        {/* Stats */}
        <div className="absolute top-4 left-4 flex gap-2 text-xs font-medium">
          <span className="bg-white/90 backdrop-blur-sm border border-slate-200 rounded-md px-2.5 py-1 text-slate-600 shadow-sm">
            {stats.done}/{topicCount} done
          </span>
          {stats.inProgress > 0 && (
            <span className="bg-amber-50/90 backdrop-blur-sm border border-amber-200 rounded-md px-2.5 py-1 text-amber-600 shadow-sm">
              {stats.inProgress} in progress
            </span>
          )}
        </div>
      </div>

      {/* Detail panel */}
      <div className="w-[340px] shrink-0 border-l border-slate-200 bg-white">
        <DetailPanel
          node={selectedNode}
          status={selectedNode ? getStatus(selectedNode.id) : "not_started"}
          onCycleStatus={cycleStatus}
        />
      </div>
    </div>
  );
}
