"use client";

import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";

type Props = {
  before: { src: StaticImageData; alt: string };
  after: { src: StaticImageData; alt: string };
  sizes?: string;
  className?: string;
};

/**
 * Drag slider: works with mouse, touch (pointer events) and keyboard
 * (arrow keys, Page Up/Down, Home/End) via role="slider" on the handle.
 */
export default function BeforeAfterSlider({ before, after, sizes = "(min-width: 1024px) 50vw, 100vw", className = "" }: Props) {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    const map: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      PageDown: pos - 10,
      PageUp: pos + 10,
      Home: 0,
      End: 100,
    };
    if (e.key in map) {
      e.preventDefault();
      setPos(Math.min(100, Math.max(0, map[e.key])));
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`relative select-none overflow-hidden bg-sand [touch-action:pan-y] ${className}`}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* AFTER (base layer) */}
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="pointer-events-none object-cover" />
      {/* BEFORE (clipped layer) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="pointer-events-none object-cover" />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-[2px] bg-charcoal/85 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-[2px] bg-white/90 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-charcoal">
        After
      </span>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(0,0,0,0.35)]" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison: drag or use the arrow keys to reveal more of the before or after photo"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before photo showing`}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-charcoal/70 text-white shadow-lg backdrop-blur-sm focus-visible:outline-white"
        style={{ left: `${pos}%` }}
      >
        <ChevronLeft aria-hidden className="h-4 w-4" />
        <ChevronRight aria-hidden className="-ml-1 h-4 w-4" />
      </div>
    </div>
  );
}
