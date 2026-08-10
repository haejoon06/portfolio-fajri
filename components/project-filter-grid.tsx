"use client";

import { useMemo, useState } from "react";
import { categories, projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";

type FilterKey = "all" | "featured" | string;
type SortOrder = "newest" | "oldest";

const filterItems: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All" },
  { key: "featured", label: "Featured" },
  ...categories.map((category) => ({ key: category, label: category }))
];

export function ProjectFilterGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const filteredProjects = useMemo(() => {
    const matchedProjects =
      activeFilter === "all"
        ? projects
        : activeFilter === "featured"
          ? projects.filter((project) => project.featured)
          : projects.filter((project) => project.category === activeFilter);

    return sortOrder === "newest" ? matchedProjects : [...matchedProjects].reverse();
  }, [activeFilter, sortOrder]);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Project category filters">
        {filterItems.map((item) => (
          <button
            aria-selected={activeFilter === item.key}
            className={`filter-btn ${activeFilter === item.key ? "active" : ""}`}
            key={item.key}
            onClick={() => setActiveFilter(item.key)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="project-sort">
        <label htmlFor="project-sort">Urutkan proyek</label>
        <select
          id="project-sort"
          onChange={(event) => setSortOrder(event.target.value as SortOrder)}
          value={sortOrder}
        >
          <option value="newest">Terbaru dibuat</option>
          <option value="oldest">Terlama dibuat</option>
        </select>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="text-muted" style={{ marginTop: 16 }}>
          Tidak ada proyek pada kategori ini.
        </p>
      ) : null}
    </>
  );
}
