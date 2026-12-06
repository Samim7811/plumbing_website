"use client";

import { FormEvent, useEffect, useState } from "react";
import { LockKeyhole, RefreshCw, LogOut, Droplets } from "lucide-react";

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

  async function loadBookings() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/bookings", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load bookings.");
      setBookings(data.bookings); setLoggedIn(true);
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
        setBookings(data.bookings); setLoggedIn(true);
      } catch (e) { setError(e instanceof Error ? e.message : "Could not load bookings."); }
    })();
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed.");
      setPassword(""); await loadBookings();
    } catch (e) { setError(e instanceof Error ? e.message : "Login failed."); setLoading(false); }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setLoggedIn(false); setBookings([]);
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
