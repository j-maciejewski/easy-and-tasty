"use client";

import { type ComponentType, useCallback, useRef, useState } from "react";

export interface MobileOverlayProps {
  handleClose: () => void;
  onCloseAutoFocus: (event: Event) => void;
}

/**
 * A full-screen overlay whose code is fetched on intent. The loaded component is kept in state
 * instead of behind `next/dynamic`, so once it is there a tap mounts it synchronously: iOS only
 * opens the keyboard for an input focused during the tap itself.
 */
export const useMobileOverlay = <TProps extends MobileOverlayProps>(
  load: () => Promise<ComponentType<TProps>>,
) => {
  const [Overlay, setOverlay] = useState<ComponentType<TProps>>();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const preload = () => {
    // A failed fetch is retried on the next interaction
    if (!Overlay)
      load().then(
        (component) => setOverlay(() => component),
        () => {},
      );
  };
  const handleClose = useCallback(() => setIsOpen(false), []);

  return {
    Overlay: isOpen ? Overlay : undefined,
    close: handleClose,
    triggerProps: {
      ref: triggerRef,
      onPointerEnter: preload,
      onTouchStart: preload,
      onFocus: preload,
      onClick: () => {
        preload();
        setIsOpen(true);
      },
      "aria-haspopup": "dialog" as const,
      "aria-expanded": isOpen,
    },
    overlayProps: {
      handleClose,
      onCloseAutoFocus: (event: Event) => {
        event.preventDefault();
        triggerRef.current?.focus();
      },
    },
  };
};
