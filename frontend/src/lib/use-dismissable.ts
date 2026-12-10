'use client';
import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function trapTabKey(
  container: HTMLElement,
  event: Pick<KeyboardEvent, 'key' | 'shiftKey' | 'preventDefault'>,
) {
  if (event.key !== 'Tab') return;
  const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    el => !el.hidden && !el.closest('[hidden]'),
  );
  if (focusables.length === 0) {
    event.preventDefault();
    container.focus();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (event.shiftKey) {
    if (!active || active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (!active || active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

export function useDismissable(
  open: boolean,
  close: () => void,
  options: { trapFocus?: boolean; triggerRef?: RefObject<HTMLElement | null> } = {},
) {
  const root = useRef<HTMLElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  const trapFocus = options.trapFocus ?? false;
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
      } else if (trapFocus && event.key === 'Tab' && root.current) {
        trapTabKey(root.current, event);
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
  }, [open, trapFocus, triggerRef]);
  return root;
}
