"use client";

import { useState } from "react";
import type { Area } from "@/content/types";

export type WorkItem = { id: string; area: Area; node: React.ReactNode };

/** Case studies as pictures, other projects as a list. One filter works on both. */
export function WorkIndex({
  cases,
  projects,
  areas,
  labels,
  note,
}: {
  cases: WorkItem[];
  projects: WorkItem[];
  areas: Record<Area, string>;
  labels: { all: string; filterLabel: string; moreTitle: string };
  note: string;
}) {
  const [area, setArea] = useState<Area | "all">("all");
  const options: ["all" | Area, string][] = [["all", labels.all], ...(Object.entries(areas) as [Area, string][])];
  const off = (a: Area) => area !== "all" && a !== area;

  return (
    <div>
      <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
        {options.map(([id, label]) => (
          <button key={id} type="button" value={id} aria-pressed={area === id} onClick={() => setArea(id)} className="btn btn-line min-h-11 px-4 text-[0.9375rem]">
            {label}
          </button>
        ))}
      </div>

      <ul className="mt-9 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((x) => (
          <li key={x.id} data-area={x.area} hidden={off(x.area)}>
            {x.node}
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-[78ch] text-[0.9375rem] text-text-2">{note}</p>

      <h2 className="h2 mt-16 text-brand md:mt-20">{labels.moreTitle}</h2>
      <ul className="mt-7 border-t border-border-strong">
        {projects.map((x) => (
          <li key={x.id} data-area={x.area} hidden={off(x.area)} className="border-b border-border">
            {x.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
