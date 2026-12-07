"use client";

import { mb, OS_NAME, useOS, useRelease } from "@/lib/release";
import { Apple, Download, Linux, Windows } from "./Icons";

const ICON = { windows: Windows, mac: Apple, linux: Linux };

/** The big download button: the right file for the visitor's system, straight from the newest release. */
export default function HeroDownload() {
  const rel = useRelease();
  const os = useOS();
  const file = os ? rel.files[os][0] : null;
  const Icon = os ? ICON[os] : Download;
  return (
    <>
      <div className="ctas">
        <a className="btn primary big" href={file ? file.url : "#download"}>
          <Icon />
          <span>
            {os ? `Download for ${OS_NAME[os]}` : "Download free"}
            <span className="sub">
              Version {rel.version}
              {file && file.size ? ` · ${mb(file.size)}` : ""}
            </span>
          </span>
        </a>
        <a className="btn big" href="#looks">See the looks</a>
      </div>
      <p className="meta">
        Free and open source · Windows, Linux and macOS ·{" "}
        <a href="#download">{os ? "Other systems" : "All downloads"}</a>
      </p>
    </>
  );
}
