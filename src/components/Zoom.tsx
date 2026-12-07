"use client";

import Gallery from "./Gallery";

/** A single framed screenshot that opens full size. */
export default function Zoom({ file, caption }: { file: string; caption: string }) {
  return (
    <div className="zoom1">
      <Gallery shots={[{ file, caption }]} cols={1} />
    </div>
  );
}
