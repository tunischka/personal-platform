"use client";

import { useTagFilterSort } from "@/hooks/useTagFilterSort";
import type { SortKey } from "@/lib/tags";
import { getTagLabel } from "@/content/tags";
import { projects } from "@/data/projects";
import ProjectBoard from "@/components/kitchen/ProjectBoard";
import { TomatoSticker, TamagoSticker, TakoyakiSticker, BowlSticker } from "@/components/kitchen/FoodStickers";

export default function ProjectsClient() {
  const { allTags, activeTag, setActiveTag, sortBy, setSortBy, visible } =
    useTagFilterSort(projects);

  return (
    <>
      <div className="k-filterbar">
        <div className="k-chips" role="group" aria-label="Filter by tag">
          <button
            type="button"
            className={`k-chip ${activeTag === "ALL" ? "on" : ""}`}
            onClick={() => setActiveTag("ALL")}
            aria-pressed={activeTag === "ALL"}
          >
            all
          </button>
          {allTags.map((id) => (
            <button
              key={id}
              type="button"
              className={`k-chip ${activeTag === id ? "on" : ""}`}
              onClick={() => setActiveTag(id)}
              aria-pressed={activeTag === id}
            >
              {getTagLabel(id).toLowerCase()}
            </button>
          ))}
        </div>

        <label className="k-sort-label">
          <span>sort</span>
          <select
            className="k-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort projects"
          >
            <option value="newest">newest</option>
            <option value="oldest">oldest</option>
            <option value="az">a → z</option>
            <option value="za">z → a</option>
          </select>
        </label>
      </div>

      <div className="board-stage">
        <TomatoSticker className="s-tomato" />
        <TamagoSticker className="s-tamago" />
        <TakoyakiSticker className="s-takoyaki" />
        <BowlSticker className="s-bowl" />
        {visible.length > 0 ? (
          <ProjectBoard items={visible} />
        ) : (
          <div className="project-board k-empty-board">
            <p>nothing on the board for this tag.</p>
          </div>
        )}
      </div>
    </>
  );
}
