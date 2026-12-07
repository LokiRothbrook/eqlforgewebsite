"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/site";

export type Shot = { file: string; caption: string };

/** Screenshot thumbnails that open full size, with arrow keys to page through. */
export default function Gallery({ shots, cols, folder = "app" }: { shots: Shot[]; cols?: number; folder?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, step]);
  const s = open === null ? null : shots[open];
  return (
    <>
      <div className="gallery" style={cols ? { gridTemplateColumns: `repeat(${cols}, 1fr)` } : undefined}>
        {shots.map((x, i) => (
          <figure key={x.file}>
            <button type="button" className="shot" onClick={() => setOpen(i)} aria-label={`Open screenshot: ${x.caption}`}>
              <img src={asset(`/img/${folder}/${x.file}.webp`)} alt={x.caption} loading="lazy" />
            </button>
            <figcaption>{x.caption}</figcaption>
          </figure>
        ))}
      </div>
      {s && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={s.caption} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={asset(`/img/${folder}/${s.file}.webp`)} alt={s.caption} />
            <figcaption>{s.caption}</figcaption>
          </figure>
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setOpen(null)}>✕</button>
          {shots.length > 1 && (
            <>
              <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
              <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
