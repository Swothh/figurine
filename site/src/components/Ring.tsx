import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { CharacterSpec } from "@figurine/core";
import { Character } from "@figurine/react";
import type { Option } from "../lib/playground";

interface Props<T> {
  label: string;
  options: Option<T>[];
  value: number;
  onChange: (index: number) => void;
  /** Spec of the figure wearing option i; the ring shows that figure cut to [y1, y2]. */
  specFor: (i: number) => CharacterSpec;
  /** Vertical band of the 400×580 figure frame this ring sits on. */
  y1: number;
  y2: number;
  /** Rendered figure width in px; must match the centre figure. */
  size: number;
}

const REACH = 2; // neighbours shown on each side
const SCALE = [1, 0.78, 0.58];
const FADE = [1, 0.75, 0.4];

/**
 * A horizontal ring of garments at one height of the figure. The other options stand on either
 * side as slices of the figure wearing them; turning the ring brings one onto the figure.
 */
export default function Ring<T>({ label, options, value, onChange, specFor, y1, y2, size }: Props<T>) {
  const ref = useRef<HTMLDivElement>(null);
  const n = options.length;
  const k = size / 400;
  const valueRef = useRef(value);
  valueRef.current = value;
  const step = (dir: number) => onChange((valueRef.current + dir + n) % n);

  // One wheel notch or trackpad swipe turns the ring by one.
  useEffect(() => {
    const el = ref.current!;
    let acc = 0;
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      e.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) return;
      acc += d;
      if (Math.abs(acc) < 30) return;
      lockedUntil = now + 160;
      onChange((valueRef.current + Math.sign(acc) + n) % n);
      acc = 0;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [n, onChange]);

  // Dragging sideways turns it too: every 48 px is one step, against the drag like a real wheel.
  const drag = useRef<{ x: number; moved: boolean; captured: boolean } | null>(null);
  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, moved: false, captured: false };
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    // Capture only once it is clearly a drag, so a plain click still reaches the garment.
    if (!d.captured && Math.abs(dx) > 6) {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      d.captured = true;
    }
    if (Math.abs(dx) >= 48) {
      step(dx < 0 ? 1 : -1);
      d.x = e.clientX;
      d.moved = true;
    }
  };
  const onPointerUp = () => {
    // Keep the "moved" flag until the click that follows this pointerup has been handled.
    setTimeout(() => (drag.current = null), 0);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const h = (y2 - y1) * k;

  return (
    <div
      ref={ref}
      className="ring"
      style={{ top: y1 * k, height: h }}
      role="listbox"
      aria-label={label}
      aria-orientation="horizontal"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <span className="ring-rail" aria-hidden="true" />
      {options.map((o, i) => {
        let d = i - value;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        const a = Math.abs(d);
        const shown = a > 0 && a <= REACH;
        return (
          <div
            key={i}
            role="option"
            aria-selected={i === value}
            aria-label={o.label}
            className="ring-item"
            style={{
              width: size,
              height: h,
              transform: `translateX(-50%) translateX(calc(var(--sp) * ${d})) scale(${SCALE[Math.min(a, REACH)]})`,
              opacity: shown ? FADE[a] : 0,
              zIndex: 10 - a,
              pointerEvents: shown ? "auto" : "none",
            }}
            onClick={() => { if (!drag.current?.moved) onChange(i); }}
          >
            {shown && (
              <div className="ring-slice" style={{ height: h }}>
                <div style={{ marginTop: -y1 * k }}>
                  <Character spec={specFor(i)} size={size} />
                </div>
              </div>
            )}
          </div>
        );
      })}
      <button type="button" className="ring-btn ring-prev" onClick={() => step(-1)} aria-label={`${label}: önceki`}>‹</button>
      <button type="button" className="ring-btn ring-next" onClick={() => step(1)} aria-label={`${label}: sonraki`}>›</button>
    </div>
  );
}
