"use client";

import { useState, type ReactNode } from "react";

export function CvCollapsible({
  count,
  children
}: {
  count: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-controls="cv-other-projects-list"
        aria-expanded={open}
        className="cv-toggle no-print"
        onClick={() => setOpen((prev) => !prev)}
        type="button"
      >
        {open ? "Hide Other Projects" : `Show All ${count} Other Projects`}
      </button>
      <div
        className="cv-collapsible"
        hidden={!open}
        id="cv-other-projects-list"
      >
        {children}
      </div>
    </>
  );
}
