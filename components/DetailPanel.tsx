"use client";

import type { RoadmapNode, ProgressStatus } from "@/types";

const STATUS_LABEL: Record<ProgressStatus, { text: string; color: string }> = {
  not_started: { text: "Not Started", color: "text-slate-400" },
  in_progress: { text: "In Progress", color: "text-amber-500" },
  done: { text: "Completed", color: "text-emerald-600" },
};

type DetailPanelProps = {
  node: RoadmapNode | null;
  status: ProgressStatus;
  onCycleStatus: (id: string) => void;
};

export default function DetailPanel({ node, status, onCycleStatus }: DetailPanelProps) {
  if (!node) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400 text-sm px-6 text-center">
        Click a topic to see resources and track progress.
      </div>
    );
  }

  const isSection = node.depth === 0;
  const { text: statusText, color: statusColor } = STATUS_LABEL[status];

  return (
    <div className="flex flex-col gap-5 p-5 overflow-y-auto h-full">
      {/* Header */}
      <div>
        <h2 className="text-lg font-bold text-slate-900">{node.label}</h2>
        {!isSection && (
          <button
            onClick={() => onCycleStatus(node.id)}
            className={`mt-1.5 text-sm font-medium ${statusColor} hover:opacity-70 transition-opacity`}
          >
            {statusText} <span className="text-slate-300 text-xs ml-1">(click to change)</span>
          </button>
        )}
      </div>

      {/* Videos */}
      {node.videos.length > 0 && (
        <section>
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Videos
          </h3>
          <ul className="space-y-1.5">
            {node.videos.map((v, i) => (
              <li key={i}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 rounded-md bg-slate-50 border border-slate-100 px-3 py-2 hover:bg-slate-100 hover:border-slate-200 transition-colors group"
                >
                  <span className="text-red-500 mt-0.5 shrink-0 text-xs">&#9654;</span>
                  <span>
                    <span className="text-[13px] text-slate-700 group-hover:text-slate-900 block leading-snug">
                      {v.title}
                    </span>
                    {(v.channel || v.duration) && (
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        {v.channel}{v.duration ? ` · ${v.duration}` : ""}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Articles */}
      {node.articles.length > 0 && (
        <section>
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Articles
          </h3>
          <ul className="space-y-1.5">
            {node.articles.map((a, i) => (
              <li key={i}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 rounded-md bg-slate-50 border border-slate-100 px-3 py-2 hover:bg-slate-100 hover:border-slate-200 transition-colors group"
                >
                  <span className="text-blue-500 mt-0.5 shrink-0 text-xs">&#9679;</span>
                  <span>
                    <span className="text-[13px] text-slate-700 group-hover:text-slate-900 block leading-snug">
                      {a.title}
                    </span>
                    {a.source && (
                      <span className="text-[11px] text-slate-400 mt-0.5 block">{a.source}</span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {isSection && (
        <p className="text-sm text-slate-400">
          Select a topic to see its resources.
        </p>
      )}
    </div>
  );
}
