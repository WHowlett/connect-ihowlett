"use client";

import Image from "next/image";
import { ProfessionalPortrait } from "./professional-portrait";
import ConnectChat from "./connect-chat";
import { PlasmaStar, ShootingStars } from "./plasma-star";
import { Localized, LanguageSelector, useLocale } from "./locale";
import AccessibilitySettings from "./accessibility-settings";
import { ReactNode, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Code2,
  Download,
  GitBranch,
  Globe,
  GraduationCap,
  Link2,
  Mail,
  MessageSquare,
  Monitor,
  MonitorCheck,
  Moon,
  Network,
  Search,
  Server,
  Share2,
  ShieldCheck,
  Smartphone,
  Sun,
  UserRoundCheck,
  Wrench,
} from "lucide-react";

const siteUrl = "https://connect.ihowlett.com";
const portfolioUrl = "https://www.ihowlett.com";
const resumeUrl = `${portfolioUrl}/resume`;
const cybersecurityResumeUrl = `${portfolioUrl}/docs/wayne-howlett-cybersecurity-soc.pdf`;
const itResumeUrl = `${portfolioUrl}/docs/wayne-howlett-it-support-systems.pdf`;
const icoreUrl = `${portfolioUrl}/projects/ihowlett-core`;
const architectureUrl = `${portfolioUrl}/architecture`;
const projectsUrl = "https://www.ihowlett.com/projects";
const contactUrl = "https://www.ihowlett.com/contact";
const emailAddress = "wayne@ihowlett.com";
const textDisplay = "(983) 217-6195";
const smsHref = "sms:+19832176195";
const shareTitle = "Wayne Howlett | Connect AI & Professional Profile";
const shareText = "Meet Wayne Howlett: IT, cybersecurity, software, applied AI integration and accessible multilingual web experiences. Chat with Connect AI, explore iCore and choose a résumé.";

type IconType = LucideIcon;

type SocialLink = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  tracking: string;
};

type Capability = {
  title: string;
  description: string;
  icon: IconType;
  tags: string[];
};

type ProofItem = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  linkLabel: string;
};

type ExperienceItem = {
  role: string;
  organization: string;
  dates: string;
  technology?: boolean;
};

const socialLinks: SocialLink[] = [
  {
    title: "LinkedIn",
    description: "Professional profile and experience.",
    href: "https://www.linkedin.com/in/wayne-howlett/",
    icon: Link2,
    tracking: "linkedin",
  },
  {
    title: "GitHub",
    description: "Code, technical projects, and repositories.",
    href: "https://github.com/WHowlett",
    icon: GitBranch,
    tracking: "github",
  },
];

const recruiterCapabilities: Capability[] = [
  {
    title: "AI Integration & Automation",
    description:
      "Applied generative AI integration through Connect AI: OpenAI API, context-aware prompts, streamed responses, public portfolio grounding, input validation, and reviewed AI-assisted engineering workflows.",
    icon: Code2,
    tags: ["OpenAI API", "LLM Integration", "Prompt Engineering", "AI Safety"],
  },
  {
    title: "Accessible & Multilingual Web Design",
    description:
      "Implemented browser-language detection and English, Brazilian Portuguese, and Spanish language selection, plus keyboard-friendly interfaces, text sizing, contrast, focus visibility, and reduced-motion preferences.",
    icon: Globe,
    tags: ["Internationalization", "Accessibility", "Inclusive UX", "Responsive Design"],
  },
  {
    title: "IT Support & Troubleshooting",
    description:
      "Support workflows, end-user troubleshooting, remote support, hardware/software issues, Microsoft 365, and clear handoffs.",
    icon: Wrench,
    tags: ["Support", "M365", "RCA"],
  },
  {
    title: "Security Operations & SIEM",
    description:
      "Wazuh, Splunk, alert review, log analysis, incident response, endpoint monitoring, and security investigation notes.",
    icon: MonitorCheck,
    tags: ["Wazuh", "Splunk", "IR"],
  },
  {
    title: "Networking & Systems",
    description:
      "TCP/IP, DNS, DHCP, HTTP/HTTPS, subnetting, routing, VLANs, firewalls, ACLs, segmentation, Linux, and Windows.",
    icon: Server,
    tags: ["Linux", "Windows", "Segmentation"],
  },
  {
    title: "Cloud, API & App Security",
    description:
      "Cloud infrastructure, API security, application security, secure remote access, least privilege, and threat modeling.",
    icon: Cloud,
    tags: ["Cloud", "API security", "Least privilege"],
  },
  {
    title: "Software / Web Development",
    description:
      "Next.js, React, React Native, JavaScript, TypeScript, Python, Docker, Git/GitHub, APIs, and connected services.",
    icon: Code2,
    tags: ["React", "TypeScript", "Docker"],
  },
  {
    title: "Documentation & Root Cause",
    description:
      "Requirements gathering, Scrum-based projects, root cause analysis, technical documentation, and mentoring/support.",
    icon: ClipboardCheck,
    tags: ["Documentation", "Scrum", "Mentoring"],
  },
];

const roleFamilies = [
  "IT Support / Help Desk / Technical Support",
  "Security Analyst / SOC / Security Operations",
  "Junior Security Engineer",
  "Network / Systems Support",
  "Cloud / Application / API Security Support",
  "Technical or software support roles",
];

const proofItems: ProofItem[] = [
  {
    title: "Connect AI — Applied AI & inclusive design",
    description: "This independent professional assistant uses the OpenAI API, curated public knowledge and portfolio sources, streamed replies, multilingual chat, and accessibility-first interface controls. Explore the public implementation.",
    href: "https://github.com/WHowlett/connect-ihowlett",
    icon: Code2,
    linkLabel: "View Connect AI source",
  },
  {
    title: "iHowlett Core — Security-first infrastructure",
    description: "Independent operational platform: hardened Linux, YubiKey-backed access, Tailscale, Cloudflare Zero Trust, Docker, PostgreSQL, backend API, dashboard, monitoring, audit and encrypted backups. Core complete through Phase 19; expansion in progress.",
    href: icoreUrl,
    icon: ShieldCheck,
    linkLabel: "View case study and evidence",
  },
  {
    title: "Wazuh detection & security monitoring labs",
    description:
      "Separate hands-on security monitoring projects covering Linux, Docker, Wazuh, NextDNS, secure networking, centralized monitoring, distributed endpoints, alert/log analysis, segmentation, and endpoint controls. iCore’s dedicated Wazuh integration is planned.",
    href: `${portfolioUrl}/projects/wazuh-ssh-brute-force-detection`,
    icon: MonitorCheck,
    linkLabel: "View Wazuh lab",
  },
  {
    title: "iHowlett.com - Web, API & Cloud",
    description:
      "Next.js/TypeScript environment using APIs, Git/GitHub, cloud hosting, DNS, connected services, deployment troubleshooting, and secure web/API design.",
    href: portfolioUrl,
    icon: Globe,
    linkLabel: "View portfolio",
  },
  {
    title: "Security Analysis & Network Architecture",
    description:
      "Wireshark, Splunk, Linux, Nmap, Metasploit, log/network traffic analysis, VLANs, DMZ concepts, firewalls, ACLs, Zero Trust, trust boundaries, and attack-path analysis.",
    href: projectsUrl,
    icon: Search,
    linkLabel: "Explore proof",
  },
  {
    title: "Professional Technology Experience",
    description:
      "Prior IT support, full-stack development, client support, requirements gathering, Scrum-based projects, and technical mentoring/support.",
    href: resumeUrl,
    icon: BriefcaseBusiness,
    linkLabel: "View resume",
  },
];

const experienceItems: ExperienceItem[] = [
  {
    role: "Professional Driver",
    organization: "Fresh Freight",
    dates: "August 2023 to Present",
  },
  {
    role: "Full Stack Developer / Scrum Master",
    organization: "Play It Forward Music Foundation",
    dates: "January 2023 to June 2023",
    technology: true,
  },
  {
    role: "Peer Assisted Learning Specialist",
    organization: "Santa Rosa Junior College",
    dates: "January 2023 to June 2023",
    technology: true,
  },
  {
    role: "IT & Full Stack Development",
    organization: "Battl Victory Records",
    dates: "May 2022 to November 2022",
    technology: true,
  },
  {
    role: "Junior Software Developer / Scrum Master",
    organization: "SRJC Multicultural Museum",
    dates: "January 2022 to May 2022",
    technology: true,
  },
];

const educationItems = [
  "Flatiron School Cybersecurity Engineering - completed 2026",
  "Associate Degree, Full Stack - Santa Rosa Junior College, 2023",
  "Associate Degree, Web & Multimedia - Santa Rosa Junior College, 2023",
  "Arizona State University - Data Science coursework, 2022-2024",
];

const currentFocusItems = [
  "CompTIA CySA+ — in progress",
  "iHowlett Core — operational core; expansion and validation roadmap",
  "Security operations, SIEM monitoring, and incident response",
  "Networking/infrastructure, segmentation, and endpoint controls",
  "Cloud, API, and application security",
  "Applied AI integration, output validation, and accessible multilingual web experiences",
];

function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">{eyebrow}</p>
      <h2 id={id} className="mt-2 break-words text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
      {children ? <p className="mt-2 max-w-3xl break-words text-sm leading-6 text-slate-300">{children}</p> : null}
    </div>
  );
}

function ExternalLinkIcon() {
  return <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />;
}

function CapabilityCards({ items }: { items: Capability[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <article key={item.title} className="surface-card min-w-0 rounded-lg border border-white/10 bg-slate-900/70 p-3 min-[390px]:p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="break-words font-semibold text-white">{item.title}</h3>
                <p className="mt-2 break-words text-sm leading-6 text-slate-300">{item.description}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="max-w-full break-words rounded-md border border-cyan-200/15 bg-cyan-200/8 px-2.5 py-1 text-xs font-medium text-cyan-100">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ContactPreference({ compact = false }: { compact?: boolean }) {
  return (
    <ScrollReveal>
      <section
        aria-labelledby={compact ? "recruiter-contact" : "contact-preference"}
        className="rounded-lg border border-cyan-200/18 bg-cyan-200/8 p-3 shadow-lg shadow-black/15 min-[390px]:p-4"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-200 text-slate-950">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Preferred communication"} pt={"Comunicação preferida"} es={"Comunicación preferida"} /></p>
            <h2 id={compact ? "recruiter-contact" : "contact-preference"} className="mt-2 text-lg font-semibold text-white">
              <Localized en={"Email, text, or chat preferred"} pt={"Preferência por e-mail, SMS ou chat"} es={"Preferencia por correo, SMS o chat"} />
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              <Localized en={"I communicate in English and require hearing loss accommodations. Email, text or written chat are preferred. Phone calls are possible but not recommended."} pt={"Comunico-me em inglês e preciso de adaptações devido à deficiência auditiva. Prefiro e-mail, SMS ou chat escrito. Chamadas são possíveis, mas não recomendadas."} es={"Me comunico en inglés y necesito adaptaciones por discapacidad auditiva. Prefiero correo, SMS o chat escrito. Las llamadas son posibles, pero no recomendadas."} />
            </p>
            <div className="mt-4 grid gap-2">
              <a
                href={`mailto:${emailAddress}`}
                data-link="email"
                aria-label={`Email Wayne at ${emailAddress}`}
                className="tap-lift flex min-h-12 min-w-0 items-center gap-3 rounded-lg border border-cyan-200/40 bg-slate-950/50 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-slate-950"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-white"><Localized en={"Email Wayne"} pt={"Enviar e-mail ao Wayne"} es={"Enviar correo a Wayne"} /></span>
                  <span className="block break-all text-xs font-medium text-cyan-100/85">{emailAddress}</span>
                </span>
              </a>
              <a
                href={smsHref}
                data-link="text"
                aria-label={`Text Wayne at ${textDisplay}`}
                className="tap-lift flex min-h-12 min-w-0 items-center gap-3 rounded-lg border border-cyan-200/40 bg-slate-950/50 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-slate-950"
              >
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-white"><Localized en={"Text Wayne"} pt={"Enviar SMS ao Wayne"} es={"Enviar SMS a Wayne"} /></span>
                  <span className="block break-words text-xs font-medium text-cyan-100/85">{textDisplay}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

function ShareAndSave({
  onShare,
  shareMessage,
}: {
  onShare: () => void;
  shareMessage: string;
}) {
  return (
    <ScrollReveal>
      <section aria-labelledby="share-save" className="rounded-lg border border-white/10 bg-slate-900/70 p-4 shadow-lg shadow-black/15">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Share"} pt={"Compartilhar"} es={"Compartir"} /></p>
        <h2 id="share-save" className="mt-2 text-lg font-semibold text-white">
          <Localized en={"QR-friendly contact actions"} pt={"Ações de contato via QR code"} es={"Acciones de contacto mediante QR"} />
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2">
          <button
            type="button"
            onClick={onShare}
            data-link="share"
            aria-describedby="share-status"
            className="tap-lift light-sweep flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan-200 px-3 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-100"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <Localized en={"Share"} pt={"Compartilhar"} es={"Compartir"} />
          </button>
          <a
            href="/wayne-howlett.vcf"
            download
            data-link="save-contact"
            className="tap-lift light-sweep flex min-h-12 items-center justify-center gap-2 rounded-lg border border-cyan-200/45 px-3 py-2 text-center text-sm font-bold text-cyan-100 shadow-lg shadow-black/15 transition hover:border-cyan-200 hover:bg-cyan-200/10"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <Localized en={"Save Contact"} pt={"Salvar contato"} es={"Guardar contacto"} />
          </a>
        </div>
        <p id="share-status" role="status" aria-live="polite" aria-atomic="true" className="mt-3 min-h-5 text-sm font-medium text-cyan-100">
          {shareMessage}
        </p>
      </section>
    </ScrollReveal>
  );
}


function FeaturedCore() {
  return (
    <a href={icoreUrl} data-link="icore" className="connect-feature-project group">
      <span className="connect-feature-icon"><ShieldCheck className="size-6" aria-hidden="true" /></span>
      <div className="min-w-0 flex-1">
        <p className="connect-small-label"><Localized en="Featured project" pt="Projeto em destaque" es="Proyecto destacado" /></p>
        <h2 className="mt-1 text-xl font-semibold">iHowlett Core</h2>
        <p className="mt-2 connect-muted text-sm leading-relaxed"><Localized en="Security-first infrastructure with private access, monitoring, API, database and dashboard. An ongoing independent engineering project." pt="Infraestrutura com segurança desde a concepção, acesso privado, monitoramento, API, banco de dados e painel. Um projeto independente de engenharia em andamento." es="Infraestructura centrada en la seguridad con acceso privado, monitorización, API, base de datos y panel. Un proyecto independiente de ingeniería en curso." /></p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium connect-accent">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <Localized en="19/27 phases complete · Expansion in progress" pt="19/27 fases concluídas · Expansão em andamento" es="19/27 fases completadas · Expansión en curso" />
        </div>
      </div>
      <ArrowUpRight className="size-5 shrink-0 connect-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  );
}

function ResumeChoices() {
  return (
    <section aria-label="Professional résumés" className="min-w-0">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold"><Localized en="Choose your résumé" pt="Escolha o currículo" es="Elige el currículum" /></h2>
        <a href={resumeUrl} className="connect-inline-link text-sm"><Localized en="Full résumé page" pt="Página de currículos" es="Página de currículums" /><ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <a href={cybersecurityResumeUrl} target="_blank" rel="noopener noreferrer" data-link="resume-cybersecurity" className="connect-resume-link group">
          <ShieldCheck className="size-5 shrink-0 connect-accent" aria-hidden="true" /><span className="min-w-0 flex-1"><span className="font-semibold"><Localized en="Cybersecurity & SOC" pt="Cibersegurança e SOC" es="Ciberseguridad y SOC" /></span><span className="block text-xs connect-muted"><Localized en="View PDF" pt="Ver PDF" es="Ver PDF" /></span></span><ArrowUpRight className="size-4 shrink-0 connect-accent" aria-hidden="true" />
        </a>
        <a href={itResumeUrl} target="_blank" rel="noopener noreferrer" data-link="resume-it" className="connect-resume-link group">
          <Server className="size-5 shrink-0 connect-accent" aria-hidden="true" /><span className="min-w-0 flex-1"><span className="font-semibold"><Localized en="IT Support & Systems" pt="Suporte de TI e sistemas" es="Soporte de TI y sistemas" /></span><span className="block text-xs connect-muted"><Localized en="View PDF" pt="Ver PDF" es="Ver PDF" /></span></span><ArrowUpRight className="size-4 shrink-0 connect-accent" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Hero({ children }: { children: ReactNode }) {
  const voyage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = voyage.current;
    if (!node) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      node.style.setProperty("--voyage-progress", progress.toFixed(4));
    };
    const schedule = () => { if (!raf) raf = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="connect-voyage" ref={voyage}>
      <div className="connect-voyage-backdrop" aria-hidden="true"><div className="connect-voyage-camera" /></div>
      <section className="connect-voyage-entry" aria-labelledby="voyage-title">
        <ShootingStars />
        <div className="connect-entry-star" aria-hidden="true"><PlasmaStar className="connect-voyage-star" /></div>
        <div className="connect-entry-identity">
          <ProfessionalPortrait featured />
          <div className="min-w-0">
            <p className="connect-entry-name">Wayne Howlett</p>
            <p className="connect-entry-role"><Localized en="IT · Cybersecurity · Software" pt="TI · Cibersegurança · Software" es="TI · Ciberseguridad · Software" /></p>
            <a className="connect-entry-profile-link" href="#meet-wayne"><Localized en="Meet Wayne" pt="Conheça Wayne" es="Conoce a Wayne" /> →</a>
          </div>
        </div>
        <div className="connect-entry-copy">
          <h1 id="voyage-title"><Localized en="Built right." pt="Feito do jeito certo." es="Bien construido." /> <span className="connect-entry-tagline-accent"><Localized en="Secure by design." pt="Seguro desde a concepção." es="Seguro desde el diseño." /></span></h1>
          <p><Localized en="Meet Connect AI, my professional assistant. Explore my work, experience and how I think." pt="Conheça o Connect AI, meu assistente profissional. Explore meu trabalho, experiência e como penso." es="Conoce a Connect AI, mi asistente profesional. Explora mi trabajo, experiencia y cómo pienso." /></p>
          <a href="#connect-conversation" className="connect-entry-primary"><MessageSquare className="size-5" aria-hidden="true" /><Localized en="Meet Connect AI" pt="Conheça o Connect AI" es="Conoce a Connect AI" /> →</a>
        </div>
        <nav className="connect-entry-route" aria-label="Journey navigation">
          <a href="#connect-conversation"><Localized en="AI assistant" pt="Assistente de IA" es="Asistente de IA" /></a>
          <a href="#meet-wayne"><Localized en="Profile" pt="Perfil" es="Perfil" /></a>
          <a href="#voyage-links"><Localized en="Links & résumés" pt="Links e currículos" es="Enlaces y currículos" /></a>
        </nav>
      </section>
      <section aria-labelledby="hero-title" className="connect-stage connect-voyage-deck">
        <div className="connect-intro min-w-0" id="meet-wayne">
          <div className="connect-identity">
            <ProfessionalPortrait />
            <div className="min-w-0">
              <p className="font-semibold text-lg">Wayne Howlett</p>
              <p className="connect-muted text-sm"><Localized en="IT · Security · Software" pt="TI · Segurança · Software" es="TI · Seguridad · Software" /></p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium connect-availability"><span aria-hidden="true" className="connect-status-dot" /><Localized en="Open to technical opportunities" pt="Aberto a oportunidades em tecnologia" es="Abierto a oportunidades tecnológicas" /></p>
            </div>
          </div>
          <h2 id="hero-title" className="connect-intro-title">
            <Localized en="Meet Wayne." pt="Conheça Wayne." es="Conoce a Wayne." />
          </h2>
          <p className="connect-intro-copy">
            <Localized en="I enjoy understanding how things fit together and why they fail. My background spans IT, cybersecurity, networking, software, cloud infrastructure and applied AI—with people and accessibility at the center." pt="Gosto de entender como as coisas se conectam e por que falham. Minha trajetória abrange TI, cibersegurança, redes, software, infraestrutura em nuvem e IA aplicada, com foco nas pessoas e na acessibilidade." es="Me gusta entender cómo encajan las cosas y por qué fallan. Mi trayectoria abarca TI, ciberseguridad, redes, software, infraestructura en la nube e IA aplicada, con las personas y la accesibilidad en el centro." />
          </p>
          <div className="connect-intro-actions">
            <a href={portfolioUrl} className="connect-button connect-button-primary"><Globe className="size-4 shrink-0" aria-hidden="true"/><Localized en="Explore my portfolio" pt="Explore meu portfólio" es="Explora mi portafolio" /><ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a>
            <a href={`${portfolioUrl}/hiring`} className="connect-button connect-button-secondary"><BriefcaseBusiness className="size-4 shrink-0" aria-hidden="true" /><Localized en="Hiring paths" pt="Áreas de contratação" es="Áreas de contratación" /></a>
          </div>
          <div id="communication-accessibility" className="connect-communication">
            <h2 className="flex items-center gap-2 text-sm font-semibold"><MessageSquare className="size-4 connect-accent" aria-hidden="true" /><Localized en="Let's stay in touch" pt="Vamos manter contato" es="Sigamos en contacto" /></h2>
            <div className="mt-3 grid gap-2">
              <a href={`mailto:${emailAddress}`} className="connect-contact-action"><Mail className="size-5 shrink-0 connect-accent" aria-hidden="true"/><span className="min-w-0"><span className="block text-xs connect-muted"><Localized en="Email Wayne" pt="Enviar e-mail ao Wayne" es="Enviar correo a Wayne" /></span><span className="block font-medium break-all">{emailAddress}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true" /></a>
              <a href={smsHref} className="connect-contact-action"><Smartphone className="size-5 shrink-0 connect-accent" aria-hidden="true"/><span className="min-w-0"><span className="block text-xs connect-muted"><Localized en="Text Wayne" pt="Enviar SMS ao Wayne" es="Enviar SMS a Wayne" /></span><span className="block font-medium">{textDisplay}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true" /></a>
            </div>
            <p className="mt-3 text-xs leading-relaxed connect-muted"><Localized en="English-speaking · Hard of hearing. Written communication strongly preferred; calls are possible but not recommended. Please arrange interview accommodations in advance." pt="Falo inglês e tenho deficiência auditiva. Prefiro comunicação por escrito; chamadas são possíveis, mas não recomendadas. Combine adaptações para entrevistas com antecedência." es="Hablo inglés y tengo discapacidad auditiva. Prefiero la comunicación escrita; las llamadas son posibles, pero no recomendadas. Acuerda las adaptaciones para entrevistas con antelación." /></p>
          </div>
        </div>
        <div className="min-w-0" id="connect-conversation"><ConnectChat immersive /></div>
      </section>
      <section className="connect-voyage-links" id="voyage-links" aria-label="Professional resources">
        <div className="connect-feature-row">
          <FeaturedCore />
          <div className="connect-resume-surface" id="resumes"><ResumeChoices /></div>
        </div>
        {children}
      </section>
    </div>
  );
}

function ViewSwitcher({
  recruiterMode,
  setRecruiterMode,
}: {
  recruiterMode: boolean;
  setRecruiterMode: (value: boolean) => void;
}) {
  return (
    <div className="w-full min-w-0 rounded-lg border border-white/10 bg-slate-950/55 p-1 shadow-lg shadow-black/15" role="group" aria-label="Choose view mode">
      <div className="grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setRecruiterMode(false)}
          aria-pressed={!recruiterMode}
          className={`min-h-11 min-w-0 rounded-md px-2 py-2 text-sm font-bold transition min-[390px]:px-3 ${
            !recruiterMode ? "bg-cyan-200 text-slate-950 shadow-lg shadow-cyan-950/25" : "text-slate-300 hover:bg-cyan-200/10 hover:text-cyan-100"
          }`}
        >
          <Localized en={"Explore"} pt={"Explorar"} es={"Explorar"} />
        </button>
        <button
          type="button"
          onClick={() => setRecruiterMode(true)}
          aria-pressed={recruiterMode}
          className={`min-h-11 min-w-0 rounded-md px-2 py-2 text-sm font-bold transition min-[390px]:px-3 ${
            recruiterMode ? "bg-cyan-200 text-slate-950 shadow-lg shadow-cyan-950/25" : "text-slate-300 hover:bg-cyan-200/10 hover:text-cyan-100"
          }`}
        >
          <Localized en={"For recruiters"} pt={"Para recrutadores"} es={"Para reclutadores"} />
        </button>
      </div>
    </div>
  );
}

function SiteHeader({
  recruiterMode,
  setRecruiterMode,
  children,
}: {
  recruiterMode: boolean;
  setRecruiterMode: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <header className="connect-header flex min-w-0 flex-wrap items-center justify-between gap-3 py-4">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-200 focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-slate-950">
        <Localized en={"Skip to content"} pt={"Pular para o conteúdo"} es={"Saltar al contenido"} />
      </a>
      <div className="connect-brand flex min-w-0 items-center gap-3">
        <Image src="/assets/brand/wh-mark-dark.png" alt="" width={280} height={229} unoptimized className="connect-brand-mark connect-mark-dark shrink-0" />
        <Image src="/assets/brand/wh-mark-light.png" alt="" width={280} height={229} unoptimized className="connect-brand-mark connect-mark-light shrink-0" />
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-white">Wayne Howlett</p>
          <p className="break-words text-xs connect-muted"><Localized en="Personal network · Connect" pt="Rede profissional · Connect" es="Red profesional · Connect" /></p>
        </div>
      </div>
      <div className="connect-nav"><ViewSwitcher recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode} /></div>
      <div className="connect-settings">{children}</div>
    </header>
  );
}

function StandardView({onShare,shareMessage}:{onShare:()=>void;shareMessage:string}) {
  const links = [
    { en:"Skills", pt:"Competências", es:"Habilidades", href:`${portfolioUrl}/skills`, icon:Wrench },
    { en:"Projects", pt:"Projetos", es:"Proyectos", href:projectsUrl, icon:BriefcaseBusiness },
    { en:"Architecture", pt:"Arquitetura", es:"Arquitectura", href:architectureUrl, icon:Network },
    { en:"Contact", pt:"Contato", es:"Contacto", href:contactUrl, icon:Mail },
    ...socialLinks.map(link => ({en:link.title,pt:link.title,es:link.title,href:link.href,icon:link.icon})),
  ];
  return (
    <section className="connect-professional-links" aria-labelledby="professional-links-title">
      <div>
        <h2 id="professional-links-title" className="text-lg font-semibold"><Localized en="Explore & connect" pt="Explore e conecte-se" es="Explora y conecta" /></h2>
        <p className="mt-1 connect-muted text-sm"><Localized en="Go deeper into my work or connect on a professional platform." pt="Explore meu trabalho em detalhes ou conecte-se em uma plataforma profissional." es="Profundiza en mi trabajo o conecta en una plataforma profesional." /></p>
      </div>
      <div className="flex flex-wrap gap-2">
        {links.map(link => {
          const Icon = link.icon;
          return <a key={link.en} href={link.href} className="connect-link connect-nav-link"><Icon className="size-4 connect-accent" aria-hidden="true" /><Localized en={link.en} pt={link.pt} es={link.es} /><ArrowUpRight className="size-3.5" aria-hidden="true" /></a>;
        })}
        <button type="button" className="connect-link connect-nav-link" onClick={onShare}><Share2 className="size-4 connect-accent" aria-hidden="true" /><Localized en="Share link" pt="Compartilhar link" es="Compartir enlace" /></button>
      </div>
      {shareMessage && <p role="status" className="text-sm connect-muted">{shareMessage}</p>}
    </section>
  );
}

function RecruiterIntro() {
  return (
    <section className="connect-recruiter-intro" aria-labelledby="recruiter-title">
      <div className="min-w-0">
        <div className="connect-identity">
          <ProfessionalPortrait featured />
          <div className="min-w-0"><p className="connect-small-label"><Localized en="For recruiters" pt="Para recrutadores" es="Para reclutadores" /></p><p className="font-semibold text-xl">Wayne Howlett</p><p className="text-sm connect-availability"><Localized en="Open to technical opportunities" pt="Aberto a oportunidades em tecnologia" es="Abierto a oportunidades tecnológicas" /></p></div>
        </div>
        <h1 id="recruiter-title" className="connect-recruiter-title"><Localized en="See how I fit your team." pt="Veja como posso contribuir com sua equipe." es="Descubre cómo puedo contribuir a tu equipo." /></h1>
        <p className="mt-3 max-w-2xl connect-muted leading-relaxed"><Localized en="Explore my technical capabilities, previous professional technology work, education and hands-on project evidence. Choose a role to see how I reason, troubleshoot, and validate decisions in that field." pt="Explore minhas competências técnicas, experiência profissional anterior em tecnologia, formação e evidências de projetos práticos. Escolha uma função para ver como raciocino, resolvo problemas e valido decisões nessa área." es="Explora mis capacidades técnicas, experiencia profesional previa en tecnología, formación y evidencias de proyectos prácticos. Elige un puesto para ver cómo razono, resuelvo problemas y valido decisiones en ese campo." /></p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a className="connect-button connect-button-primary" href={`${portfolioUrl}/hiring`}><BriefcaseBusiness className="size-4" aria-hidden="true" /><Localized en="Explore hiring paths" pt="Explore as áreas de contratação" es="Explora las áreas de contratación" /><ArrowUpRight className="size-4" aria-hidden="true" /></a>
          <a className="connect-button connect-button-secondary" href={`${portfolioUrl}/skills`}><Wrench className="size-4" aria-hidden="true" /><Localized en="Search skills" pt="Pesquisar competências" es="Buscar habilidades" /></a>
          <a className="connect-button connect-button-secondary" href={architectureUrl}><Network className="size-4" aria-hidden="true" /><Localized en="How I think" pt="Como eu penso" es="Cómo pienso" /></a>
        </div>
      </div>
      <div className="connect-resume-surface grid content-start gap-4">
        <ResumeChoices />
        <div id="communication-accessibility" className="connect-recruiter-communication">
          <h2 className="text-sm font-semibold"><Localized en="Direct contact" pt="Contato direto" es="Contacto directo" /></h2>
          <div className="mt-2 grid gap-2">
            <a href={`mailto:${emailAddress}`} className="connect-contact-action"><Mail className="size-4 shrink-0 connect-accent" aria-hidden="true" /><span className="min-w-0 break-all">{emailAddress}</span><ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a>
            <a href={smsHref} className="connect-contact-action"><Smartphone className="size-4 shrink-0 connect-accent" aria-hidden="true" /><span>{textDisplay}</span><ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true"/></a>
          </div>
          <p className="mt-3 text-xs leading-relaxed connect-muted"><Localized en="English-speaking · Hard of hearing. Written communication preferred; phone calls are possible but not recommended. Please arrange interview accommodations in advance." pt="Falo inglês e tenho deficiência auditiva. Prefiro comunicação por escrito; chamadas são possíveis, mas não recomendadas. Combine adaptações para entrevistas com antecedência." es="Hablo inglés y tengo discapacidad auditiva. Prefiero la comunicación escrita; las llamadas son posibles, pero no recomendadas. Acuerda las adaptaciones para entrevistas con antelación." /></p>
        </div>
      </div>
    </section>
  );
}

function RecruiterSnapshot() {
  const signals = [
    "Professional technology experience in IT support, full-stack development, client support, requirements gathering, Scrum projects, and technical mentoring/support.",
    "iHowlett Core: operational hardened Linux infrastructure, private identity-aware access, containerized API, database, dashboard, monitoring and encrypted backups. Separate Wazuh detection and monitoring labs.",
    "Comfortable across support, networking, systems, security operations, cloud/API/application security, and software development contexts.",
    "Demonstrated applied AI integration with Connect AI, multilingual interface and chat design, and accessibility-focused web controls.",
  ];

  return (
    <ScrollReveal>
      <section aria-labelledby="recruiter-snapshot" className="rounded-lg border border-cyan-200/20 bg-cyan-200/8 p-5 shadow-lg shadow-black/15 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan-200 text-slate-950">
            <UserRoundCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Recruiter snapshot"} pt={"Resumo para recrutadores"} es={"Resumen para reclutadores"} /></p>
            <h2 id="recruiter-snapshot" className="mt-2 text-2xl font-semibold tracking-tight text-white">
              <Localized en={"Professional technology experience plus current security infrastructure work"} pt={"Experiência profissional em tecnologia e trabalho atual em infraestrutura de segurança"} es={"Experiencia profesional en tecnología y trabajo actual en infraestructura de seguridad"} />
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Wayne brings prior professional technical roles together with active hands-on security operations, networking,
              cloud, systems, and development work.
            </p>
          </div>
        </div>
        <ul className="mt-5 grid gap-3">
          {signals.map((signal) => (
            <li key={signal} className="flex gap-3 text-sm leading-6 text-slate-200">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
              <span>{signal}</span>
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}

function WhereIFit() {
  return (
    <ScrollReveal>
      <section aria-labelledby="where-fit">
        <SectionHeading id="where-fit" eyebrow="Where I fit" title="Role families I can support">
          Broad technical roles where troubleshooting, documentation, systems thinking, and security awareness matter.
        </SectionHeading>
        <div className="grid gap-2">
          {roleFamilies.map((role) => (
            <div key={role} className="flex min-w-0 items-start gap-3 rounded-lg border border-white/10 bg-slate-900/70 p-3 text-sm font-medium leading-6 text-slate-200 shadow-lg shadow-black/10">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
              <span className="min-w-0 break-words">{role}</span>
            </div>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}

function ProofSection() {
  return (
    <ScrollReveal>
      <section aria-labelledby="selected-proof">
        <SectionHeading id="selected-proof" eyebrow="Selected proof" title="Evidence across support, systems, security, cloud, and development">
          Review a working independent infrastructure platform, hands-on security labs, software projects and prior professional technology experience.
        </SectionHeading>
        <div className="grid gap-3 md:grid-cols-2">
          {proofItems.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="surface-card flex h-full min-w-0 flex-col rounded-lg border border-white/10 bg-slate-900/70 p-3 shadow-lg shadow-black/15 min-[390px]:p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 break-words text-sm leading-6 text-slate-300">{item.description}</p>
                  </div>
                </div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-cyan-200/35 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-200/10"
                >
                  {item.linkLabel}
                  <ExternalLinkIcon />
                </a>
              </article>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
}

function ExperienceSignal() {
  return (
    <ScrollReveal>
      <section aria-labelledby="experience-signal" className="rounded-lg border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-black/15 sm:p-6">
        <SectionHeading id="experience-signal" eyebrow={<Localized en={"Experience"} pt={"Experiência"} es={"Experiencia"} />} title={<Localized en={"Professional experience"} pt={"Experiência profissional"} es={"Experiencia profesional"} />}>
          <Localized en={"My work history spans technology, client support and professional driving."} pt={"Minha experiência profissional inclui tecnologia, suporte a clientes e condução profissional."} es={"Mi trayectoria profesional abarca tecnología, soporte al cliente y conducción profesional."} />
        </SectionHeading>
        <div className="grid gap-3">
          {experienceItems.map((item) => (
            <article key={`${item.role}-${item.organization}`} className="grid gap-2 border-t border-white/10 pt-3 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div>
                <h3 className="break-words font-semibold text-white">{item.role}</h3>
                <p className="mt-1 break-words text-sm text-slate-300">{item.organization}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                {item.technology ? (
                  <span className="rounded-md border border-cyan-200/20 bg-cyan-200/10 px-2 py-1 text-xs font-semibold text-cyan-100">
                    <Localized en={"Technology"} pt={"Tecnologia"} es={"Tecnología"} />
                  </span>
                ) : null}
                <span className="text-sm text-slate-400">{item.dates}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}

function CurrentFocus() {
  return (
    <ScrollReveal>
      <section aria-labelledby="current-focus" className="rounded-lg border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-black/15">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
            <BadgeCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Current focus"} pt={"Foco atual"} es={"Enfoque actual"} /></p>
            <h2 id="current-focus" className="mt-2 text-lg font-semibold text-white">
              <Localized en={"Certification and practical technical work"} pt={"Certificação e trabalho técnico prático"} es={"Certificación y trabajo técnico práctico"} />
            </h2>
          </div>
        </div>
        <ul className="mt-4 grid gap-2">
          {currentFocusItems.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}

function Education() {
  return (
    <ScrollReveal>
      <section aria-labelledby="education" className="rounded-lg border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-black/15">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Education"} pt={"Formação"} es={"Formación"} /></p>
            <h2 id="education" className="mt-2 text-lg font-semibold text-white">
              <Localized en={"Academic background"} pt={"Formação acadêmica"} es={"Formación académica"} />
            </h2>
          </div>
        </div>
        <ul className="mt-4 grid gap-2">
          {educationItems.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </ScrollReveal>
  );
}

function FastRecruiterPath() {
  return (
    <ScrollReveal>
      <section aria-labelledby="fast-recruiter-path" className="rounded-lg border border-cyan-200/22 bg-cyan-200/8 p-5 shadow-lg shadow-black/15">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300"><Localized en={"Fast recruiter path"} pt={"Atalhos para recrutadores"} es={"Accesos para reclutadores"} /></p>
        <h2 id="fast-recruiter-path" className="mt-2 text-lg font-semibold text-white">
          <Localized en={"Resume, portfolio, contact"} pt={"Currículo, portfólio, contato"} es={"Currículum, portafolio, contacto"} />
        </h2>
        <div className="mt-4 grid gap-3">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-link="recruiter-resume"
            className="tap-lift light-sweep inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan-200 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-100"
          >
            <Localized en={"View Résumés"} pt={"Ver currículos"} es={"Ver currículums"} />
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-link="recruiter-portfolio"
            className="tap-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-cyan-200/45 px-4 py-3 text-sm font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-200/10"
          >
            <Localized en={"View Portfolio"} pt={"Ver portfólio"} es={"Ver portafolio"} />
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={smsHref}
            data-link="recruiter-text"
            className="tap-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-bold text-slate-100 transition hover:border-cyan-200/70 hover:bg-slate-900"
          >
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            <Localized en={"Text Wayne"} pt={"Enviar SMS ao Wayne"} es={"Enviar SMS a Wayne"} />
          </a>
        </div>
      </section>
    </ScrollReveal>
  );
}

function RecruiterView({
  onShare,
  shareMessage,
}: {
  onShare: () => void;
  shareMessage: string;
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)]">
      <div className="grid gap-6">
        <FeaturedCore />
        <RecruiterSnapshot />
        <ScrollReveal>
          <section aria-labelledby="capability-groups">
            <SectionHeading id="capability-groups" eyebrow="Capability groups" title="Recruiter-ready summary">
              A broader technology profile across support, security operations, networking, systems, cloud, API/application security, software development, applied AI, and accessible multilingual design.
            </SectionHeading>
            <CapabilityCards items={recruiterCapabilities} />
          </section>
        </ScrollReveal>
        <ProofSection />
        <ExperienceSignal />
      </div>

      <aside className="grid content-start gap-6">
        <CurrentFocus />
        <Education />
        <WhereIFit />
        <ContactPreference compact />
        <FastRecruiterPath />
        <ShareAndSave onShare={onShare} shareMessage={shareMessage} />
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <ScrollReveal>
      <footer className="border-t border-white/10 py-6 text-sm text-slate-400">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <Image src="/assets/brand/wh-mark-dark.png" alt="" width={280} height={229} unoptimized className="connect-footer-mark connect-mark-dark shrink-0" />
            <Image src="/assets/brand/wh-mark-light.png" alt="" width={280} height={229} unoptimized className="connect-footer-mark connect-mark-light shrink-0" />
            <div className="min-w-0">
            <p className="break-words font-semibold text-slate-200">Wayne Howlett</p>
            <p className="mt-1 break-words"><Localized en={"Support & Cybersecurity Professional | Technical Support | Networking | Security Monitoring | Cloud & Systems"} pt={"Profissional de suporte e cibersegurança | Suporte técnico | Redes | Monitoramento de segurança | Nuvem e sistemas"} es={"Profesional de soporte y ciberseguridad | Soporte técnico | Redes | Monitorización de seguridad | Nube y sistemas"} /></p>
            </div>
          </div>
          <p className="text-xs text-slate-500">&copy; 2026 Wayne Howlett</p>
        </div>
      </footer>
    </ScrollReveal>
  );
}

export default function Home() {
  const { locale } = useLocale();
  const appearance = locale === "en" ? "Appearance" : locale === "es" ? "Apariencia" : "Aparência";
  const [shareMessage, setShareMessage] = useState("");
  const [recruiterMode, setRecruiterMode] = useState(false);
  // Read the URL only on the client to keep the default server render stable.
  useEffect(() => {
    const syncView = () => setRecruiterMode(new URLSearchParams(window.location.search).get("view") === "recruiter");
    const frame = window.requestAnimationFrame(syncView);
    window.addEventListener("popstate", syncView);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("popstate", syncView);
    };
  }, []);
  const changeView = (value: boolean) => {
    setRecruiterMode(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("view", "recruiter");
    else url.searchParams.delete("view");
    url.hash = "";
    window.history.replaceState(null, "", url);
  };
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => { const media = window.matchMedia("(prefers-color-scheme: dark)"); const sync = () => setSystemDark(media.matches); sync(); media.addEventListener("change", sync); return () => media.removeEventListener("change", sync); }, []);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem("connect-appearance");
        if (stored === "dark" || stored === "light" || stored === "system") setTheme(stored);
      } catch { /* Keep the default appearance when storage is unavailable. */ }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const resolvedTheme = theme === "system" ? (systemDark ? "dark" : "light") : theme;
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolvedTheme === "dark" ? "#12171c" : "#f6f8f7");
  }, [resolvedTheme]);
  const shareTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shareTimer.current) {
        window.clearTimeout(shareTimer.current);
      }
    };
  }, []);

  const announceShare = (message: string, persistent = false) => {
    if (shareTimer.current) {
      window.clearTimeout(shareTimer.current);
    }

    setShareMessage(message);

    if (!persistent) {
      shareTimer.current = window.setTimeout(() => setShareMessage(""), 3200);
    }
  };

  const copyConnectLink = async () => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(siteUrl);
        return true;
      } catch {
        // Fall back to the temporary textarea approach below.
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = siteUrl;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleShare = async () => {
    const shareData = { title: shareTitle, text: shareText, url: siteUrl };

    try {
      if (navigator.share) {
        announceShare("Opening share options...");
        await navigator.share(shareData);
        announceShare("Share sheet opened for Wayne's Connect link.");
        return;
      }

      const copied = await copyConnectLink();
      announceShare(copied ? "Connect link copied to clipboard." : `Copy unavailable. URL: ${siteUrl}`, !copied);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        announceShare("Share canceled.");
        return;
      }

      const copied = await copyConnectLink();
      announceShare(copied ? "Share was unavailable, so the link was copied." : `Share and copy were unavailable. URL: ${siteUrl}`, !copied);
    }
  };

  return (
    <div data-theme={resolvedTheme} className="site-shell connect-redesign bg-slate-950 text-white">
      <div className="connect-page-shell relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
        <SiteHeader recruiterMode={recruiterMode} setRecruiterMode={changeView}>
          <label className="connect-appearance-control" title={appearance}>
            {theme === "system" ? <Monitor size={18} aria-hidden="true" /> : resolvedTheme === "dark" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            <select aria-label={appearance} value={theme} onChange={e=>{ const next = e.target.value as typeof theme; setTheme(next); try { window.localStorage.setItem("connect-appearance", next); } catch { /* Appearance still updates for this session. */ } }}><option value="light">{locale === "en" ? "Light" : "Claro"}</option><option value="dark">{locale === "en" ? "Dark" : locale === "es" ? "Oscuro" : "Escuro"}</option><option value="system">{locale === "en" ? "System" : "Sistema"}</option></select>
          </label>
          <LanguageSelector />
          <AccessibilitySettings />
        </SiteHeader>
        <main id="content" className="grid gap-6" tabIndex={-1}>
          {!recruiterMode && <Hero><StandardView onShare={handleShare} shareMessage={shareMessage} /></Hero>}
          {recruiterMode && <><RecruiterIntro /><details className="connect-recruiter-ai"><summary className="cursor-pointer font-semibold"><span className="inline-flex items-center gap-2"><MessageSquare className="size-5 connect-accent" aria-hidden="true" /><Localized en="Ask Connect AI about a role or job description" pt="Pergunte ao Connect AI sobre uma vaga ou descrição de trabalho" es="Pregunta a Connect AI sobre un puesto o una oferta de empleo" /></span></summary><div className="mt-4"><ConnectChat /></div></details><RecruiterView onShare={handleShare} shareMessage={shareMessage}/></>}
        </main>
        <Footer />
      </div>
    </div>
  );
}
