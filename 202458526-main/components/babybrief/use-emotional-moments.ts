"use client";

import { useMemo } from "react";
import { useLocalStorageState } from "@/lib/use-local-storage-state";
import { demoEmotionalMoments } from "@/lib/babybrief/demo-data";
import type { EmotionalMoment } from "@/lib/babybrief/types";

export function useEmotionalMoments() {
  const state = useLocalStorageState<EmotionalMoment[]>("emotional-moments", demoEmotionalMoments);

  const sortedMoments = useMemo(
    () => [...state.value].sort((a, b) => +new Date(b.occurredAt) - +new Date(a.occurredAt)),
    [state.value]
  );

  return {
    ...state,
    moments: sortedMoments,
    addMoment: (moment: EmotionalMoment) => state.setValue((current) => [moment, ...current]),
    removeMoment: (momentId: string) => state.setValue((current) => current.filter((moment) => moment.id !== momentId))
  };
}
