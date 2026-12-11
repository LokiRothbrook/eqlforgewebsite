"use client";

import { mb, OS, OS_NAME, useOS, useRelease } from "@/lib/release";
import { CREATE_URL, RELEASES_URL } from "@/lib/site";
import { Apple, Download, Linux, Windows } from "./Icons";

const CARDS: { os: OS; icon: typeof Windows; blurb: string }[] = [
  { os: "windows", icon: Windows, blurb: "For Windows 10 and 11. Windows 7 and 8 aren't supported." },
  { os: "linux", icon: Linux, blurb: "Not sure which one? Get the AppImage. It works on any Linux and updates itself." },
  { os: "mac", icon: Apple, blurb: "For Apple silicon and Intel Macs." },
];

export default function Downloads() {
  const rel = useRelease();
  const mine = useOS();
  const when = rel.date ? new Date(rel.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : null;
  return (
    <>
      <p className="muted" style={{ marginBottom: 40 }}>
        Version <b style={{ color: "var(--gold-hi)" }}>{rel.version}</b>
        {when ? ` · ${when}` : ""} ·{" "}
        <a href={rel.url} target="_blank" rel="noreferrer">What&apos;s new</a>
      </p>
      <div className="dl-cards">
        {CARDS.map(({ os, icon: Icon, blurb }) => (
          <div key={os} className={`frame dl-card${mine === os ? " mine" : ""}`}>
            <div className="os">
              <Icon />
              <h3>{OS_NAME[os]}</h3>
              {mine === os && <span className="badge">Your system</span>}
            </div>
            <p>{blurb}</p>
            <div className="files">
              {rel.files[os].map((f, i) => (
                <a key={f.url + f.label} className={`btn${i === 0 ? " primary" : ""}`} href={f.url}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Download />
                    {f.label}
                  </span>
                  <span>{f.size ? mb(f.size) : f.note}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="dl-foot">
        Can&apos;t install it, or on an older Windows? <a href={CREATE_URL}>Make your UI in your browser</a> instead.
      </p>
      <p className="dl-foot">
        All downloads come from EQL Forge&apos;s <a href={RELEASES_URL} target="_blank" rel="noreferrer">GitHub page</a>.
      </p>
    </>
  );
}
