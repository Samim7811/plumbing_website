"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";

const serviceOptions = ["Leak Detection","Pipe Repair & Replacement","Drain Cleaning","Water Pressure Solutions","Bathroom Plumbing","24/7 Emergency Repairs","Water Heater Service","Toilet Repair & Install","Sewer Line Services","Garbage Disposal","Kitchen Plumbing","Sump Pump Service","General Plumbing Service"];

export default function BookingForm({ initialService = "General Plumbing Service", compact = false }: { initialService?: string; compact?: boolean }) {
  const [service,setService] = useState(initialService);
  const [submitting,setSubmitting] = useState(false);
  const [error,setError] = useState("");
  const [done,setDone] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setError("");
    const form=event.currentTarget;
    const values=Object.fromEntries(new FormData(form).entries());
    try {
      const response=await fetch("/api/bookings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error || "Could not send your request. Please try again.");
      setDone(true); form.reset();
    } catch(e) { setError(e instanceof Error ? e.message : "Something went wrong. Please try again."); }
    finally { setSubmitting(false); }
  }
  if(done) return <div className="booking-form-success" role="status"><span><Check size={22}/></span><h3>Request received!</h3><p>Thank you. Your service request has been submitted successfully. Our team can follow up using the contact details you provided.</p><button type="button" className="button button-blue" onClick={()=>{setDone(false);setService(initialService);}}>SEND ANOTHER REQUEST <ArrowUpRight size={15}/></button></div>;
  return <form className={compact ? "service-booking-form booking-form-compact" : "service-booking-form booking-form-page"} onSubmit={submit}>
    <label>Full name<input name="name" autoComplete="name" required placeholder="Your full name"/></label>
    <div className="booking-form-row"><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+1 555 000 0000"/></label></div>
    <label>Street address<input name="address" autoComplete="street-address" required placeholder="House number and street name"/></label>
    <div className="booking-form-row"><label>City<input name="city" autoComplete="address-level2" required placeholder="Your city"/></label><label>State / ZIP code<input name="region" autoComplete="address-level1" required placeholder="State, ZIP / Postal code"/></label></div>
    <label>Service needed<select name="service" value={service} onChange={e=>setService(e.target.value)}>{serviceOptions.map(option=><option key={option}>{option}</option>)}</select></label>
    <label>Tell us about the issue<textarea name="message" rows={4} placeholder="Describe the plumbing issue and your preferred visit time..."/></label>
    {error && <p className="booking-error" role="alert">{error}</p>}
    <button className="button button-blue service-booking-submit" type="submit" disabled={submitting}>{submitting ? <>SENDING REQUEST... <LoaderCircle className="spin" size={16}/></> : <>SUBMIT SERVICE REQUEST <ArrowUpRight size={16}/></>}</button>
    <small className="booking-privacy">Your details are used to follow up about this service request.</small>
  </form>;
}
