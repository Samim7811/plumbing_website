"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Droplets, Wrench, Waves, Gauge, Hammer, ShieldCheck, ArrowUpRight, X } from "lucide-react";
import BookingForm from "./BookingForm";
import { useCan3D } from "./useCan3D";

const PlumberPush3D = dynamic(() => import("./PlumberPush3D"), { ssr:false });
const services = [
 {icon:Droplets,number:"01",title:"Leak Detection",text:"Find hidden leaks fast with careful diagnostics before a small drip becomes a big repair."},
 {icon:Wrench,number:"02",title:"Pipe Repair & Replacement",text:"Reliable pipe repairs, repiping and upgrades built to last."},
 {icon:Waves,number:"03",title:"Drain Cleaning",text:"Clear stubborn blockages and get sinks, showers and drains flowing again."},
 {icon:Gauge,number:"04",title:"Water Pressure Solutions",text:"Restore consistent water pressure and improve system performance."},
 {icon:Hammer,number:"05",title:"Bathroom Plumbing",text:"Toilet, shower, bathtub, faucet and fixture installation or repair."},
 {icon:ShieldCheck,number:"06",title:"24/7 Emergency Repairs",text:"Rapid help for urgent leaks, burst pipes and unexpected plumbing issues."},
 {icon:Droplets,number:"07",title:"Water Heater Service",text:"Water heater troubleshooting, repair, replacement and installation."},
 {icon:Wrench,number:"08",title:"Toilet Repair & Install",text:"Fix running toilets, clogs, leaks and install modern toilet fixtures."},
 {icon:Waves,number:"09",title:"Sewer Line Services",text:"Sewer diagnostics, line repair and replacement recommendations."},
 {icon:Gauge,number:"10",title:"Garbage Disposal",text:"Kitchen disposal troubleshooting, repair and replacement."},
 {icon:Hammer,number:"11",title:"Kitchen Plumbing",text:"Sink, faucet, dishwasher line and kitchen pipe installation."},
 {icon:ShieldCheck,number:"12",title:"Sump Pump Service",text:"Sump pump inspection, maintenance, repair and replacement."}
];
export default function ServicesCatalog(){
 const can3D = useCan3D();
 const [selected,setSelected]=useState<(typeof services)[number]|null>(null);
 useEffect(()=>{if(!selected)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setSelected(null)};window.addEventListener("keydown",key);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",key)}},[selected]);
 return <>
  <div className="inner-card-grid service-page-grid">{services.map(service=>{const Icon=service.icon;return <button type="button" className="inner-info-card service-page-card" key={service.number} onClick={()=>setSelected(service)}><span className="inner-card-number">{service.number}</span><div className="inner-card-icon"><Icon size={23}/></div><h2>{service.title}</h2><p>{service.text}</p><span className="under-link">REQUEST THIS SERVICE <ArrowUpRight size={14}/></span></button>})}</div>
  {selected&&<div className="service-modal-backdrop service-page-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><section className="service-modal service-page-modal" role="dialog" aria-modal="true" aria-labelledby="service-page-modal-title"><button className="service-modal-close" type="button" aria-label="Close booking form" onClick={()=>setSelected(null)}><X size={20}/></button><div className="plumber-stage">{can3D ? <PlumberPush3D/> : <div className="service-modal-static-art"><span>24/7</span><strong>PLUMBING<br/>SUPPORT</strong><i>●</i></div>}<div className="repair-label repair-label-top">AQUAFLOW · READY TO HELP</div></div><div className="service-modal-content"><span className="section-kicker">SERVICE {selected.number} / BOOK A PLUMBER</span><h2 id="service-page-modal-title">{selected.title}</h2><p className="booking-intro">{selected.text}</p><BookingForm initialService={selected.title} compact/></div></section></div>}
 </>;
}
