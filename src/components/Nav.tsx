"use client";

import { useEffect, useState } from "react";
import { asset, CREATE_URL, KOFI_URL, REPO_URL } from "@/lib/site";
import { Coffee, Download, Github } from "./Icons";

const LINKS = [
  ["#looks", "Looks"],
  ["#features", "Features"],
  ["#tour", "Screenshots"],
  ["#ingame", "In game"],
  ["#start", "Getting started"],
  ["#faq", "Questions"],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${solid || open ? " solid" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src={asset("/img/icon.png")} alt="" width={40} height={40} />
          <span>
            <b className="gilded">EQL Forge</b>
            <small>by Lokisoft</small>
          </span>
        </a>
        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Sections">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={CREATE_URL}>Create</a>
          <a className="only-mobile" href="#download" onClick={() => setOpen(false)}>Download</a>
          <a href={REPO_URL} target="_blank" rel="noreferrer" aria-label="Source code on GitHub">
            <Github width={18} height={18} style={{ verticalAlign: "-3px" }} />
          </a>
          <a href={KOFI_URL} target="_blank" rel="noreferrer" aria-label="Support EQL Forge on Ko-fi" title="Support EQL Forge">
            <Coffee width={18} height={18} style={{ verticalAlign: "-3px" }} />
          </a>
        </nav>
        <a className="btn primary dl" href="#download"><Download />Download</a>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
