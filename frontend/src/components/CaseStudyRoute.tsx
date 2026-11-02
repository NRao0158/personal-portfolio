import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import { api, ApiError } from "@/lib/api";
import { withBase } from "@/lib/paths";
import { ProjectCaseStudy } from "./ProjectCaseStudy";

export function CaseStudyRoute({slug}: {slug: string}) {
  const [data,setData] = useState<{project: Project; next: Project} | null>(null);
  const [error,setError] = useState("");
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setData(null); setError("");
    Promise.all([api<Project>(`/api/projects/${encodeURIComponent(slug)}`,{signal:controller.signal}),api<{projects:Project[]}>("/api/projects",{signal:controller.signal})])
      .then(([project,result]) => { const index=result.projects.findIndex(p => p.slug === project.slug); setData({project,next:result.projects[(index+1)%result.projects.length] ?? project}); })
      .catch(err => { if (!controller.signal.aborted) setError(err instanceof ApiError && err.status === 404 ? "Project not found." : "The case study could not be loaded. Please try again."); });
    return () => controller.abort();
  },[slug,retry]);
  if (data) return <ProjectCaseStudy project={data.project} nextProject={data.next} />;
  return <main id="main-content" className="site-container min-h-[65vh] py-40"><h1 className="text-3xl font-semibold">{error || "Loading case study…"}</h1>{error && <div className="mt-6 flex gap-4"><button className="button-secondary focus-ring" onClick={() => setRetry(n => n+1)}>Retry case study</button><a className="button-secondary focus-ring" href={withBase("/#work")}>Back to projects</a></div>}</main>;
}
