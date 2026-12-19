"use client";

import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";
import { useLocale } from "./locale";
import { PlasmaStar } from "./plasma-star";

type Message = { role: "user" | "assistant"; text: string; sources?: string[] };
const prompts = [
  ["Meet Wayne", "Tell me about Wayne's professional background."],
  ["Recruiting & hiring", "What roles and qualifications does Wayne have?"],
  ["Discuss a job description", "How can I compare a job description with Wayne’s documented skills and experience?"],
  ["Explore iCore", "What is iHowlett Core and what has Wayne built so far?"],
  ["How Wayne thinks", "How does Wayne approach architecture, troubleshooting, security and AI?"],
  ["Get in touch", "How can I contact Wayne?"],
];
const welcome = "I was hiding in the code, but you found me! I'm Connect AI, Wayne's professional assistant. Let's get to know one another. Curious about his work, looking to hire, or just stopping by? I'm happy to help.";

const portuguesePrompts = [
  ["Conheça Wayne", "Conte-me sobre a trajetória profissional de Wayne."],
  ["Recrutamento e contratação", "Quais são as funções e qualificações de Wayne?"],
  ["Analisar uma descrição de vaga", "Como posso comparar uma descrição de vaga com as habilidades e a experiência documentadas de Wayne?"],
  ["Explore o iCore", "O que é o iHowlett Core e o que Wayne já construiu?"],
  ["Como Wayne pensa", "Como Wayne aborda arquitetura, solução de problemas, segurança e IA?"],
  ["Entre em contato", "Como posso entrar em contato com Wayne?"],
];
const portugueseWelcome = "Eu estava escondido no código, mas você me encontrou! Sou o Connect AI, assistente profissional de Wayne. Vamos nos conhecer? Quer saber mais sobre o trabalho dele, está contratando ou só passando por aqui? Estou aqui para ajudar.";
const spanishPrompts = [["Conoce a Wayne","Cuéntame sobre la trayectoria profesional de Wayne."],["Reclutamiento y contratación","¿Qué funciones y cualificaciones tiene Wayne?"],["Analizar una oferta de empleo","¿Cómo puedo comparar una oferta con las habilidades y la experiencia documentadas de Wayne?"],["Explora iCore","¿Qué es iHowlett Core y qué ha construido Wayne hasta ahora?"],["Cómo piensa Wayne","¿Cómo aborda Wayne la arquitectura, la resolución de problemas, la seguridad y la IA?"],["Ponte en contacto","¿Cómo puedo contactar con Wayne?"]];
const spanishWelcome = "¡Estaba escondido en el código, pero me encontraste! Soy Connect AI, el asistente profesional de Wayne. ¿Quieres conocer su trabajo, contratarlo o simplemente saludar? Estoy aquí para ayudarte.";
const spanish: Record<string,string> = {"Too many requests. Please try again shortly.":"Demasiadas solicitudes. Inténtalo de nuevo en breve.","Connect AI could not complete the response. Please retry or use the contact links.":"Connect AI no pudo completar la respuesta. Inténtalo de nuevo o usa los enlaces de contacto.","Response copied.":"Respuesta copiada.","Copy unavailable. Select the response text to copy it manually.":"No se pudo copiar. Selecciona el texto para copiarlo manualmente.","Professional AI assistant":"Asistente profesional de IA","Chat language":"Idioma del chat","Auto (device)":"Automático (dispositivo)","New chat":"Nueva conversación","Compact":"Reducir","Expand":"Ampliar","Conversation":"Conversación","Hey, you found me!":"¡Hola, me encontraste!","You: ":"Tú: ","Portfolio sources consulted":"Fuentes del portafolio consultadas","Copy response":"Copiar respuesta","Feedback marked in this session only.":"Valoración guardada solo en esta sesión.","Helpful":"Útil","Not helpful":"No fue útil","Connect AI is writing…":"Connect AI está escribiendo…","Connect AI is thinking…":"Connect AI está pensando…","Jump to latest ↓":"Ir al último mensaje ↓","Ask Connect AI a question":"Haz una pregunta a Connect AI","Ask about Wayne…":"Pregunta sobre Wayne…","Send":"Enviar","Conversation limit reached. Start a new chat to continue.":"Límite de conversación alcanzado. Inicia una nueva conversación para continuar.","AI may make mistakes. Please avoid sharing sensitive information.":"La IA puede cometer errores. Evita compartir información confidencial."};
function sourceTitle(url:string) { const path = new URL(url).pathname.replace(/\/$/,""); if(!path)return "iHowlett portfolio"; if(path.endsWith("/projects/ihowlett-core"))return "iHowlett Core (iCore)"; if(path==="/architecture")return "Engineering mindset & architecture"; if(path==="/resume")return "Role-specific résumés"; const slug=path.split("/").pop() || ""; return slug.split("-").map(w=>(({wazuh:"Wazuh",ssh:"SSH",api:"API",hss:"HSS"} as Record<string,string>)[w] || w.charAt(0).toUpperCase()+w.slice(1))).join(" "); }
function LinkedText({ text }: { text: string }) {
  const allowedHosts = new Set(["www.ihowlett.com", "ihowlett.com", "connect.ihowlett.com", "github.com", "www.linkedin.com"]);
  return <>{text.split(/(\[[^\]\n]+\]\(https:\/\/[^\s<>()]+\)|https:\/\/[^\s<>]+)/g).map((part, i) => {
    const markdown = part.match(/^\[([^\]\n]+)\]\((https:\/\/[^\s<>()]+)\)$/);
    if (!markdown && !part.startsWith("https://")) return part;
    const clean = markdown ? markdown[2] : part.replace(/[.,;)\]]+$/, "");
    const label = markdown ? markdown[1] : clean;
    try {
      const url = new URL(clean);
      if (!allowedHosts.has(url.hostname) || url.username || url.password) return part;
      return <span key={i}><a href={url.href} target="_blank" rel="noopener noreferrer" className="break-words underline">{label}</a>{markdown ? "" : part.slice(clean.length)}</span>;
    } catch { return part; }
  })}</>;
}
export default function ConnectChat({ immersive = false }: { immersive?: boolean }) {
  const {locale, choice: languageChoice} = useLocale();
  const isPortuguese = locale === "pt-BR";
  const tr = (english: string, portuguese: string) => isPortuguese ? portuguese : locale === "es" ? (spanish[english] || english) : english;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const [atBottom, setAtBottom] = useState(true);
  const [feedback, setFeedback] = useState<Record<number, "helpful" | "unhelpful">>({});
  function jumpToLatest() { follow.current = true; if(log.current) log.current.scrollTop = log.current.scrollHeight; setAtBottom(true); }
  const follow = useRef(true);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    if (!messages.length && !pending) { el.scrollTop = 0; follow.current = true; return; }
    if (follow.current) el.scrollTop = el.scrollHeight;
  }, [messages, pending, error, draft, expanded]);
  async function send(value: string) {
    const text = value.trim();
    if (!text || busy.current || messages.length >= 20) return;
    busy.current = true;
    const next: Message[] = [...messages, { role: "user", text }];
    follow.current = true; setMessages(next); setInput(""); setPending(true); setError(""); setDraft(""); setNotice("");
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.map(({role,text})=>({role,text})), language: languageChoice === "auto" ? (navigator.languages?.[0] || navigator.language || "en") : languageChoice, languageExplicit: languageChoice !== "auto" }) });
      if (response.status === 429) throw new Error("Rate limit");
      if (!response.ok) throw new Error("Unavailable");
      if (!response.body) throw new Error("Unavailable");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "", answer = "", doneEvent = false;
      let sources: string[] = [];
      try {
        while (true) {
          const {done,value} = await reader.read();
          if (done) break;
          buffer += decoder.decode(value,{stream:true});
          const lines = buffer.split("\n"); buffer = lines.pop() || "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line);
            if (event.type === "delta" && typeof event.text === "string") { answer += event.text; setDraft(answer); }
            if (event.type === "done") { doneEvent = true; sources = Array.isArray(event.sources) ? event.sources.filter((url:unknown):url is string=>typeof url==="string" && url.startsWith("https://www.ihowlett.com/")) : []; }
            if (event.type === "error") throw new Error("Unavailable");
          }
        }
      } finally { reader.releaseLock(); }
      if (!doneEvent || !answer.trim()) throw new Error("Unavailable");
      setMessages([...next,{role:"assistant",text:answer,sources}]);
    } catch (err) {
      setError(err instanceof Error && err.message==="Rate limit" ? tr("Too many requests. Please try again shortly.", "Muitas solicitações. Tente novamente em instantes.") : tr("Connect AI could not complete the response. Please retry or use the contact links.", "O Connect AI não conseguiu concluir a resposta. Tente novamente ou use os links de contato."));
      setMessages(messages); setInput(text);
    } finally { busy.current = false; setPending(false); setDraft(""); }
  }
  async function copy(text:string) {
    try { await navigator.clipboard.writeText(text); setNotice(tr("Response copied.", "Resposta copiada.")); }
    catch { setNotice(tr("Copy unavailable. Select the response text to copy it manually.", "Não foi possível copiar. Selecione o texto da resposta para copiá-lo manualmente.")); }
  }

  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); void send(input); }
  const emptyConversation = !messages.length && !pending;

  return (
    <section aria-labelledby="connect-ai-heading" lang={locale} className={`connect-chat-panel relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-teal-300/25 bg-[#0d1524]/95 shadow-2xl shadow-teal-950/30 ${expanded ? "connect-chat-expanded" : ""}`}>
      <header className="connect-chat-header flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {(!emptyConversation || immersive) && <PlasmaStar className="connect-chat-star" active={pending} compact />}
          <div><h2 id="connect-ai-heading" className="font-semibold text-white">Connect AI</h2><p className="text-xs text-slate-400">{tr("Professional AI assistant", "Assistente profissional de IA")}</p></div>
        </div>
        <div className="connect-chat-actions flex flex-wrap items-center gap-3 text-sm">
          <button type="button" disabled={pending} onClick={() => {setMessages([]);setError("");setInput("");setNotice("");setFeedback({});setAtBottom(true);follow.current=true;}} className="min-h-11 text-slate-300 hover:text-white disabled:opacity-50">{tr("New chat", "Nova conversa")}</button>
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="min-h-11 text-teal-200">{expanded ? tr("Compact", "Reduzir") : tr("Expand", "Expandir")}</button>
        </div>
      </header>
      <div ref={log} role="log" aria-label={tr("Conversation", "Conversa")} aria-live="polite" onScroll={()=>{const el=log.current;if(el && (messages.length || pending)){follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<100;setAtBottom(follow.current);}}} className={`connect-chat-conversation flex flex-col gap-3 overflow-y-auto sm:gap-4 ${!messages.length && !pending ? "h-auto" : expanded ? "h-[65dvh] min-h-[280px]" : "h-[clamp(340px,55dvh,520px)] sm:h-[430px]"}`}>
        <div className={`connect-welcome ${emptyConversation ? "connect-welcome-empty" : "connect-welcome-history"}`}>
          {emptyConversation && !immersive && (
            <div className="connect-observatory" aria-hidden="true">
              <PlasmaStar className="connect-orb-stage" />
            </div>
          )}
          <div className="min-w-0"><p className="connect-welcome-title">{tr("Hey, you found me!", "Olá, você me encontrou!")}</p>
          <p className="connect-muted text-sm leading-relaxed">{isPortuguese ? portugueseWelcome : locale === "es" ? spanishWelcome : welcome}</p></div>
        </div>
        {!messages.length && <div className="grid gap-2 sm:grid-cols-2">{(isPortuguese ? portuguesePrompts : locale === "es" ? spanishPrompts : prompts).map(([label, question]) => <button key={label} type="button" onClick={() => void send(question)} className="connect-quick-action min-h-12 rounded-xl border border-teal-300/20 bg-teal-400/5 px-3 py-3 text-left text-sm font-medium text-teal-100 hover:border-teal-300/70 hover:bg-teal-400/10">{label} <span aria-hidden="true" className="connect-prompt-arrow">↗</span></button>)}</div>}
        {messages.map((message, i) => <div key={i} className={`shrink-0 max-w-[95%] whitespace-pre-wrap break-words rounded-2xl p-4 text-sm leading-6 ${message.role === "user" ? "self-end bg-teal-300 text-slate-950" : "self-start border border-white/10 bg-white/5 text-slate-200"}`}><span className="sr-only">{message.role === "user" ? tr("You: ", "Você: ") : "Connect AI: "}</span>{message.role==="assistant" ? <LinkedText text={message.text}/> : message.text}{message.sources?.length ? <div className="mt-3 border-t border-current/15 pt-2 text-xs"><p className="font-semibold">{tr("Portfolio sources consulted", "Fontes do portfólio consultadas")}</p><ul className="mt-1 grid gap-1">{message.sources.map(url=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-current/20 px-3 py-2 font-medium hover:underline">{sourceTitle(url)} <span aria-hidden="true">↗</span></a></li>)}</ul></div>:null}{message.role==="assistant" && <div className="mt-2 flex flex-wrap items-center gap-2"><button type="button" onClick={()=>void copy(message.text)} className="min-h-11 rounded-lg px-2 text-xs font-semibold text-teal-200 hover:underline">{tr("Copy response", "Copiar resposta")}</button>{(["helpful","unhelpful"] as const).map(v=><button key={v} type="button" aria-pressed={feedback[i]===v} onClick={()=>{setFeedback(old=>({...old,[i]:v}));setNotice(tr("Feedback marked in this session only.", "Avaliação registrada apenas nesta sessão."));}} className="min-h-11 rounded-lg border border-current/20 px-3 text-xs aria-pressed:font-bold aria-pressed:underline">{v==="helpful"?tr("Helpful", "Útil"):tr("Not helpful", "Não foi útil")}</button>)}</div>}</div>)}
        {pending && <><p role="status" className="text-sm text-teal-200">{draft ? tr("Connect AI is writing…", "Connect AI está escrevendo…") : tr("Connect AI is thinking…", "Connect AI está pensando…")}</p>{draft && <div aria-hidden="true" className="shrink-0 max-w-[95%] whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6">{draft}</div>}</>}
        {error && <p role="alert" className="rounded-xl border border-amber-400/30 p-3 text-sm text-amber-100">{error}</p>}
      </div>
      {!atBottom && (messages.length > 0 || pending) && <button type="button" onClick={jumpToLatest} className="mx-auto mb-2 min-h-11 rounded-full border border-current/20 px-4 text-sm font-medium">{tr("Jump to latest ↓", "Ir para a última mensagem ↓")}</button>}<span role="status" className="px-4 text-xs text-slate-400">{notice}</span><form onSubmit={submit} className="connect-composer mt-auto">
        <label htmlFor="connect-question" className="sr-only">{tr("Ask Connect AI a question", "Faça uma pergunta ao Connect AI")}</label>
        <div className="connect-composer-input flex gap-2 rounded-xl border p-2">
          <input id="connect-question" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} placeholder={tr("Ask about Wayne…", "Pergunte sobre Wayne…")} className="min-w-0 flex-1 bg-transparent px-2 text-base text-white outline-none placeholder:text-slate-400" disabled={pending || messages.length >= 20}/>
          <button type="submit" disabled={pending || !input.trim() || messages.length >= 20} className="min-h-11 rounded-lg bg-teal-300 px-4 text-sm font-bold text-slate-950 disabled:opacity-40">{tr("Send", "Enviar")} <span aria-hidden="true">↑</span></button>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-400">{messages.length >= 20 ? tr("Conversation limit reached. Start a new chat to continue.", "Limite da conversa atingido. Inicie uma nova conversa para continuar.") : tr("AI may make mistakes. Please avoid sharing sensitive information.", "A IA pode cometer erros. Evite compartilhar informações confidenciais.")}</p>
      </form>
    </section>
  );
}
