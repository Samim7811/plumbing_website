"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useCan3D } from "./components/useCan3D";

const Hero3D = dynamic(() => import("./components/Hero3D"), { ssr: false });
const RepairScene3D = dynamic(() => import("./components/RepairScene3D"), { ssr: false });
const PlumberPush3D = dynamic(() => import("./components/PlumberPush3D"), { ssr: false });
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Droplets, Gauge, Hammer, Menu, Phone, ShieldCheck, Sparkles, Zap, Wrench, X, MapPin, Star, BadgeCheck, Waves } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  { icon: Droplets, number: "01", title: "Leak Detection", text: "Find hidden leaks fast with careful diagnostics before a small drip becomes a big repair." },
  { icon: Wrench, number: "02", title: "Pipe Repair & Replacement", text: "Reliable pipe repairs, repiping and upgrades built to last." },
  { icon: Waves, number: "03", title: "Drain Cleaning", text: "Clear stubborn blockages and get sinks, showers and drains flowing again." },
  { icon: Gauge, number: "04", title: "Water Pressure Solutions", text: "Restore consistent water pressure and improve system performance." },
  { icon: Hammer, number: "05", title: "Bathroom Plumbing", text: "Toilet, shower, bathtub, faucet and fixture installation or repair." },
  { icon: ShieldCheck, number: "06", title: "24/7 Emergency Repairs", text: "Rapid help for urgent leaks, burst pipes and unexpected plumbing issues." },
  { icon: Droplets, number: "07", title: "Water Heater Service", text: "Water heater troubleshooting, repair, replacement and installation." },
  { icon: Wrench, number: "08", title: "Toilet Repair & Install", text: "Fix running toilets, clogs, leaks and install modern toilet fixtures." },
  { icon: Waves, number: "09", title: "Sewer Line Services", text: "Sewer diagnostics, line repair and replacement recommendations." },
  { icon: Gauge, number: "10", title: "Garbage Disposal", text: "Kitchen disposal troubleshooting, repair and replacement." },
  { icon: Hammer, number: "11", title: "Kitchen Plumbing", text: "Sink, faucet, dishwasher line and kitchen pipe installation." },
  { icon: ShieldCheck, number: "12", title: "Sump Pump Service", text: "Sump pump inspection, maintenance, repair and replacement." },
];

const steps = [
  ["01", "Tell us what’s wrong", "Share a few details about the issue and where you need help."],
  ["02", "Get a clear estimate", "We explain the recommended fix and pricing before work begins."],
  ["03", "We make it flow", "Our technician arrives prepared and gets your water working again."],
];

export default function Home() {
  const can3D = useCan3D();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeService, setActiveService] = useState<(typeof services)[number] | null>(null);
  const [serviceSubmitted, setServiceSubmitted] = useState(false);
  const [serviceSubmitting, setServiceSubmitting] = useState(false);
  const [serviceError, setServiceError] = useState("");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.to(".pipe-orbit", {
        rotate: 360, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".hero-water", {
        y: 100, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".pipe-main", {
        rotateY: 24, rotateX: -10, scale: 1.06, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>(".service-card")).map((card) => {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        gsap.to(card, { rotateX: (0.5 - py) * 12, rotateY: (px - 0.5) * 14, transformPerspective: 900, duration: 0.35, ease: "power2.out", overwrite: "auto" });
        card.style.setProperty("--mx", `${px * 100}%`); card.style.setProperty("--my", `${py * 100}%`);
      };
      const leave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      card.addEventListener("pointermove", move); card.addEventListener("pointerleave", leave);
      return () => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="topline"><span className="status-dot" /> AVAILABLE FOR BOOKINGS <span className="topline-sep">/</span> RESIDENTIAL & COMMERCIAL PLUMBING <a href="#contact">GET A FREE ESTIMATE <ArrowUpRight size={13} /></a></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="AquaFlow home"><span className="brand-mark"><Droplets size={22} /></span><span>AQUA<span>FLOW</span><small>PLUMBING CO.</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={closeMenu}>Services</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#areas" onClick={closeMenu}>Areas</a><a href="#about" onClick={closeMenu}>About us</a><a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Book a plumber <ArrowUpRight size={15}/></a>
        </nav>
        <div className="header-actions"><a className="phone-link" href="tel:+15551234567"><Phone size={15}/> +1 (555) 123-4567</a><a className="button button-dark header-cta" href="#contact">BOOK A SERVICE <ArrowUpRight size={15}/></a></div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> YOUR LOCAL FLOW EXPERTS <span className="eyebrow-pill">LICENSED & INSURED</span></div>
          <h1>When water<br/>works, <em>life flows.</em></h1>
          <p className="hero-lede">Thoughtful plumbing. Dependable people. From the first drip to the final fitting, we keep your space running smoothly.</p>
          <div className="hero-buttons"><a className="button button-blue" href="#contact">SCHEDULE A SERVICE <ArrowUpRight size={16}/></a><a className="text-link" href="#services">EXPLORE SERVICES <ArrowRight size={16}/></a></div>
          <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><div className="stars">★★★★★</div><small>Trusted by homeowners & businesses</small></div></div>
        </div>
        <div className="hero-art" aria-label="Decorative three-dimensional plumbing pipe illustration">
          {can3D && <Hero3D />}
          <div className="art-glow"/>
          <div className="art-label label-top"><span className="label-dot"/> PRECISION FITTINGS <b>01 / 03</b></div>
          {!can3D && <>
          <div className="pipe-orbit orbit-one"/><div className="pipe-orbit orbit-two"/>
          <div className="pipe-main">
            <div className="pipe-vertical"><div className="pipe-ridge ridge-a"/><div className="pipe-ridge ridge-b"/><div className="pipe-highlight"/></div>
            <div className="pipe-elbow"><div className="elbow-band"/><div className="elbow-shine"/></div>
            <div className="pipe-horizontal"><div className="pipe-ridge ridge-c"/><div className="pipe-ridge ridge-d"/><div className="pipe-highlight"/></div>
            <div className="pipe-joint"><span/><span/><span/></div>
            <div className="pipe-end"/>
            <div className="water-stream"><i/><i/><i/><i/></div>
          </div>
          </>}
          <div className="hero-water"><div className="water-ring ring-a"/><div className="water-ring ring-b"/><div className="water-drop drop-a"/><div className="water-drop drop-b"/><div className="water-drop drop-c"/></div>
          <div className="art-spec spec-one"><span>01</span><div><b>Engineered connections</b><small>Secure. Sealed. Reliable.</small></div></div>
          <div className="art-spec spec-two"><span><Droplets size={17}/></span><div><b>Better water flow</b><small>Made for everyday living.</small></div></div>
          <div className="art-label label-bottom">BUILT AROUND YOUR FLOW <span>✳</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ChevronDown size={14}/></span><span>01 — QUALITY IN EVERY CONNECTION</span><span>EST. 2014</span></div>
      </section>

      <section className="google-reviews-strip" aria-label="Google reviews preview">
        <div className="google-reviews-heading">
          <div className="google-g" aria-hidden="true">G</div>
          <div><span className="google-eyebrow">GOOGLE REVIEWS</span><strong>Trusted service starts with real feedback.</strong></div>
          <span className="google-demo-note">LIVE REVIEWS CONNECTED AT LAUNCH</span>
        </div>
        <div className="google-review-window"><div className="google-review-track">
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Connect your Google Business Profile to show a real customer review here.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Your customers’ feedback will appear here once the business profile is connected.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Show genuine feedback about punctuality, workmanship and service quality.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini" aria-hidden="true"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Connect your Google Business Profile to show a real customer review here.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Connect your Google Business Profile to show a real customer review here.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Your customers’ feedback will appear here once the business profile is connected.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Show genuine feedback about punctuality, workmanship and service quality.</p><small>VERIFIED REVIEW SLOT</small></article>
          <article className="google-review-mini"><div className="google-review-top"><b>Google</b><span>★★★★★</span></div><p>Connect the real profile before publishing customer names or review text.</p><small>VERIFIED REVIEW SLOT</small></article>
        </div></div>
        <a className="google-review-link" href="#contact">CONNECT GOOGLE BUSINESS PROFILE <ArrowUpRight size={14}/></a>
      </section>

      <section className="trust-strip"><div><ShieldCheck/><span><b>Licensed & insured</b><small>Professional standards</small></span></div><div><Clock3/><span><b>On-time service</b><small>Your time matters</small></span></div><div><BadgeCheck/><span><b>Upfront estimates</b><small>No surprise costs</small></span></div><div><Star/><span><b>Quality guaranteed</b><small>Work done with care</small></span></div></section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker reveal">01 / A BETTER KIND OF PLUMBING</div>
        <div className="intro-layout"><h2 className="reveal">Good plumbing<br/>is <em>invisible.</em><br/>Great service isn’t.</h2><div className="intro-copy reveal"><p>At AquaFlow, we believe the best plumbing service is the kind you don’t have to think twice about. Clear communication, careful workmanship and solutions that stand the test of time.</p><a className="under-link" href="#contact">MEET YOUR PLUMBING PARTNER <ArrowUpRight size={15}/></a></div></div>
        <div className="intro-image reveal"><div className="intro-image-grid"/><div className="intro-quote"><Sparkles size={18}/><p>“We don’t just fix pipes.<br/>We bring peace of mind.”</p><small>THE AQUAFLOW PROMISE</small><div className="promise-points"><span><ShieldCheck size={16}/> LICENSED & INSURED</span><span><Zap size={16}/> FAST RESPONSE</span><span><Star size={16}/> CUSTOMER FIRST</span></div></div><div className="intro-photo-collage"><figure className="intro-photo intro-photo-main"><img src="https://generation-plumbing.com/images/clients/GB_Plumbing_bg_burlingame_sf_bay_area_client02.webp" alt="Happy homeowner giving a thumbs-up beside a professional plumber after service"/><figcaption>HAPPY CUSTOMERS</figcaption></figure><figure className="intro-photo intro-photo-top"><img src="https://danielsplumbing.com/wp-content/uploads/2014/07/Helpful-Plumber-1.jpg" alt="Professional plumber repairing pipes beneath a kitchen sink"/><figcaption>EXPERT PIPE REPAIR</figcaption></figure><figure className="intro-photo intro-photo-bottom"><img src="https://media.angi.com/s3fs-public/plumber-and-client-shaking-hands-1751456678.jpg?impolicy=leadImage" alt="Male homeowner and professional plumber shaking hands after a plumbing service"/><figcaption>CARE IN EVERY DETAIL</figcaption></figure></div><div className="intro-image-caption">DETAILS MATTER. EVERY CONNECTION COUNTS.</div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head reveal"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Solutions for every<br/><em>drop & detail.</em></h2></div><p>From routine maintenance to urgent repairs, we bring the right tools and the right attention to every job.</p></div>
        <div className="service-grid">{services.map((service) => { const Icon = service.icon; return <button type="button" className="service-card reveal" onClick={() => { setActiveService(service); setServiceSubmitted(false); }} key={service.number}><div className="service-card-top"><span>{service.number}</span><Icon size={25}/></div><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow"><ArrowUpRight size={17}/></span></button>; })}</div>
        <div className="services-foot"><span>NOT SURE WHAT YOU NEED?</span><a href="#contact">LET’S FIGURE IT OUT TOGETHER <ArrowRight size={15}/></a></div>
      </section>


      {activeService && (
        <div className="service-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveService(null); }}>
          <section className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
            <button className="service-modal-close" type="button" aria-label="Close service details" onClick={() => { setActiveService(null); setServiceSubmitted(false); }}><X size={20}/></button>
            <div className="plumber-stage" aria-hidden="true">
              {can3D ? <PlumberPush3D /> : <>
              <div className="plumber-shadow"/>
              <div className="plumber-character">
                <div className="plumber-helmet"><i/></div>
                <div className="plumber-head"><i className="plumber-eye eye-left"/><i className="plumber-eye eye-right"/><i className="plumber-smile"/></div>
                <div className="plumber-neck"/>
                <div className="plumber-body"><i className="overall-strap strap-left"/><i className="overall-strap strap-right"/><i className="overall-pocket"/><i className="plumber-belt"/><i className="tool-hammer"/></div>
                <div className="plumber-arm arm-left"><i className="plumber-glove"/></div>
                <div className="plumber-arm arm-right"><i className="plumber-glove"/></div>
                <div className="plumber-leg leg-left"/><div className="plumber-leg leg-right"/>
                <div className="plumber-boot boot-left"/><div className="plumber-boot boot-right"/>
              </div>
              <div className="push-panel"><span className="panel-kicker">AQUAFLOW SERVICE</span><strong>LET’S FIX<br/>THAT FLOW.</strong><span className="panel-line"/></div>
              <span className="plumber-spark spark-one">✦</span><span className="plumber-spark spark-two">✧</span></>}
            </div>
            <div className="service-modal-content service-booking-content">
              {serviceSubmitted ? (
                <div className="booking-success" role="status">
                  <div className="success-confetti"><i>✦</i><i>✧</i><i>✦</i><i>✧</i></div>
                  <div className="success-plumber">
                    <div className="plumber-shadow"/>
                    <div className="plumber-character plumber-happy">
                      <div className="plumber-helmet"><i/></div>
                      <div className="plumber-head"><i className="plumber-eye eye-left"/><i className="plumber-eye eye-right"/><i className="plumber-smile"/></div>
                      <div className="plumber-neck"/>
                      <div className="plumber-body"><i className="overall-strap strap-left"/><i className="overall-strap strap-right"/><i className="overall-pocket"/><i className="plumber-belt"/><i className="tool-hammer"/></div>
                      <div className="plumber-arm arm-left"><i className="plumber-glove"/></div>
                      <div className="plumber-arm arm-right"><i className="plumber-glove"/></div>
                      <div className="plumber-leg leg-left"/><div className="plumber-leg leg-right"/>
                      <div className="plumber-boot boot-left"/><div className="plumber-boot boot-right"/>
                    </div>
                  </div>
                  <span className="success-check"><Check size={20}/></span>
                  <span className="section-kicker">AQUAFLOW SERVICE REQUEST</span>
                  <h2 id="service-modal-title">Request received!</h2>
                  <p>Thanks for choosing AquaFlow. Your {activeService.title.toLowerCase()} request has been noted in this demo. Our team will be ready to help.</p>
                  <button className="button button-blue success-done" type="button" onClick={() => { setActiveService(null); setServiceSubmitted(false); }}>DONE <Check size={16}/></button>
                </div>
              ) : (
                <>
                  <span className="section-kicker">SERVICE {activeService.number} / BOOK A PLUMBER</span>
                  <h2 id="service-modal-title">{activeService.title}</h2>
                  <p className="booking-intro">{activeService.text}</p>
                  <form className="service-booking-form" onSubmit={async (event) => {
                    event.preventDefault();
                    setServiceSubmitting(true);
                    setServiceError("");
                    const form = event.currentTarget;
                    const values = Object.fromEntries(new FormData(form).entries());
                    try {
                      const response = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
                      const result = await response.json();
                      if (!response.ok) throw new Error(result.error || "Unable to submit your request. Please try again.");
                      setServiceSubmitted(true);
                    } catch (error) {
                      setServiceError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
                    } finally {
                      setServiceSubmitting(false);
                    }
                  }}>
                    <label>Full name<input name="name" autoComplete="name" required placeholder="e.g. Alex Morgan"/></label>
                    <div className="booking-form-row">
                      <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="alex@email.com"/></label>
                      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+1 555 000 0000"/></label>
                    </div>
                    <label>Street address<input name="address" autoComplete="street-address" required placeholder="House number and street name"/></label>
                    <div className="booking-form-row">
                      <label>City<input name="city" autoComplete="address-level2" required placeholder="Your city"/></label>
                      <label>State / ZIP code<input name="region" autoComplete="address-level1" required placeholder="State, ZIP / Postal code"/></label>
                    </div>
                    <input type="hidden" name="service" value={activeService.title}/><label>Selected service<select aria-label="Selected service" value={activeService.title} disabled><option value={activeService.title}>{activeService.title}</option></select></label>
                    <label>Tell us about the issue<textarea name="message" rows={3} placeholder="Describe the problem, preferred visit time, or any helpful details..."/></label>
                    {serviceError && <p className="booking-error" role="alert">{serviceError}</p>}<button className="button button-blue service-booking-submit" type="submit" disabled={serviceSubmitting}>{serviceSubmitting ? "SENDING REQUEST..." : "SUBMIT BOOKING REQUEST"} <ArrowUpRight size={16}/></button>
                    <small className="booking-privacy">Your details are used to follow up about this service request.</small>
                  </form>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      <section className="feature-band"><div className="feature-art repair-scene" aria-label="Animated plumber repairing a leaking pipe and restoring water flow">
          {can3D && <RepairScene3D />}
          <div className="repair-scene-glow"/>
          <div className="repair-label repair-label-top">LIVE REPAIR SIMULATION <span>●</span></div>
          {!can3D && <>
          <div className="repair-pipe">
            <div className="repair-pipe-vertical"/><div className="repair-pipe-joint"/>
            <div className="repair-leak"><i/><i/><i/></div>
            <div className="repair-water repair-water-before"/>
            <div className="repair-valve"><i/><b/></div>
            <div className="repair-water repair-water-after"><i/><i/><i/><i/></div>
            <div className="repair-pipe-highlight"/>
          </div>
          <div className="repair-plumber">
            <div className="repair-hardhat"/><div className="repair-person-head"><i/><i/><b/></div>
            <div className="repair-person-body"><span/><span/></div>
            <div className="repair-person-arm"><i/></div>
            <div className="repair-tool"/>
            <div className="repair-person-leg leg-a"/><div className="repair-person-leg leg-b"/>
          </div>
          </>}
          <div className="repair-status"><span className="repair-status-dot"/><div><b>LEAK DETECTED</b><small>Technician is on the job</small></div><strong>FIXING</strong></div>
          <div className="repair-label repair-label-bottom">PRESSURE RESTORED <span>✓</span></div>
        </div><div className="feature-copy reveal"><div className="section-kicker">THE AQUAFLOW DIFFERENCE</div><h2>Precision in the<br/>details. <em>Care in<br/>every visit.</em></h2><p>We respect your home, your schedule and your budget. Expect tidy workspaces, honest recommendations and a team that treats your property like its own.</p><a className="button button-light" href="#contact">LET’S TALK ABOUT YOUR PROJECT <ArrowUpRight size={15}/></a></div><div className="feature-index">AF / 014</div></section>

      <section className="emergency-band"><div className="emergency-mark"><Clock3 size={25}/></div><div><span>PLUMBING PROBLEM THAT CAN’T WAIT?</span><h2>Emergency help starts with one call.</h2><p>For urgent leaks or plumbing failures, call the service team and explain what is happening.</p></div><a className="button button-dark" href="tel:+15551234567"><Phone size={16}/> CALL NOW <ArrowUpRight size={15}/></a></section>

      <section className="project-gallery section-pad" id="projects">
        <div className="section-head reveal"><div><div className="section-kicker">03 / THE WORK, UP CLOSE</div><h2>Craftsmanship in<br/><em>every connection.</em></h2></div><p>See our team at work on everyday plumbing repairs, leak fixes and pipe connections.</p></div>
        <div className="project-grid">
          <article className="project-card"><img src="https://www.troyplumbingpros.com/uploads/1/5/5/0/155092647/plumber-troy-mi-plumbing-services-troy-michigan-emergency-plumber-troy-mi-residential-plumbing-troy-commercial-plumbing-troy-mi-drain-cleaning-troy-mi-leak-detection-troy-michigan-water-heater-repair-troy-mi-3_orig.png" alt="Plumber repairing drain pipes beneath a kitchen sink"/><div><span>UNDER-SINK REPAIR</span><h3>Pipe & drain repair</h3></div></article>
          <article className="project-card"><img src="https://www.fbd.ie/media/fbd2018/img/plumber-insurance-1.jpg" alt="Plumber tightening water connections beneath a sink"/><div><span>LEAK DETECTION</span><h3>Leak & fitting repair</h3></div></article>
          <article className="project-card"><img src="https://www.theyesmancan.com/media/efllsqge/dont-diy-plumbing.jpg?width=550" alt="Professional technician fixing a sink waste pipe"/><div><span>PIPE MAINTENANCE</span><h3>Drain connection service</h3></div></article>
          <article className="project-card"><img src="https://static.wixstatic.com/media/2e059b_42c47ae21e5044d882e354df5d4436e9~mv2.png/v1/fill/w_596%2Ch_670%2Cfp_0.33_0.34%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Frame%20110.png" alt="Plumber repairing pipe fittings under a bathroom sink"/><div><span>PLUMBING FIXTURES</span><h3>Sink plumbing repair</h3></div></article>
        </div>
      </section>

      <section className="service-area section-pad" id="areas">
        <div className="area-copy"><div className="section-kicker">04 / WHERE WE WORK</div><h2>Local service.<br/><em>Reliable support.</em></h2><p>Serving homes and businesses across <strong>[Your City]</strong> and nearby communities. Update this list to match the actual locations your company covers.</p><div className="area-tags"><span>[City] Central</span><span>[North Side]</span><span>[South Side]</span><span>[Nearby ZIP Codes]</span></div><a className="under-link" href="#contact">CHECK SERVICE AVAILABILITY <ArrowUpRight size={15}/></a></div>
        <div className="area-map"><div className="map-grid"/><div className="map-pin pin-a"><MapPin size={21}/><span>YOUR SERVICE AREA</span></div><div className="map-pin pin-b"><MapPin size={17}/></div><div className="map-pin pin-c"><MapPin size={17}/></div><div className="map-radius"/></div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="section-head reveal"><div><div className="section-kicker">05 / GOOD TO KNOW</div><h2>Frequently asked<br/><em>questions.</em></h2></div><p>Helpful answers before you schedule a plumbing visit.</p></div>
        <div className="faq-list">
          <details><summary>Do you offer emergency plumbing services?<ChevronDown size={18}/></summary><p>Emergency availability depends on your location and the team’s schedule. Call the number shown on this website to confirm current availability.</p></details>
          <details><summary>Do you provide estimates before work begins?<ChevronDown size={18}/></summary><p>Request an assessment and ask for a written estimate explaining the recommended work, parts and any applicable call-out fees before authorizing repairs.</p></details>
          <details><summary>Which areas do you serve?<ChevronDown size={18}/></summary><p>We serve the locations listed in the Service Areas section. Replace the sample city and ZIP code labels with your real coverage area.</p></details>
          <details><summary>Can I book a plumbing service online?<ChevronDown size={18}/></summary><p>Yes. Select a service card, complete the booking request and provide your contact details. The team can then follow up to confirm the appointment.</p></details>
          <details><summary>Are you licensed and insured?<ChevronDown size={18}/></summary><p>Licensing and insurance vary by contractor and location. Only display this claim after verifying the company’s current credentials and coverage.</p></details>
        </div>
      </section>

      <section className="process section-pad" id="process"><div className="section-kicker reveal">03 / SIMPLE FROM START TO FINISH</div><div className="section-head"><h2 className="reveal">Three steps to<br/><em>peace of mind.</em></h2><p className="reveal">No confusing process. No guesswork. Just good people making your plumbing problems easier.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step reveal" key={n}><span className="step-number">{n}</span><div className="step-line"/><h3>{t}</h3><p>{d}</p></div>)}</div></section>

      <section className="testimonial section-pad" id="reviews"><div className="testimonial-mark">“</div><div className="section-kicker">06 / CUSTOMER FEEDBACK</div><h2 className="reveal">Your experience<br/>means <em>everything.</em></h2><div className="review-card reveal"><div className="review-connect-icon"><Star size={22}/></div><h3>Real customer reviews belong here.</h3><p>Connect the company’s Google Business Profile to display genuine customer feedback and the current rating. Do not publish sample names, ratings or testimonials as real reviews.</p><a className="under-link" href="#contact">HAVE A QUESTION? CONTACT US <ArrowUpRight size={15}/></a></div></section>

      <section className="contact section-pad" id="contact"><div className="contact-left"><div className="section-kicker">05 / LET’S GET THINGS FLOWING</div><h2>Tell us what<br/>needs <em>fixing.</em></h2><p>Send us a few details and our team will get back to you to discuss the next step.</p><div className="contact-detail"><Phone size={17}/><div><small>GIVE US A CALL</small><a href="tel:+15551234567">+1 (555) 123-4567</a></div></div><div className="contact-detail"><MapPin size={17}/><div><small>WHERE WE WORK</small><span>Your city & surrounding areas</span></div></div></div>
        <form className="contact-form" onSubmit={(e)=>{e.preventDefault();setSent(true);}}>{sent ? <div className="form-success"><div><Check size={28}/></div><h3>Thanks for reaching out.</h3><p>Your demo request has been noted. Connect this form to your email or CRM before going live.</p><button type="button" className="under-link" onClick={()=>setSent(false)}>SEND ANOTHER MESSAGE</button></div> : <><div className="form-title"><b>REQUEST A CALLBACK</b><span>WE’LL BE IN TOUCH</span></div><label>Your name<input required placeholder="e.g. Alex Morgan"/></label><div className="form-row"><label>Email address<input required type="email" placeholder="alex@email.com"/></label><label>Phone number<input required type="tel" placeholder="+1 555 000 0000"/></label></div><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s.number}>{s.title}</option>)}<option>Something else</option></select></label><label>Tell us a little more<textarea rows={3} placeholder="Describe the issue or project..."/></label><button className="button button-blue form-submit" type="submit">SEND SERVICE REQUEST <ArrowUpRight size={16}/></button><small className="form-note">By submitting, you agree to be contacted about your enquiry.</small></>}</form>
      </section>

      <footer className="footer"><div className="footer-main"><a className="brand brand-footer" href="#home"><span className="brand-mark"><Droplets size={22}/></span><span>AQUA<span>FLOW</span><small>PLUMBING CO.</small></span></a><p>Better flow. Better living.<br/>Professional plumbing with a personal touch.</p><a className="footer-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 AQUAFLOW PLUMBING CO. ALL RIGHTS RESERVED.</span><span>BUILT ON TRUST. DESIGNED TO FLOW.</span><span>PRIVACY · TERMS</span></div></footer>
    </main>
  );
}
