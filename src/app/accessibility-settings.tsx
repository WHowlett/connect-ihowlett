"use client";
import { useEffect, useState, useRef } from "react";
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
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => { if(e.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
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
  return <section ref={root} className="a11y-settings shrink-0" aria-label="Accessibility preferences">
    <button ref={trigger} type="button" className="connect-icon-control" title="Accessibility" aria-label="Accessibility" aria-expanded={open} aria-controls="a11y-options" onClick={() => setOpen(v=>!v)} style={{display:"grid",placeItems:"center",width:44,height:44,flexShrink:0,padding:0,touchAction:"manipulation"}}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{display:"block",width:24,height:24,minWidth:24,maxWidth:"none",flexShrink:0,pointerEvents:"none"}}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="6" r="1.3" fill="currentColor" stroke="none"/><path d="M6.5 9.5h11M12 9.5v4M12 13.5l-3.5 4M12 13.5l3.5 4"/></svg>
    </button>
    <div id="a11y-options" hidden={!open} className="a11y-options" style={{zIndex:60,maxHeight:"min(65dvh, 480px)",overflowY:"auto",overscrollBehavior:"contain"}}>
      <h2>Make Connect work for you</h2>
      <p>Preferences stay on this device. Your system accessibility settings are respected.</p>
      <label className="a11y-row" htmlFor="a11y-text">Text size <select id="a11y-text" value={p.size} onChange={e => update({...p,size:e.target.value as Preferences["size"]})}><option value="default">Default</option><option value="large">Large</option><option value="extra">Extra large</option></select></label>
      {([["contrast","High contrast"],["motion","Reduce motion"],["focus","Enhanced keyboard focus"],["spacing","Comfortable text spacing"]] as const).map(([key,label]) => <label className="a11y-row" key={key}>{label}<input type="checkbox" checked={p[key]} onChange={e=>update({...p,[key]:e.target.checked})}/></label>)}
      <button type="button" className="a11y-trigger" onClick={()=>update(defaults)}>Reset preferences</button>
      <a href="#communication-accessibility" onClick={()=>setOpen(false)}>Written communication and accommodations ↓</a>
    </div>
  </section>;
}
