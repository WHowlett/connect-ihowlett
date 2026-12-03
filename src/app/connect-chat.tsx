"use client";

import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";

type Message = { role: "user" | "assistant"; text: string; sources?: string[] };
const prompts = [
  ["Meet Wayne", "Tell me about Wayne's professional background."],
  ["Recruiting & hiring", "What roles and qualifications does Wayne have?"],
  ["Explore his work", "What technical projects has Wayne worked on?"],
  ["Get in touch", "How can I contact Wayne?"],
];
const welcome = "I was hiding in the code, but you found me! I'm Connect AI, Wayne's professional assistant. Let's get to know one another. Curious about his work, looking to hire, or just stopping by? I'm happy to help.";

export default function ConnectChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [motion, setMotion] = useState(true);
  function toggleMotion() { const next = !motion; setMotion(next); document.documentElement.dataset.connectMotion = next ? "on" : "off"; }
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, pending, error]);
  async function send(value: string) {
    const text = value.trim();
    if (!text || busy.current || messages.length >= 20) return;
    busy.current = true;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next); setInput(""); setPending(true); setError("");
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.map(({role,text})=>({role,text})), language: navigator.languages?.[0] || navigator.language || "en" }) });
      if (response.status === 429) throw new Error("Rate limit");
      if (!response.ok) throw new Error("Unavailable");
      const data = await response.json();
      if (typeof data.text !== "string") throw new Error("Invalid response");
      setMessages([...next, { role: "assistant", text: data.text, sources: Array.isArray(data.sources) ? data.sources.filter((url: unknown): url is string => typeof url === "string" && url.startsWith("https://www.ihowlett.com/")) : [] }]);
    } catch {
      setError("Live AI is unavailable right now. You can still explore Wayne's work or reach him directly using the contact links.");
      setMessages(messages); setInput(text);
    } finally { busy.current = false; setPending(false); }
  }
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); void send(input); }
  return (
    <section aria-labelledby="connect-ai-heading" className="connect-chat-panel relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-teal-300/25 bg-[#0d1524]/95 shadow-2xl shadow-teal-950/30">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="connect-ai-mark grid h-11 w-11 place-items-center rounded-xl border border-teal-300/30 bg-teal-400/10 text-2xl text-teal-300">✦</span>
          <div><h2 id="connect-ai-heading" className="font-semibold text-white">Connect AI</h2><p className="text-xs text-slate-400">Professional AI assistant · Preview</p></div>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <button type="button" aria-pressed={motion} onClick={toggleMotion} className="min-h-11 text-slate-300 hover:text-white">Ambient motion: {motion ? "On" : "Off"}</button>
          <button type="button" disabled={pending} onClick={() => {setMessages([]);setError("");setInput("");}} className="min-h-11 text-slate-300 hover:text-white disabled:opacity-50">New chat</button>
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="min-h-11 text-teal-200">{expanded ? "Compact" : "Expand"}</button>
        </div>
      </header>
      <div ref={log} role="log" aria-label="Conversation" aria-live="polite" className={`flex flex-col gap-4 overflow-y-auto p-5 ${expanded ? "h-[65vh]" : "h-[350px] sm:h-[430px]"}`}>
        <div className="connect-welcome max-w-[95%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
          <p className="mb-2 text-lg font-semibold text-white">Hey, you found me! <span aria-hidden="true">👋</span></p>
          {welcome}
        </div>
        {!messages.length && <div className="grid gap-2 sm:grid-cols-2">{prompts.map(([label, question]) => <button key={label} type="button" onClick={() => void send(question)} className="connect-quick-action min-h-12 rounded-xl border border-teal-300/20 bg-teal-400/5 px-3 py-3 text-left text-sm font-medium text-teal-100 hover:border-teal-300/70 hover:bg-teal-400/10">{label} <span aria-hidden="true">↗</span></button>)}</div>}
        {messages.map((message, i) => <div key={i} className={`max-w-[95%] whitespace-pre-wrap break-words rounded-2xl p-4 text-sm leading-6 ${message.role === "user" ? "self-end bg-teal-300 text-slate-950" : "self-start border border-white/10 bg-white/5 text-slate-200"}`}><span className="sr-only">{message.role === "user" ? "You: " : "Connect AI: "}</span>{message.text}{message.sources?.length ? <div className="mt-3 border-t border-current/15 pt-2 text-xs"><p className="font-semibold">Portfolio sources consulted</p><ul className="mt-1 grid gap-1">{message.sources.map(url=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="break-all underline">{url.replace("https://www.ihowlett.com","ihowlett.com")} <span aria-hidden="true">↗</span></a></li>)}</ul></div>:null}</div>)}
        {pending && <p role="status" className="text-sm text-teal-200">Connect AI is responding…</p>}
        {error && <p role="alert" className="rounded-xl border border-amber-400/30 p-3 text-sm text-amber-100">{error}</p>}
      </div>
      <form onSubmit={submit} className="mt-auto border-t border-white/10 p-4">
        <label htmlFor="connect-question" className="sr-only">Ask Connect AI a question</label>
        <div className="flex gap-2 rounded-xl border border-white/15 bg-slate-950/80 p-2 focus-within:border-teal-300">
          <input id="connect-question" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} placeholder="Ask about Wayne…" className="min-w-0 flex-1 bg-transparent px-2 text-base text-white outline-none placeholder:text-slate-400" disabled={pending || messages.length >= 20}/>
          <button type="submit" disabled={pending || !input.trim() || messages.length >= 20} className="min-h-11 rounded-lg bg-teal-300 px-4 text-sm font-bold text-slate-950 disabled:opacity-40">Send <span aria-hidden="true">↑</span></button>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-400">{messages.length >= 20 ? "Conversation limit reached. Start a new chat to continue." : "AI may make mistakes. Please avoid sharing sensitive information."}</p>
      </form>
    </section>
  );
}
