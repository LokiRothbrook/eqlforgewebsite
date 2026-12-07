"use client";

import { useSyncExternalStore } from "react";
import { FALLBACK_VERSION, LATEST_URL, REPO } from "./site";

export type OS = "windows" | "mac" | "linux";

export type FileLink = { label: string; note: string; url: string; size: number };

export type Release = {
  version: string;
  url: string;
  date: string | null;
  files: Record<OS, FileLink[]>;
  live: boolean;
};

type GhAsset = { name: string; browser_download_url: string; size: number };

/** Until GitHub answers (or if it can't be reached), every button goes to the release page. */
export const FALLBACK: Release = {
  version: FALLBACK_VERSION,
  url: LATEST_URL,
  date: null,
  live: false,
  files: {
    windows: [{ label: "Windows installer", note: ".exe", url: LATEST_URL, size: 0 }],
    mac: [{ label: "Mac installer", note: ".dmg", url: LATEST_URL, size: 0 }],
    linux: [{ label: "AppImage", note: "any distro", url: LATEST_URL, size: 0 }],
  },
};

/** Sort a release's files into the three systems. Update signatures and the updater's
 *  own archives and manifest are left out: people only want the installers. */
export function sortAssets(assets: GhAsset[]): Record<OS, FileLink[]> {
  const out: Record<OS, FileLink[]> = { windows: [], mac: [], linux: [] };
  for (const a of assets) {
    const n = a.name.toLowerCase();
    if (n.endsWith(".sig") || n.endsWith(".json") || n.endsWith(".tar.gz") || n.endsWith(".zip")) continue;
    const f = { url: a.browser_download_url, size: a.size };
    if (n.endsWith("-setup.exe") || n.endsWith(".exe")) out.windows.push({ ...f, label: "Windows installer", note: ".exe" });
    else if (n.endsWith(".msi")) out.windows.push({ ...f, label: "Other installer (.msi)", note: ".msi" });
    else if (n.endsWith(".dmg")) {
      const arm = /aarch64|arm64/.test(n);
      const intel = /_x64|x86_64|intel/.test(n);
      out.mac.push({ ...f, label: arm ? "Mac (Apple silicon)" : intel ? "Mac (Intel)" : "Mac installer", note: ".dmg" });
    } else if (n.endsWith(".appimage")) out.linux.push({ ...f, label: "AppImage", note: "any Linux" });
    else if (n.endsWith(".deb")) out.linux.push({ ...f, label: "Ubuntu, Mint, Debian (.deb)", note: ".deb" });
    else if (n.endsWith(".rpm")) out.linux.push({ ...f, label: "Fedora, openSUSE (.rpm)", note: ".rpm" });
  }
  // the .exe installer before the .msi; the AppImage first on Linux
  out.windows.sort((a, b) => Number(b.note === ".exe") - Number(a.note === ".exe"));
  const linuxOrder = ["AppImage", "Ubuntu, Mint, Debian (.deb)", "Fedora, openSUSE (.rpm)"];
  out.linux.sort((a, b) => linuxOrder.indexOf(a.label) - linuxOrder.indexOf(b.label));
  return out;
}

const KEY = "eqlf-release-v2"; // bump when the button labels change

// One shared copy of the newest release: fetched once per visit, cached for the session.
let current: Release = FALLBACK;
let asked = false;
const listeners = new Set<() => void>();

function load() {
  if (asked) return;
  asked = true;
  try {
    const cached = sessionStorage.getItem(KEY);
    if (cached) {
      current = JSON.parse(cached);
      return;
    }
  } catch {}
  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => {
      const files = sortAssets(j.assets ?? []);
      // keep the fallback link for any system this release has no file for
      (Object.keys(files) as OS[]).forEach((os) => {
        if (!files[os].length) files[os] = FALLBACK.files[os];
      });
      current = {
        version: String(j.tag_name ?? FALLBACK_VERSION).replace(/^v/, ""),
        url: j.html_url ?? LATEST_URL,
        date: j.published_at ?? null,
        files,
        live: true,
      };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(current));
      } catch {}
      listeners.forEach((f) => f());
    })
    .catch(() => {});
}

function subscribe(f: () => void) {
  listeners.add(f);
  load();
  return () => listeners.delete(f);
}

export function useRelease(): Release {
  return useSyncExternalStore(subscribe, () => current, () => FALLBACK);
}

function detectOS(): OS | null {
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return "windows";
  if (/Mac OS X|Macintosh/i.test(ua) && !/iPhone|iPad/i.test(ua)) return "mac";
  if (/Linux|X11/i.test(ua) && !/Android/i.test(ua)) return "linux";
  return null;
}

/** The visitor's system, or null on the server and on phones. */
export function useOS(): OS | null {
  return useSyncExternalStore(() => () => {}, detectOS, () => null);
}

export const OS_NAME: Record<OS, string> = { windows: "Windows", mac: "Mac", linux: "Linux" };

export const mb = (n: number) => (n ? `${(n / 1048576).toFixed(n > 104857600 ? 0 : 1)} MB` : "");
