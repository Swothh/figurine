import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Option } from "../lib/playground";

const ROW = 36;
const VISIBLE = 5;

interface Props<T> {
  label: string;
  options: Option<T>[];
  value: number;
  onChange: (index: number) => void;
  /** Which side the figure is on; the pointer on the centre row faces it. */
  side: "left" | "right";
}

/**
 * A vertical picker drum: scroll, drag or use the arrow keys; the row in the middle band is
 * the selection. Rows tilt away from the centre like the face of a wheel.
 */
export default function Wheel<T>({ label, options, value, onChange, side }: Props<T>) {
  const uid = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(value);
  const fromScroll = useRef(false);

  // Keep the drum in step when the value changes from outside (random, body switch).
  useEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    const el = ref.current;
    if (el && Math.round(el.scrollTop / ROW) !== value) el.scrollTo({ top: value * ROW, behavior: "smooth" });
  }, [value]);

  const valueRef = useRef(value);
  valueRef.current = value;

  // A mouse-wheel notch or a trackpad swipe moves exactly one row, like turning a dial.
  useEffect(() => {
    const el = ref.current!;
    let acc = 0;
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) return;
      acc += e.deltaY;
      if (Math.abs(acc) < 30) return;
      const next = Math.max(0, Math.min(options.length - 1, valueRef.current + Math.sign(acc)));
      acc = 0;
      lockedUntil = now + 140;
      el.scrollTo({ top: next * ROW, behavior: "smooth" });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [options.length]);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = value * ROW;
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onScroll = () => {
    const el = ref.current!;
    const p = el.scrollTop / ROW;
    setPos(p);
    const i = Math.max(0, Math.min(options.length - 1, Math.round(p)));
    if (i !== value) {
      fromScroll.current = true;
      onChange(i);
    }
  };

  const go = (i: number) => {
    const next = (i + options.length) % options.length;
    ref.current?.scrollTo({ top: next * ROW, behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); go(value + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); go(value - 1); }
  };

  return (
    <div className={`wheel wheel-${side}`}>
      <div className="wheel-head">
        <span className="wheel-label">{label}</span>
        <span className="wheel-arrows">
          <button type="button" onClick={() => go(value - 1)} aria-label={`${label}: önceki`}>↑</button>
          <button type="button" onClick={() => go(value + 1)} aria-label={`${label}: sonraki`}>↓</button>
        </span>
      </div>
      <div className="wheel-window" style={{ height: ROW * VISIBLE }}>
        <div className="wheel-band" aria-hidden="true" />
        <div
          ref={ref}
          className="wheel-drum"
          role="listbox"
          tabIndex={0}
          aria-label={label}
          aria-activedescendant={`${uid}-${value}`}
          onScroll={onScroll}
          onKeyDown={onKey}
          style={{ paddingBlock: ROW * Math.floor(VISIBLE / 2) }}
        >
          {options.map((o, i) => {
            const d = i - pos;
            const tilt = Math.max(-75, Math.min(75, d * 24));
            return (
              <div
                key={i}
                id={`${uid}-${i}`}
                role="option"
                aria-selected={i === value}
                className={i === value ? "wheel-row on" : "wheel-row"}
                style={{
                  height: ROW,
                  transform: `rotateX(${-tilt}deg)`,
                  opacity: Math.max(0.15, 1 - Math.abs(d) * 0.32),
                }}
                onClick={() => go(i)}
              >
                {o.swatch && <i className="wheel-swatch" style={{ background: o.swatch }} />}
                {o.label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
