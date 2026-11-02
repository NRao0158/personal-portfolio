import { useState } from "react";
import type { FormEvent } from "react";
import type { Project } from "@/data/projects";
import { api, ApiError } from "@/lib/api";

type Fields = { name: string; email: string; project_slug: string; message: string };
type Receipt = { id: string; edit_token: string | null; status: string; message: string };
type Saved = { id: string; token: string };
const empty: Fields = { name: "", email: "", project_slug: "", message: "" };

export function InquiryForm({ projects }: { projects: Project[] }) {
  const [fields,setFields] = useState<Fields>(empty);
  const [saved,setSaved] = useState<Saved | null>(null);
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState("");
  const [error,setError] = useState("");
  const [confirmDelete,setConfirmDelete] = useState(false);
  const [expired,setExpired] = useState(false);
  function change(key: keyof Fields, value: string) { setFields(old => ({ ...old,[key]: value })); }
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setStatus("");
    try {
      const receipt = await api<Receipt>(saved ? `/api/inquiries/${saved.id}` : "/api/inquiries", {
        method: saved ? "PUT" : "POST", body: JSON.stringify(fields),
        headers: saved ? { Authorization: `Bearer ${saved.token}` } : {},
      });
      if (!saved && receipt.edit_token) setSaved({ id: receipt.id, token: receipt.edit_token });
      setStatus(saved ? "Your inquiry was updated." : "Your inquiry was created. You can edit or delete it below.");
      setConfirmDelete(false);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not reach the server. Please try again.");
      if (saved && err instanceof ApiError && err.status === 404) setExpired(true);
    } finally { setBusy(false); }
  }
  async function remove() {
    if (!saved) return;
    setBusy(true); setError(""); setStatus("");
    try {
      await api<void>(`/api/inquiries/${saved.id}`, { method: "DELETE", headers: { Authorization: `Bearer ${saved.token}` } });
      setSaved(null); setFields(empty); setConfirmDelete(false); setStatus("Your inquiry was deleted.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not delete the inquiry. Please try again.");
      if (err instanceof ApiError && err.status === 404) setExpired(true);
    } finally { setBusy(false); }
  }
  return <div className="inquiry-panel" id="inquiry">
    <p className="section-kicker">PROJECT INQUIRY</p>
    <h3 className="mt-3 text-2xl font-semibold">Ask about a project</h3>
    <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]" id="inquiry-note">Interactive demo: inquiries are temporary and no email is sent. Keep this page open to edit or delete yours. For real contact, use Email me above.</p>
    <form onSubmit={submit} className="mt-6 grid gap-5" aria-describedby="inquiry-note">
      <fieldset disabled={busy || expired} className="grid gap-5 disabled:opacity-60">
        <div className="grid gap-5 sm:grid-cols-2">
          <label>Your name<input name="name" className="api-input mt-2" required minLength={1} maxLength={80} value={fields.name} onChange={e => change("name",e.target.value)} autoComplete="name" /></label>
          <label>Email address<input name="email" className="api-input mt-2" type="email" required maxLength={254} value={fields.email} onChange={e => change("email",e.target.value)} autoComplete="email" /></label>
        </div>
        <label>Project<select name="project_slug" className="api-input mt-2" required value={fields.project_slug} onChange={e => change("project_slug",e.target.value)}>
          <option value="">Choose a project</option>{projects.map(p => <option key={p.slug} value={p.slug}>{p.title}</option>)}
        </select></label>
        <label>Your question<textarea name="message" className="api-input mt-2 min-h-28" required minLength={10} maxLength={2000} value={fields.message} onChange={e => change("message",e.target.value)} /></label>
        <div className="flex flex-wrap gap-3"><button type="submit" className="button-primary focus-ring">{busy ? "Saving…" : saved ? "Save changes" : "Create inquiry"}</button>
          {saved && !confirmDelete && <button type="button" className="button-secondary focus-ring" onClick={() => setConfirmDelete(true)}>Delete inquiry</button>}
        </div>
        {confirmDelete && <div className="api-notice"><p>Delete this inquiry? This cannot be undone.</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" className="button-secondary focus-ring" onClick={remove}>Confirm delete</button><button type="button" className="button-tertiary focus-ring" onClick={() => setConfirmDelete(false)}>Keep inquiry</button></div></div>}
      </fieldset>
      {status && <p role="status" className="text-[var(--accent)]">{status}</p>}
      {error && <p role="alert" className="text-red-300">{error}</p>}
      {expired && <button type="button" className="button-secondary focus-ring" onClick={() => { setSaved(null); setExpired(false); setError(""); setConfirmDelete(false); }}>Start new inquiry</button>}
    </form>
  </div>;
}
