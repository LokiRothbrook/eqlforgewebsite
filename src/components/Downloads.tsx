"use client";

import { mb, OS, OS_NAME, useOS, useRelease } from "@/lib/release";
import { RELEASES_URL } from "@/lib/site";
import { Apple, Download, Linux, Windows } from "./Icons";

const CARDS: { os: OS; icon: typeof Windows; blurb: string }[] = [
  { os: "windows", icon: Windows, blurb: "Windows 10 and 11. The installer adds EQL Forge to the Start menu and keeps it up to date with one click." },
  { os: "linux", icon: Linux, blurb: "The AppImage runs on any distro and updates itself. Prefer packages? Grab the .deb or .rpm. Finds Lutris, Wine and Steam installs on its own." },
  { os: "mac", icon: Apple, blurb: "One universal build for Apple silicon and Intel Macs. Open the disk image and drag EQL Forge to Applications." },
];

export default function Downloads() {
  const rel = useRelease();
  const mine = useOS();
  const when = rel.date ? new Date(rel.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : null;
  return (
    <>
      <p className="muted" style={{ marginBottom: 40 }}>
        Version <b style={{ color: "var(--gold-hi)" }}>{rel.version}</b>
        {when ? ` · released ${when}` : ""} ·{" "}
        <a href={rel.url} target="_blank" rel="noreferrer">Release notes</a>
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
        Every download comes straight from the project&apos;s{" "}
        <a href={RELEASES_URL} target="_blank" rel="noreferrer">GitHub releases</a>, built from the public source code.
      </p>
    </>
  );
}
