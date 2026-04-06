"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { ProgressStatus } from "@/types";

type TopicNodeData = {
  label: string;
  depth: number;
  progress: ProgressStatus;
  selected: boolean;
  side?: "left" | "right";
};

const PROGRESS_BORDER: Record<ProgressStatus, string> = {
  not_started: "",
  in_progress: "ring-2 ring-amber-400 ring-offset-1 ring-offset-white",
  done: "ring-2 ring-emerald-500 ring-offset-1 ring-offset-white",
};

const PROGRESS_DOT: Record<ProgressStatus, string> = {
  not_started: "",
  in_progress: "bg-amber-400",
  done: "bg-emerald-500",
};

function TopicNodeComponent({ data }: NodeProps) {
  const { label, depth, progress, selected, side } = data as unknown as TopicNodeData;
  const isSection = depth === 0;

  const baseClasses =
    "rounded-md text-center transition-all duration-150 cursor-pointer border";

  const depthClasses = isSection
    ? "bg-slate-800 text-white font-semibold text-[13px] px-6 py-2.5 border-slate-900 min-w-[200px]"
    : depth === 1
      ? "bg-white text-slate-800 font-medium text-[12.5px] px-4 py-2 border-slate-300 min-w-[170px] hover:border-slate-500 hover:shadow-sm"
      : "bg-gray-50 text-slate-600 text-[11.5px] px-3 py-1.5 border-slate-200 min-w-[150px] hover:border-slate-400 hover:shadow-sm";

  const progressRing = !isSection ? PROGRESS_BORDER[progress] : "";
  const selectionRing = selected ? "!ring-2 !ring-blue-500 !ring-offset-1" : "";
  const dot = !isSection ? PROGRESS_DOT[progress] : "";

  // All 4 handles — edges pick the right ones via sourceHandle/targetHandle
  return (
    <>
      <Handle type="target" position={Position.Top} id="top" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />
      <Handle type="target" position={Position.Left} id="left" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />
      <Handle type="target" position={Position.Right} id="right" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />
      <Handle type="source" position={Position.Left} id="left-src" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />
      <Handle type="source" position={Position.Right} id="right-src" className="!bg-transparent !w-0 !h-0 !border-0 !min-w-0 !min-h-0" />

      <div className={[baseClasses, depthClasses, progressRing, selectionRing].filter(Boolean).join(" ")}>
        <div className="flex items-center justify-center gap-1.5">
          {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />}
          <span>{label as string}</span>
        </div>
      </div>
    </>
  );
}

export default memo(TopicNodeComponent);
