"use client";

import { useMemo } from "react";
import { useLocalStorageState } from "@/lib/use-local-storage-state";
import { demoLogs } from "@/lib/babybrief/demo-data";
import { getRecentLogs } from "@/lib/babybrief/logging";
import { getBabyBriefStorageKey } from "@/lib/babybrief/storage";
import type { BabyLog } from "@/lib/babybrief/types";

export function useBabyLogs() {
  const { mounted, canPersist, value, setValue } = useLocalStorageState<BabyLog[]>(
    getBabyBriefStorageKey("logs"),
    demoLogs
  );

  const logs = mounted && canPersist ? value : value;
  const recentLogs = useMemo(() => getRecentLogs(logs), [logs]);

  function addLog(log: BabyLog) {
    setValue((current) => [log, ...current]);
  }

  function removeLog(logId: string) {
    setValue((current) => current.filter((log) => log.id !== logId));
  }

  return {
    mounted,
    canPersist,
    logs,
    recentLogs,
    setLogs: setValue,
    addLog,
    removeLog
  };
}
