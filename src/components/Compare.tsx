"use client";

import { useState } from "react";
import { asset } from "@/lib/site";

/** One close-up with a Neon / Fantasy switch. */
export default function Compare({ part, alt }: { part: "icons" | "slots" | "art"; alt: string }) {
  const [style, setStyle] = useState<"neon" | "fantasy">("fantasy");
  return (
    <div>
      <div className="toggle" role="group" aria-label="Style">
        {(["fantasy", "neon"] as const).map((s) => (
          <button key={s} type="button" aria-pressed={style === s} onClick={() => setStyle(s)}>
            {s === "neon" ? "Neon" : "Fantasy"}
          </button>
        ))}
      </div>
      <div className="shot">
        <img src={asset(`/img/closeups/${style}-${part}.png`)} alt={`${alt}, ${style} style`} width={560} height={300} loading="lazy" />
      </div>
    </div>
  );
}
