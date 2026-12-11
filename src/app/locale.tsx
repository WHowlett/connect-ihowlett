"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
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
  return <Context.Provider value={{locale,choice,browserLanguage,setChoice:v=>{save(v);updateChoice(v);}}}>{children}</Context.Provider>;
}
export function useLocale(){return useContext(Context);}
export function Localized({en,pt,es}:{en:string;pt:string;es:string}) {
  const {locale}=useLocale();
  return <span lang={locale}>{locale==="pt-BR"?pt:locale==="es"?es:en}</span>;
}
export function LanguageSelector(){
  const {locale,choice,setChoice}=useLocale();
  const label=locale==="pt-BR"?"Idioma":locale==="es"?"Idioma":"Language";
  return <label className="inline-flex items-center gap-2 text-sm"><span className="sr-only">{label}</span><select aria-label={label} value={choice} onChange={e=>setChoice(e.target.value as LocaleChoice)} className="min-h-10 max-w-full rounded-lg border border-slate-500 bg-slate-950 px-2 text-sm text-white"><option value="auto">{locale==="en"?"Auto (device)":locale==="es"?"Automático (dispositivo)":"Automático (dispositivo)"}</option><option value="en">English</option><option value="pt-BR">Português (Brasil)</option><option value="es">Español</option></select></label>;
}
