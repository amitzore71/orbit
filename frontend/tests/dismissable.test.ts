// @vitest-environment jsdom
import { cleanup, fireEvent, render } from '@testing-library/react';
import { createElement, useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { trapTabKey, useDismissable } from '../src/lib/use-dismissable';

afterEach(() => cleanup());

function PopoverHarness({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(true);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const root = useDismissable(
    open,
    () => {
      setOpen(false);
      onClose();
    },
    { triggerRef },
  );
  return createElement(
    'div',
    null,
    createElement('button', { type: 'button', 'data-testid': 'outside' }, 'Outside'),
    createElement(
      'button',
      { type: 'button', ref: triggerRef, 'data-testid': 'trigger', onClick: () => setOpen(v => !v) },
      'Toggle',
    ),
    open &&
      createElement(
        'div',
        { ref: root as React.RefObject<HTMLDivElement>, 'data-testid': 'popover' },
        createElement('button', { type: 'button', 'data-testid': 'inside' }, 'Inside'),
      ),
  );
}

describe('useDismissable & trapTabKey', () => {
  it('closes on outside pointerdown while ignoring clicks inside or on the trigger', () => {
    const onClose = vi.fn();
    const { getByTestId, queryByTestId } = render(createElement(PopoverHarness, { onClose }));

    fireEvent.pointerDown(getByTestId('inside'));
    expect(onClose).not.toHaveBeenCalled();
    expect(queryByTestId('popover')).not.toBeNull();

    fireEvent.pointerDown(getByTestId('trigger'));
    expect(onClose).not.toHaveBeenCalled();
    expect(queryByTestId('popover')).not.toBeNull();

    fireEvent.pointerDown(getByTestId('outside'));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(queryByTestId('popover')).toBeNull();
  });

  it('traps Tab and Shift+Tab within a modal container', () => {
    const { getByTestId } = render(
      createElement(
        'div',
        null,
        createElement('button', { type: 'button', 'data-testid': 'behind' }, 'Behind'),
        createElement(
          'section',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'data-testid': 'dialog',
            onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => trapTabKey(e.currentTarget, e),
          },
          createElement('button', { type: 'button', 'data-testid': 'first' }, 'First'),
          createElement('button', { type: 'button', 'data-testid': 'last' }, 'Last'),
        ),
      ),
    );

    const first = getByTestId('first');
    const last = getByTestId('last');
    const dialog = getByTestId('dialog');

    last.focus();
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(document.activeElement).toBe(first);

    first.focus();
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
  });
});
