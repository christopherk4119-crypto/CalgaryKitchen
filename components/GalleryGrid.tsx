"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/images";

export type GalleryItem = Photo & { id: string; title: string; tags: string[] };

const filters = ["All", "Modern", "Classic", "Before & After", "Cabinets", "Countertops"] as const;

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "All" ? items : items.filter((i) => i.tags.includes(filter));

  const open = (i: number, el: HTMLButtonElement) => {
    lastTrigger.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (index !== null && !dlg.open) dlg.showModal();
    if (index === null && dlg.open) {
      dlg.close();
      lastTrigger.current?.focus();
    }
  }, [index]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const current = index !== null ? visible[index] : null;

  return (
    <>
      <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-[3px] border px-4 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
              filter === f ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-charcoal"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos{filter === "All" ? "" : ` tagged ${filter}`}.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-sand text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
               
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent p-5 pt-16">
                <span className="block font-heading text-lg font-semibold text-white">{item.title}</span>
                <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.18em] text-gold">{item.tags.join(" · ")}</span>
              </span>
              <span className="sr-only">Open larger photo</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current ? `${current.title}, photo ${index! + 1} of ${visible.length}` : "Photo viewer"}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {current ? (
          <div className="relative flex h-[100dvh] w-screen items-center justify-center p-4 md:p-14">
            <figure className="relative flex h-full w-full max-w-6xl flex-col">
              <div className="relative flex-1">
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
              <figcaption className="mt-4 text-center text-sm text-white/85">
                <span className="font-heading font-semibold text-white">{current.title}</span>
                <span className="mx-2 text-white/40">·</span>
                {index! + 1} / {visible.length}
              </figcaption>
            </figure>
            <button type="button" onClick={close} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" autoFocus>
              <X aria-hidden className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </button>
            {visible.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronLeft aria-hidden className="h-6 w-6" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <ChevronRight aria-hidden className="h-6 w-6" />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
