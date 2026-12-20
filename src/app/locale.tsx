"use client";
import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from "react";
export type LocaleChoice = "auto" | "en" | "pt-BR" | "es";
export type Locale = Exclude<LocaleChoice, "auto">;
const key = "ihowlett_locale";
function normalize(value: string): Locale {
  return /^pt(?:-|$)/i.test(value) ? "pt-BR" : /^es(?:-|$)/i.test(value) ? "es" : "en";
}
function preference(): LocaleChoice {
  const raw = document.cookie.split(";").map(s=>s.trim()).find(s=>s.startsWith(key+"="))?.split("=")[1];
  return raw === "en" || raw === "pt-BR" || raw === "es" ? raw : "auto";
}
function save(value: LocaleChoice) {
  const host = location.hostname;
  const domain = host === "ihowlett.com" || host.endsWith(".ihowlett.com") ? "; Domain=ihowlett.com" : "";
  document.cookie = key+"="+value+"; Path=/; Max-Age=31536000; SameSite=Lax"+domain+(location.protocol==="https:"?"; Secure":"");
}
const Context = createContext<{ locale:Locale; choice:LocaleChoice; browserLanguage:string; setChoice:(v:LocaleChoice)=>void }>({ locale:"en",choice:"auto",browserLanguage:"en",setChoice:()=>{} });
export function LocaleProvider({children}:{children:ReactNode}) {
  const [choice,updateChoice] = useState<LocaleChoice>("auto");
  const [browserLanguage,setBrowserLanguage] = useState("en");
  useEffect(()=>{
    const sync=()=>{updateChoice(preference());setBrowserLanguage(navigator.languages?.[0] || navigator.language || "en");};
    const frame=requestAnimationFrame(sync);
    window.addEventListener("languagechange",sync); window.addEventListener("focus",sync);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("languagechange",sync);window.removeEventListener("focus",sync);};
  },[]);
  const locale=choice==="auto"?normalize(browserLanguage):choice;
  useEffect(()=>{document.documentElement.lang=locale;},[locale]);
  return <Context.Provider value={{locale,choice,browserLanguage,setChoice:v=>{save(v);updateChoice(v);}}}>{children}</Context.Provider>;
}
export function useLocale(){return useContext(Context);}
export function Localized({en,pt,es}:{en:string;pt:string;es:string}) {
  const {locale}=useLocale();
  return <span lang={locale}>{locale==="pt-BR"?pt:locale==="es"?es:en}</span>;
}
export function LanguageSelector(){
  const {locale,choice,setChoice}=useLocale();
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const label=locale==="en"?"Language":"Idioma";
  const choices: {value:LocaleChoice; text:string}[]=[
    {value:"auto",text:locale==="en"?"Automatic (device)":"Automático (dispositivo)"},
    {value:"en",text:"English"},{value:"pt-BR",text:"Português (Brasil)"},{value:"es",text:"Español"}
  ];
  useEffect(()=>{
    if(!open)return;
    const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false);};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus();}};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);};
  },[open]);
  return <div className="relative shrink-0" ref={root}>
    <button ref={trigger} type="button" className="connect-icon-control" title={label} aria-label={label} aria-expanded={open} aria-controls="connect-locale-options" onClick={()=>setOpen(v=>!v)}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>
    </button>
    {open && <div id="connect-locale-options" role="group" aria-label={label} className="connect-locale-menu">
      <p className="px-3 py-2 text-xs font-semibold opacity-75">{label}</p>
      {choices.map(item=><button key={item.value} type="button" aria-pressed={choice===item.value} className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm hover:bg-slate-500/15 focus-visible:ring-2 focus-visible:ring-teal-500" onClick={()=>{setChoice(item.value);setOpen(false);trigger.current?.focus();}}>{item.text}{choice===item.value&&<span aria-hidden="true">✓</span>}</button>)}
    </div>}
  </div>;
}
