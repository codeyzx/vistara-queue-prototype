"use client";

import { useCallback, useEffect, useState } from "react";
import { ToastMessage } from "@/components/ui";

export function useToasts() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    if (!toasts.length) return;
    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(0, -1));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const pushToast = useCallback((toast: Omit<ToastMessage, "id">) => {
    setToasts((current) => [{ ...toast, id: `${Date.now()}-${Math.random().toString(16).slice(2)}` }, ...current].slice(0, 3));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  return { toasts, pushToast, dismissToast };
}
