"use client";

import { FormEvent, useEffect, useState } from "react";
import { LockKeyhole, RefreshCw, LogOut, Droplets } from "lucide-react";

type Project = { id:string; title:string; category:string; description:string; location:string; image_url:string; completed_at:string|null };

type Booking = {
  id: string; customer_name: string; email: string; phone: string;
  street_address: string; city: string; region_postal: string;
  service: string; message: string; status: string; created_at: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [projects,setProjects]=useState<Project[]>([]);
  const [projectError,setProjectError]=useState("");
  const [projectSaving,setProjectSaving]=useState(false);

  async function loadBookings() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/bookings", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load bookings.");
      setBookings(data.bookings); setLoggedIn(true); void loadProjects();
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); setLoggedIn(false); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/admin/bookings", { cache: "no-store" });
        if (response.status === 401) return;
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load bookings.");
        setBookings(data.bookings); setLoggedIn(true); void loadProjects();
      } catch (e) { setError(e instanceof Error ? e.message : "Could not load bookings."); }
    })();
  }, []);

  async function loadProjects(){try{const response=await fetch("/api/projects",{cache:"no-store"});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not load project photos.");setProjects(data.projects||[])}catch(e){setProjectError(e instanceof Error?e.message:"Could not load projects.")}}

  async function addProject(event:FormEvent<HTMLFormElement>){event.preventDefault();setProjectSaving(true);setProjectError("");try{const response=await fetch("/api/admin/projects",{method:"POST",body:new FormData(event.currentTarget)});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not add project.");event.currentTarget.reset();await loadProjects()}catch(e){setProjectError(e instanceof Error?e.message:"Could not add project.")}finally{setProjectSaving(false)}}

  async function deleteProject(id:string){if(!window.confirm("Delete this completed project and its photo?"))return;setProjectError("");try{const response=await fetch("/api/admin/projects",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not delete project.");setProjects(items=>items.filter(item=>item.id!==id))}catch(e){setProjectError(e instanceof Error?e.message:"Could not delete project.")}}

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed.");
      setPassword(""); await loadBookings(); await loadProjects();
    } catch (e) { setError(e instanceof Error ? e.message : "Login failed."); setLoading(false); }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLoggedIn(false); setBookings([]); setProjects([]);
  }

  return <main className="admin-page">
    <header className="admin-header"><a href="/" className="admin-brand"><Droplets/> AQUAFLOW <span>ADMIN</span></a><a href="/">VIEW WEBSITE ↗</a></header>
    {!loggedIn ? <section className="admin-login"><div className="admin-lock"><LockKeyhole/></div><span className="admin-kicker">AQUAFLOW / PRIVATE AREA</span><h1>Booking dashboard</h1><p>Sign in to view customer service requests.</p>
      <form onSubmit={login}><label>Admin password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password" placeholder="Enter admin password"/></label><button disabled={loading}>{loading ? "PLEASE WAIT..." : "UNLOCK DASHBOARD"}</button></form>
      {error && <p className="admin-error">{error}</p>}
    </section> : <section className="admin-dashboard">
      <div className="admin-title"><div><span className="admin-kicker">AQUAFLOW / CUSTOMER ENQUIRIES</span><h1>Booking requests</h1><p>{bookings.length} most recent requests</p></div><div className="admin-actions"><button onClick={()=>void loadBookings()}><RefreshCw size={15}/> Refresh</button><button onClick={logout}><LogOut size={15}/> Log out</button></div></div>
      {error && <p className="admin-error">{error}</p>}
      {loading && <p>Loading bookings...</p>}
      {!loading && bookings.length===0 && <div className="admin-empty">No booking requests yet.</div>}
      <section className="admin-project-manager"><div className="admin-title"><div><span className="admin-kicker">AQUAFLOW / PORTFOLIO</span><h2>Our work photos</h2><p>Add real completed jobs to the public Our Work page.</p></div></div>
      <form className="admin-project-form" onSubmit={addProject}><label>Project title<input name="title" required placeholder="e.g. Kitchen sink pipe replacement"/></label><div className="admin-project-form-row"><label>Service category<input name="category" required placeholder="e.g. Pipe repair"/></label><label>Location<input name="location" placeholder="e.g. Brooklyn, NY"/></label></div><label>Project description<textarea name="description" required rows={3} placeholder="Describe the work completed..."/></label><div className="admin-project-form-row"><label>Completion date<input name="completed_at" type="date"/></label><label>Project photo (JPG, PNG, WebP · max 8 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required/></label></div><button disabled={projectSaving}>{projectSaving?"UPLOADING PHOTO...":"ADD COMPLETED PROJECT"}</button></form>
      {projectError&&<p className="admin-error">{projectError}</p>}<div className="admin-project-list">{projects.map(p=><article className="admin-project-item" key={p.id}><img src={p.image_url} alt={p.title}/><div><strong>{p.title}</strong><p>{p.category}{p.location?" · "+p.location:""}</p></div><button type="button" onClick={()=>void deleteProject(p.id)}>DELETE</button></article>)}</div>
      </section>
      <div className="admin-booking-list">{bookings.map(b=><article className="admin-booking" key={b.id}>
        <div className="admin-booking-top"><strong>{b.customer_name}</strong><span>{new Date(b.created_at).toLocaleString()}</span></div>
        <div className="admin-service">{b.service} · {b.status.toUpperCase()}</div>
        <div className="admin-contact"><a href={`tel:${b.phone}`}>{b.phone}</a><a href={`mailto:${b.email}`}>{b.email}</a></div>
        <p>{b.street_address}, {b.city}, {b.region_postal}</p>
        {b.message && <blockquote>{b.message}</blockquote>}
      </article>)}</div>
    </section>}
  </main>;
}
