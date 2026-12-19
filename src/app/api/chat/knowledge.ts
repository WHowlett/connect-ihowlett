// Only explicitly approved public URLs; no visitor-controlled fetch destinations.
const urls = ["https://www.ihowlett.com/", "https://www.ihowlett.com/projects", "https://www.ihowlett.com/about", "https://www.ihowlett.com/skills", "https://www.ihowlett.com/hiring", "https://www.ihowlett.com/projects/ihowlett-core", "https://www.ihowlett.com/architecture", "https://www.ihowlett.com/resume", "https://www.ihowlett.com/projects/wazuh-ssh-brute-force-detection", "https://www.ihowlett.com/projects/api-security-assessment-hardening", "https://www.ihowlett.com/projects/hss-incident-response-capstone"];
type Passage = { url: string; text: string };
let cached: { expires: number; passages: Passage[] } | undefined;
let loading: Promise<Passage[]> | undefined;
function plain(html: string) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  return main.replace(/<(script|style|nav|footer|header|template|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi," ").replace(/<\/(p|h[1-6]|li|article|section|div)>/gi,"\n").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/[^\S\n]+/g," ").replace(/\n\s*\n/g,"\n").trim();
}
async function fetchPage(url: string): Promise<Passage[]> {
  try {
    const response = await fetch(url,{redirect:"error",signal:AbortSignal.timeout(3500),next:{revalidate:3600}});
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html") || !response.body) return [];
    const reader=response.body.getReader(); const decoder=new TextDecoder(); let html=""; let bytes=0;
    try { while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>1500000){await reader.cancel();return [];}html+=decoder.decode(value,{stream:true});}html+=decoder.decode(); } finally {reader.releaseLock();}
    const lines=plain(html).split("\n").map(x=>x.trim()).filter(Boolean);
    const passages: Passage[]=[]; let chunk="";
    for(const line of lines){if(chunk.length+line.length>1600 && chunk){passages.push({url,text:chunk});chunk="";}chunk+=(chunk?"\n":"")+line.slice(0,1600);}
    if(chunk)passages.push({url,text:chunk});
    return passages.slice(0,35);
  }catch{return [];}
}
async function load() {
  if(cached && cached.expires>Date.now())return cached.passages;
  if(!loading)loading=Promise.all(urls.map(fetchPage)).then(results=>{const passages=results.flat();if(passages.length)cached={expires:Date.now()+3600000,passages};return passages;}).finally(()=>{loading=undefined;});
  return loading;
}
export async function retrieveKnowledge(question:string) {
  const passages=await load();
  const terms=[...new Set(question.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[])].filter(x=>!["what","about","does","tell","wayne","howlett","the","and","for","can","you","que","sobre","design","understand","have","with","experience","work","his","skills","project","projects"].includes(x));
  // Prefer a matching project detail page over incidental mentions on unrelated pages.
  const titleMatches=(url:string)=>terms.filter(t=>new URL(url).pathname.toLowerCase().split(/[^a-z0-9]+/).includes(t)).length;
  const specific=passages.filter(p=>new URL(p.url).pathname.startsWith("/projects/") && titleMatches(p.url)>0);
  const asksIcore = /\bicore\b|ihowlett[\s-]+core/i.test(question);
  const asksArchitecture = /architecture|arquitetura|arquitectura|systems thinking|engineering mindset|how (does|do) (wayne|he|you) think|como (wayne|ele|él) pensa/i.test(question);
  const asksResume = /\br[ée]sum[ée]s?\b|\bcurr[ií]cul[ou]ms?\b|\bcv\b/i.test(question);
  const focused = passages.filter(p => (asksIcore && p.url.endsWith("/projects/ihowlett-core")) || (asksArchitecture && p.url.endsWith("/architecture")) || (asksResume && p.url.endsWith("/resume")));
  const candidates=focused.length?focused:specific.length?specific:passages;
  const ranked=candidates.map(p=>({p,score:terms.reduce((n,t)=>n+(p.text.toLowerCase().includes(t)?2:0),0)+titleMatches(p.url)*6+(focused.includes(p)?8:0)})).sort((a,b)=>b.score-a.score);
  const best=ranked[0]?.score || 0;
  const selected: Passage[]=[];
  for(const item of ranked){if(item.score<=0 || item.score<best*.65 || selected.length>=4)break;if(selected.filter(p=>p.url===item.p.url).length<3)selected.push(item.p);}
  if(!selected.length){for(const url of urls.slice(0,2)){const p=passages.find(x=>x.url===url);if(p)selected.push(p);}}
  return {context:selected.map((p,i)=>"Source "+(i+1)+": "+p.url+"\n"+p.text).join("\n\n"),sources:[...new Set(selected.map(p=>p.url))]};
}
