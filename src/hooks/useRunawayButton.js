import { useCallback, useLayoutEffect, useRef, useState } from 'react';

const EDGE_PADDING = 10;
const DANGER_RADIUS = 46; // Triggers escape BEFORE cursor can even reach the button

/**
 * Custom hook that keeps a "No" button strictly inside an arena (`box-sizing: border-box`)
 * while dodging away before the pointer can hover or tap it, and never overlapping the "Yes" button.
 */
export function useRunawayButton({ active = true, onDodge } = {}) {
  const arenaRef = useRef(null);
  const yesRef = useRef(null);
  const noBtnRef = useRef(null);
  const [pos, setPos] = useState({ x: 16, y: 92 });
  const posRef = useRef({ x: 16, y: 92 });

  const updatePos = useCallback((nextPos) => {
    posRef.current = nextPos;
    setPos(nextPos);
  }, []);

  const placeInitially = useCallback(() => {
    const arena = arenaRef.current;
    const btn = noBtnRef.current;
    if (!arena || !btn) return;

    const arenaW = arena.clientWidth;
    const arenaH = arena.clientHeight;
    const btnW = btn.offsetWidth || 96;
    const btnH = btn.offsetHeight || 44;

    if (arenaW <= 0 || arenaH <= 0) return;

    const startX = Math.max(EDGE_PADDING, Math.round((arenaW - btnW) / 2));
    const startY = Math.max(EDGE_PADDING, Math.round(arenaH - btnH - 14));
    updatePos({ x: startX, y: startY });
  }, [updatePos]);

  useLayoutEffect(() => {
    if (!active) return;
    placeInitially();
    const raf = requestAnimationFrame(placeInitially);
    window.addEventListener('resize', placeInitially);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', placeInitially);
    };
  }, [active, placeInitially]);

  const dodgeFrom = useCallback(
    (clientX, clientY) => {
      const arena = arenaRef.current;
      const btn = noBtnRef.current;
      if (!arena || !btn) return;

      const arenaRect = arena.getBoundingClientRect();
      const yesRect = yesRef.current?.getBoundingClientRect();
      const btnW = btn.offsetWidth || 96;
      const btnH = btn.offsetHeight || 44;

      const maxX = Math.max(EDGE_PADDING, arenaRect.width - btnW - EDGE_PADDING);
      const maxY = Math.max(EDGE_PADDING, arenaRect.height - btnH - EDGE_PADDING);

      const pointerX =
        typeof clientX === 'number' ? clientX - arenaRect.left : posRef.current.x + btnW / 2;
      const pointerY =
        typeof clientY === 'number' ? clientY - arenaRect.top : posRef.current.y + btnH / 2;

      const yesBox = yesRect
        ? {
            left: yesRect.left - arenaRect.left - 8,
            right: yesRect.right - arenaRect.left + 8,
            top: yesRect.top - arenaRect.top - 8,
            bottom: yesRect.bottom - arenaRect.top + 8,
          }
        : null;

      let bestCandidate = null;
      let bestScore = -Infinity;

      for (let i = 0; i < 28; i += 1) {
        const cx = EDGE_PADDING + Math.random() * Math.max(1, maxX - EDGE_PADDING);
        const cy = EDGE_PADDING + Math.random() * Math.max(1, maxY - EDGE_PADDING);

        const overlapsYes =
          yesBox &&
          cx < yesBox.right &&
          cx + btnW > yesBox.left &&
          cy < yesBox.bottom &&
          cy + btnH > yesBox.top;

        if (overlapsYes) continue;

        const centerX = cx + btnW / 2;
        const centerY = cy + btnH / 2;
        const distFromPointer = Math.hypot(centerX - pointerX, centerY - pointerY);
        const distFromCurrent = Math.hypot(cx - posRef.current.x, cy - posRef.current.y);
        const score = distFromPointer * 1.4 + distFromCurrent * 0.6;

        if (score > bestScore) {
          bestScore = score;
          bestCandidate = { x: Math.round(cx), y: Math.round(cy) };
        }
      }

      if (!bestCandidate) {
        const fallbackX = pointerX > arenaRect.width / 2 ? EDGE_PADDING : maxX;
        const fallbackY = pointerY > arenaRect.height / 2 ? EDGE_PADDING : maxY;
        bestCandidate = { x: Math.round(fallbackX), y: Math.round(fallbackY) };
      }

      updatePos(bestCandidate);
      onDodge?.();
    },
    [onDodge, updatePos]
  );

  const handleArenaPointerMove = useCallback(
    (event) => {
      const arena = arenaRef.current;
      const btn = noBtnRef.current;
      if (!arena || !btn) return;

      const btnRect = btn.getBoundingClientRect();
      const nearX =
        event.clientX >= btnRect.left - DANGER_RADIUS &&
        event.clientX <= btnRect.right + DANGER_RADIUS;
      const nearY =
        event.clientY >= btnRect.top - DANGER_RADIUS &&
        event.clientY <= btnRect.bottom + DANGER_RADIUS;

      if (nearX && nearY) {
        dodgeFrom(event.clientX, event.clientY);
      }
    },
    [dodgeFrom]
  );

  const handleButtonEscape = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      const touch = event.touches?.[0];
      const cx = touch ? touch.clientX : event.clientX;
      const cy = touch ? touch.clientY : event.clientY;
      dodgeFrom(cx, cy);
    },
    [dodgeFrom]
  );

  return {
    arenaRef,
    yesRef,
    noBtnRef,
    pos,
    placeInitially,
    handleArenaPointerMove,
    handleButtonEscape,
  };
}
