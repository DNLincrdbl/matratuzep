"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryItem = { src: string; w: number; h: number; alt: string };

export function LightboxGallery({ items, className = "" }: { items: readonly GalleryItem[]; className?: string }) {
  const [idx, setIdx] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIdx(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const item = idx === null ? null : items[idx];

  return (
    <>
      <ul className={`columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3 ${className}`}>
        {items.map((it, i) => (
          <li key={it.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full overflow-hidden rounded-[24px] bg-ice-100"
            >
              <Image
                src={it.src}
                alt={it.alt}
                width={it.w}
                height={it.h}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="sr-only">Nagyítás</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIdx(null)}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-navy-950/95 p-0 backdrop:bg-transparent"
        aria-label="Képnézegető"
      >
        {item && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4 text-white sm:p-6">
              <p className="text-sm tabular-nums text-blue-200">
                {idx! + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="flex size-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="size-6" strokeWidth={1.75} />
                <span className="sr-only">Bezárás</span>
              </button>
            </div>
            <div className="relative flex-1">
              <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain px-4 sm:px-20" />
            </div>
            <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex size-12 items-center justify-center rounded-full bg-white text-navy-900 hover:bg-ice-100"
              >
                <ChevronLeft className="size-6" strokeWidth={1.75} />
                <span className="sr-only">Előző kép</span>
              </button>
              <p className="text-center text-sm text-white/85">{item.alt}</p>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex size-12 items-center justify-center rounded-full bg-white text-navy-900 hover:bg-ice-100"
              >
                <ChevronRight className="size-6" strokeWidth={1.75} />
                <span className="sr-only">Következő kép</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
