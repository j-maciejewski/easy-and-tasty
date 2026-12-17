"use client";

import { useEffect, useEffectEvent, useRef } from "react";

export function useBroadcastChannel<T>(
  channelName: string,
  onUpdate: (data: T[]) => void,
): (data: T[]) => void {
  const channelRef = useRef<BroadcastChannel | null>(null);

  const handleUpdate = useEffectEvent(onUpdate);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") {
      return;
    }

    const channel = new BroadcastChannel(channelName);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (event.data.type === "DATA_UPDATED") {
        handleUpdate(event.data.data);
      }
    };

    return () => {
      channel.close();
      channelRef.current = null;
    };
  }, [channelName]);

  const broadcast = (data: T[]) => {
    if (channelRef.current) {
      channelRef.current.postMessage({
        type: "DATA_UPDATED",
        data,
      });
    }
  };

  return broadcast;
}
