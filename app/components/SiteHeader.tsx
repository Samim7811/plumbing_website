"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Droplets, Phone, ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/our-work", label: "Our Work" },
  { href: "/guides", label: "Guides" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <>
    <div className="topline"><span className="status-dot"/> AVAILABLE FOR BOOKINGS <span className="topline-sep">/</span> RESIDENTIAL & COMMERCIAL PLUMBING <Link href="/contact">REQUEST A SERVICE <ArrowUpRight size={13}/></Link></div>
    <header className="header site-header">
      <Link className="brand" href="/" aria-label="AquaFlow home"><span className="brand-mark"><Droplets size={22}/></span><span>AQUA<span>FLOW</span><small>PLUMBING CO.</small></span></Link>
      <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
        {links.map(item=><Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className={pathname===item.href ? "active" : ""}>{item.label}</Link>)}
        <Link className="nav-mobile-cta" href="/contact" onClick={()=>setOpen(false)}>Request a Service <ArrowUpRight size={15}/></Link>
      </nav>
      <div className="header-actions"><a className="phone-link" href="tel:+15551234567"><Phone size={15}/> +1 (555) 123-4567</a><Link className="button button-dark header-cta" href="/contact">REQUEST A SERVICE <ArrowUpRight size={15}/></Link></div>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X/> : <Menu/>}</button>
    </header>
  </>;
}
