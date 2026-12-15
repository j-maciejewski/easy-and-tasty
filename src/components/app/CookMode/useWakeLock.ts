import { useEffect, useState } from "react";

export type WakeLockStatus = "pending" | "active" | "unsupported" | "denied";

/**
 * Keeps the screen on while `enabled`. The browser drops the lock whenever
 * the page is hidden, so it is requested again when the page comes back.
 */
export function useWakeLock(enabled: boolean): WakeLockStatus {
  const [status, setStatus] = useState<WakeLockStatus>("pending");

  useEffect(() => {
    if (!enabled) return;

    if (!("wakeLock" in navigator)) {
      setStatus("unsupported");
      return;
    }

    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const request = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (cancelled) {
          void lock.release();
          return;
        }
        sentinel = lock;
        setStatus("active");
        lock.addEventListener("release", () => {
          if (!cancelled) setStatus("pending");
        });
      } catch {
        // Denied by a permissions policy, battery saver or a hidden page
        if (!cancelled) setStatus("denied");
      }
    };

    const onVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        sentinel?.released !== false
      )
        void request();
    };

    void request();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      void sentinel?.release();
    };
  }, [enabled]);

  return enabled ? status : "pending";
}
