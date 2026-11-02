import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Project } from "@/data/projects";
import { api } from "@/lib/api";
import { ProjectSection } from "./ProjectSection";

export function ProjectBrowser() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError("");
    const params = filter ? `?q=${encodeURIComponent(filter)}` : "";
    api<{ projects: Project[] }>(`/api/projects${params}`, { signal: controller.signal })
      .then(result => { setProjects(result.projects); setLoading(false); })
      .catch(() => { if (!controller.signal.aborted) { setLoading(false); setError("Projects could not be loaded. Please try again."); } });
    return () => controller.abort();
  }, [filter, retry]);
  function search(event: FormEvent) { event.preventDefault(); setFilter(query.trim()); setRetry(value => value + 1); }
  return <div>
    <form onSubmit={search} className="project-search" aria-label="Search portfolio projects">
      <label htmlFor="project-search">Explore projects</label>
      <div className="flex flex-wrap gap-3">
        <input id="project-search" className="api-input grow" value={query} onChange={e => setQuery(e.target.value)} maxLength={100} placeholder="Search a project, topic, or technology" />
        <button className="button-secondary focus-ring" type="submit">Search projects</button>
        {filter && <button type="button" className="button-tertiary focus-ring" onClick={() => { setQuery(""); setFilter(""); }}>Show all</button>}
      </div>
    </form>
    <div aria-live="polite" aria-busy={loading}>
      {loading ? <p className="api-notice" role="status">Loading projects…</p> : error ? <div className="api-notice" role="alert">{error} <button className="button-secondary focus-ring mt-3" onClick={() => setRetry(value => value + 1)}>Retry projects</button></div> : <>
        <p className="api-notice" role="status">{projects.length} {projects.length === 1 ? "project" : "projects"}{filter ? ` matching “${filter}”` : " available"}.</p>
        {!projects.length && <p className="mb-10">No matches. Try Python, shipment, or computer vision.</p>}
        {projects.map((project,index) => <ProjectSection key={project.slug} project={project} reversed={index === 1} />)}
      </>}
    </div>
  </div>;
}
