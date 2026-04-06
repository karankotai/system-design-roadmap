"use client";

import { useState, useEffect, useCallback } from "react";
import type { ProgressState, ProgressStatus } from "@/types";

const STORAGE_KEY = "sd-roadmap-progress";

function loadProgress(): ProgressState {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressState) : {};
  } catch {
    return {};
  }
}

function saveProgress(state: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const CYCLE: ProgressStatus[] = ["not_started", "in_progress", "done"];

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>({});

  // Hydrate from localStorage on mount
  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const cycleStatus = useCallback((nodeId: string) => {
    setProgress((prev) => {
      const current = prev[nodeId] ?? "not_started";
      const nextIdx = (CYCLE.indexOf(current) + 1) % CYCLE.length;
      const next = { ...prev, [nodeId]: CYCLE[nextIdx] };
      saveProgress(next);
      return next;
    });
  }, []);

  const getStatus = useCallback(
    (nodeId: string): ProgressStatus => progress[nodeId] ?? "not_started",
    [progress],
  );

  const stats = {
    total: Object.keys(progress).length,
    done: Object.values(progress).filter((s) => s === "done").length,
    inProgress: Object.values(progress).filter((s) => s === "in_progress").length,
  };

  return { progress, getStatus, cycleStatus, stats };
}
