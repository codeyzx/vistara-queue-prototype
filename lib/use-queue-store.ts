"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addCustomer,
  applyAction,
  DEFAULT_SETTINGS,
  initialState,
  QueueSettings,
  QueueState,
  recalculateEstimates,
  saveSettings,
  updatePayment,
} from "@/lib/queue";

const STORAGE_KEY = "vistara-queue-state-v2";
const EVENT_KEY = "vistara-queue-state-updated";
const EMPTY_STATE: QueueState = {
  eventName: "Vistara Photobooth - Campus Night",
  queueEntries: [],
  settings: DEFAULT_SETTINGS,
  activityLog: [],
};

function readState(): QueueState {
  if (typeof window === "undefined") return initialState;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialState;
  try {
    return recalculateEstimates(JSON.parse(raw) as QueueState);
  } catch {
    return initialState;
  }
}

export function useQueueStore() {
  const [state, setState] = useState<QueueState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readState());
    setHydrated(true);
    const handleStorage = () => setState(readState());
    window.addEventListener("storage", handleStorage);
    window.addEventListener(EVENT_KEY, handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(EVENT_KEY, handleStorage);
    };
  }, []);

  const commit = useCallback((updater: (current: QueueState) => QueueState) => {
    setState((current) => {
      const base = current === EMPTY_STATE ? readState() : current;
      const next = updater(base);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_KEY));
      return next;
    });
  }, []);

  const actions = useMemo(
    () => ({
      reset: () => commit(() => initialState),
      addCustomer: (data: Parameters<typeof addCustomer>[1]) => commit((current) => addCustomer(current, data)),
      applyAction: (id: string, action: Parameters<typeof applyAction>[2]) => commit((current) => applyAction(current, id, action)),
      updatePayment: (id: string) => commit((current) => updatePayment(current, id)),
      saveSettings: (settings: QueueSettings) => commit((current) => saveSettings(current, settings)),
    }),
    [commit],
  );

  return { state, hydrated, ...actions };
}
