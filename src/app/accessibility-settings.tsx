"use client";
import { useEffect, useState } from "react";
type Preferences = { size: "default" | "large" | "extra"; contrast: boolean; motion: boolean; focus: boolean; spacing: boolean };
const defaults: Preferences = { size: "default", contrast: false, motion: false, focus: false, spacing: false };
function apply(p: Preferences) {
  const d = document.documentElement.dataset;
  d.a11ySize = p.size;
  d.a11yContrast = String(p.contrast);
  d.a11yMotion = String(p.motion);
  d.a11yFocus = String(p.focus);
  d.a11ySpacing = String(p.spacing);
}
export default function AccessibilitySettings() {
  const [p,setP] = useState<Preferences>(defaults);
  const [open,setOpen] = useState(false);
  useEffect(() => {
    let next = defaults;
    try {
      const raw = JSON.parse(localStorage.getItem("connect-accessibility") || "{}");
      next = { size: ["large","extra"].includes(raw?.size) ? raw.size : "default", contrast: raw?.contrast === true, motion: raw?.motion === true, focus: raw?.focus === true, spacing: raw?.spacing === true };
    } catch {}
    apply(next);
    const frame = requestAnimationFrame(() => setP(next));
    return () => cancelAnimationFrame(frame);
  }, []);
  function update(next: Preferences) {
    setP(next); apply(next);
    try { localStorage.setItem("connect-accessibility", JSON.stringify(next)); } catch {}
  }
  return <section className="a11y-settings" aria-label="Accessibility preferences">
    <button type="button" className="a11y-trigger" title="Accessibility" aria-label="Accessibility" aria-expanded={open} aria-controls="a11y-options" onClick={() => setOpen(!open)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2M12 10v5m0 0-4 6m4-6 4 6"/></svg>
      <span className="sr-only">Accessibility</span>
    </button>
    <div id="a11y-options" hidden={!open} className="a11y-options">
      <h2>Make Connect work for you</h2>
      <p>Preferences stay on this device. Your system accessibility settings are respected.</p>
      <label className="a11y-row" htmlFor="a11y-text">Text size <select id="a11y-text" value={p.size} onChange={e => update({...p,size:e.target.value as Preferences["size"]})}><option value="default">Default</option><option value="large">Large</option><option value="extra">Extra large</option></select></label>
      {([["contrast","High contrast"],["motion","Reduce motion"],["focus","Enhanced keyboard focus"],["spacing","Comfortable text spacing"]] as const).map(([key,label]) => <label className="a11y-row" key={key}>{label}<input type="checkbox" checked={p[key]} onChange={e=>update({...p,[key]:e.target.checked})}/></label>)}
      <button type="button" className="a11y-trigger" onClick={()=>update(defaults)}>Reset preferences</button>
      <a href="#communication-accessibility" onClick={()=>setOpen(false)}>Written communication and accommodations ↓</a>
    </div>
  </section>;
}
