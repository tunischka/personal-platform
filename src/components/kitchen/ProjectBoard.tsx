"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { getTagLabel } from "@/content/tags";

export function shortTitle(title: string) {
  return title.split(/\s+[—–]\s+/)[0];
}

export default function ProjectBoard({
  items,
  label = "fresh cuts // projects",
}: {
  items: Project[];
  label?: string;
}) {
  return (
    <div className="board-wrap">
      <div className="project-board">
        <span className="handle" aria-hidden="true" />
        <div className="pb-head">
          <span>{label}</span>
          <span className="pb-stamp">order up</span>
        </div>
        <ol className="projects-list">
          {items.map((p, i) => (
            <li key={p.href ?? p.title}>
              <Link className="proj-row" href={p.href ?? "/projects"}>
                <span className="proj-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="proj-body">
                  <span className="proj-title">{shortTitle(p.title)}</span>
                  <span className="proj-meta">{p.tags.map((t) => getTagLabel(t).toLowerCase()).join(" · ")}</span>
                </span>
                <span className="proj-go">writeup ↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
