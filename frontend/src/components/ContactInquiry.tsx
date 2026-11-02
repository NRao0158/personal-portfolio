import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import { api } from "@/lib/api";
import { InquiryForm } from "./InquiryForm";

export function ContactInquiry() {
  const [projects,setProjects] = useState<Project[] | null>(null);
  const [error,setError] = useState(false);
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    api<{projects: Project[]}>("/api/projects",{signal:controller.signal})
      .then(result => setProjects(result.projects))
      .catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  },[retry]);
  return error ? <div className="api-notice" role="alert">The inquiry form could not load. <button className="button-secondary focus-ring" onClick={() => setRetry(n => n+1)}>Retry inquiry form</button></div> : projects ? <InquiryForm projects={projects} /> : <p className="api-notice" role="status">Loading inquiry form…</p>;
}
