"use client";

import { useState } from "react";
import { asset } from "@/lib/site";

type Look = { id: string; name: string; title: string; text: string; imgs: [string, string][]; points: string[] };

const LOOKS: Look[] = [
  {
    id: "fantasy",
    name: "Fantasy",
    title: "16 class themes",
    text: "Each class has its own colors and a textured background, like a paladin's plate or a necromancer's bone.",
    imgs: [
      ["fantasy-paladin", "Paladin"],
      ["fantasy-necromancer", "Necromancer"],
    ],
    points: [
      "Metal-style icons and buttons",
      "10 background textures, like leather, marble, stone and wood",
      "A target ring for every class",
      "A spellbook that looks like an old book",
    ],
  },
  {
    id: "neon",
    name: "Neon",
    title: "Bright, glowing lines",
    text: "Easy to read, even in a busy fight. Glowing borders in your colors over a space background.",
    imgs: [
      ["neon-purple", "Neon Purple"],
      ["neon-cyan", "Neon Cyan"],
    ],
    points: ["Glowing borders and title bars", "Line-style icons and glass buttons", "Glowing target rings", "Animated health and mana bars"],
  },
  {
    id: "classic",
    name: "Classic",
    title: "The game's UI, in your colors",
    text: "Keeps the look you're used to, with new colors, backgrounds and all the extra features.",
    imgs: [
      ["classic-velvet", "Royal Velvet"],
      ["classic-leather", "Leather"],
    ],
    points: ["8 color sets, like Leather, Forest and Royal Velvet", "Mix in neon or fantasy pieces if you like", "One window for all your bags, a stats panel and more"],
  },
];

export default function LooksTabs() {
  const [cur, setCur] = useState(0);
  const l = LOOKS[cur];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Starting looks">
        {LOOKS.map((x, i) => (
          <button key={x.id} id={`tab-${x.id}`} role="tab" className="tab" aria-selected={i === cur} aria-controls="look-panel" onClick={() => setCur(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div id="look-panel" role="tabpanel" aria-labelledby={`tab-${l.id}`} className="look" key={l.id}>
        <div className="look-imgs">
          {l.imgs.map(([f, alt]) => (
            <img key={f} src={asset(`/img/looks/${f}.webp`)} alt={`${alt} look`} width={360} height={606} loading="lazy" />
          ))}
        </div>
        <div>
          <h3 style={{ fontSize: "clamp(28px, 3.2vw, 38px)", color: "var(--text)" }}>{l.title}</h3>
          <p className="muted">{l.text}</p>
          <ul>
            {l.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
