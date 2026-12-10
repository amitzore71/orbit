'use client';
import { useEffect, useRef, type RefObject } from 'react';

export function useDismissable(
  open: boolean,
  close: () => void,
  options: { triggerRef?: RefObject<HTMLElement | null> } = {},
) {
  const root = useRef<HTMLElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  const triggerRef = options.triggerRef;
  useEffect(() => {
    if (!open) return;
    const origin = document.activeElement as HTMLElement | null;
    let restoreFocus = true;
    const frame = requestAnimationFrame(() =>
      root.current?.querySelector<HTMLElement>('input,textarea,button,[tabindex="0"]')?.focus(),
    );
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeRef.current();
      }
    };
    const pointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target || !root.current) return;
      if (root.current.contains(target)) return;
      if (triggerRef?.current?.contains(target)) return;
      restoreFocus = false;
      closeRef.current();
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', pointerDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', pointerDown);
      if (restoreFocus && origin?.isConnected) origin.focus();
    };
  }, [open, triggerRef]);
  return root;
}
