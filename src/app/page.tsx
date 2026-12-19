"use client";

import Image from "next/image";
import ConnectChat from "./connect-chat";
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
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Link2,
  Mail,
  MessageSquare,
  MonitorCheck,
  Network,
  Search,
  Server,
  Share2,
  ShieldCheck,
  Smartphone,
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

type LinkItem = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  tracking: string;
  primary?: boolean;
};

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

const identityAreas = [
  "Technical Support",
  "Networking",
  "Security Monitoring",
  "Cloud & Systems",
];

const primaryLinks: LinkItem[] = [
  {
    title: "Main Portfolio",
    description:
      "Technical projects, cybersecurity, networking, development, cloud, and architecture work.",
    href: portfolioUrl,
    icon: Globe,
    primary: true,
    tracking: "portfolio",
  },
  {
    title: "View Résumés",
    description: "Choose the current Cybersecurity & SOC or IT Support & Systems résumé.",
    href: resumeUrl,
    icon: FileText,
    tracking: "resume",
  },
  {
    title: "Projects",
    description: "Hands-on security, networking, cloud, and development work.",
    href: projectsUrl,
    icon: BriefcaseBusiness,
    tracking: "projects",
  },
  {
    title: "Contact",
    description: "Email, text, or chat preferred for professional contact.",
    href: contactUrl,
    icon: Mail,
    tracking: "contact",
  },
];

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

const capabilitySummary: Capability[] = [
  {
    title: "IT Support",
    description:
      "Technical support, end-user support, hardware/software troubleshooting, remote troubleshooting, and Microsoft 365.",
    icon: Wrench,
    tags: ["Troubleshooting", "End-user support", "Microsoft 365"],
  },
  {
    title: "Networking & Systems",
    description:
      "Windows, Linux, TCP/IP, DNS, DHCP, subnetting, routing, VLANs, firewalls, ACLs, and virtualized environments.",
    icon: Network,
    tags: ["Windows/Linux", "TCP/IP", "Firewalls"],
  },
  {
    title: "Security Operations",
    description:
      "Wazuh, Splunk, SIEM monitoring, incident response, log analysis, endpoint monitoring, and vulnerability assessment.",
    icon: ShieldCheck,
    tags: ["SIEM", "Incident response", "Log analysis"],
  },
  {
    title: "Cloud & Development",
    description:
      "Cloud security, API/application security, Next.js, React, TypeScript, Python, Docker, and Git/GitHub.",
    icon: Cloud,
    tags: ["Cloud security", "APIs", "Next.js"],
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
    role: "IT & Full Stack Development",
    organization: "Battl Victory Records",
    dates: "May 2022 to November 2022",
    technology: true,
  },
  {
    role: "Full Stack Developer / Scrum Master",
    organization: "Play It Forward Music Foundation",
    dates: "January 2023 to June 2023",
    technology: true,
  },
  {
    role: "Junior Software Developer / Scrum Master",
    organization: "SRJC Multicultural Museum",
    dates: "January 2022 to May 2022",
    technology: true,
  },
  {
    role: "Peer Assisted Learning Specialist",
    organization: "Santa Rosa Junior College",
    dates: "January 2023 to June 2023",
    technology: true,
  },
  {
    role: "Professional Driver",
    organization: "Fresh Freight",
    dates: "August 2023 to Present",
  },
];

const educationItems = [
  "Flatiron School Cybersecurity Engineering - completed 2026",
  "Associate Degree, Full Stack - Santa Rosa Junior College, 2023",
  "Associate Degree, Web & Multimedia - Santa Rosa Junior College, 2023",
  "Arizona State University - Data Science coursework, 2022-2024",
];

const currentFocusItems = [
  "CompTIA CySA+ — in progress, not earned",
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
  eyebrow: string;
  title: string;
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

function PrimaryActions() {
  return (
    <ScrollReveal>
      <section aria-labelledby="primary-actions">
        <SectionHeading id="primary-actions" eyebrow="Fast path" title="Choose the next step">
          Resume, portfolio, projects, and written contact are kept one tap away for QR sharing and recruiter review.
        </SectionHeading>
        <div className="grid gap-3 sm:grid-cols-2">
          {primaryLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-link={link.tracking}
                className={`group light-sweep tap-lift flex min-h-0 min-w-0 items-start justify-between gap-3 rounded-lg border p-3 text-left shadow-lg shadow-black/15 transition min-[390px]:gap-4 min-[390px]:p-4 sm:min-h-32 ${
                  link.primary
                    ? "border-cyan-200/80 bg-cyan-200 text-slate-950 hover:bg-cyan-100"
                    : "border-white/10 bg-slate-900/76 text-white hover:border-cyan-300/70 hover:bg-slate-900"
                }`}
              >
                <span className="flex min-w-0 gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      link.primary ? "bg-slate-950/10" : "bg-cyan-300/10"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${link.primary ? "text-slate-950" : "text-cyan-200"}`} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block break-words font-semibold">{link.title}</span>
                    <span className={`mt-1 block text-sm leading-5 ${link.primary ? "text-slate-800" : "text-slate-300"}`}>
                      {link.description}
                    </span>
                  </span>
                </span>
                <ExternalLinkIcon />
              </a>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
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

function SocialLinks() {
  return (
    <ScrollReveal>
      <section aria-labelledby="social-links">
        <SectionHeading id="social-links" eyebrow="Profiles" title="LinkedIn and GitHub" />
        <div className="profile-link-grid grid gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.title}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-link={social.tracking}
                className="group tap-lift light-sweep flex min-h-20 min-w-0 items-center justify-between gap-3 rounded-lg border border-cyan-200/35 bg-slate-900/82 p-3 text-white shadow-lg shadow-black/15 transition hover:border-cyan-200 min-[390px]:min-h-24 min-[390px]:p-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300/12 text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap font-semibold">{social.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">{social.description}</span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            );
          })}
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
    <a href={icoreUrl} data-link="icore" className="surface-card group block min-w-0 rounded-xl border border-teal-300/35 bg-slate-900/70 p-3.5 transition hover:border-teal-300 sm:p-4">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-300/15 text-teal-300"><ShieldCheck className="size-5" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-teal-300"><Localized en="Featured project" pt="Projeto em destaque" es="Proyecto destacado" /></p>
          <h2 className="mt-1 text-lg font-semibold text-white">iHowlett Core (iCore)</h2>
          <p className="mt-1 text-sm leading-5 text-slate-300"><Localized en="Operational security-first infrastructure, private access, API, database and dashboard." pt="Infraestrutura operacional com segurança desde a concepção, acesso privado, API, banco de dados e painel." es="Infraestructura operativa con seguridad desde el diseño, acceso privado, API, base de datos y panel." /></p>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <Localized en="19/27 phases complete · Expansion in progress" pt="19/27 fases concluídas · Expansão em andamento" es="19/27 fases completadas · Expansión en curso" />
          </div>
        </div>
        <ExternalLinkIcon />
      </div>
    </a>
  );
}

function ResumeChoices() {
  return (
    <section aria-label="Professional résumés" className="min-w-0">
      <h2 className="mb-2 text-sm font-semibold text-white"><Localized en="Choose a résumé" pt="Escolha um currículo" es="Elige un currículum" /></h2>
      <div className="grid gap-2 min-[390px]:grid-cols-2">
        <a href={cybersecurityResumeUrl} target="_blank" rel="noopener noreferrer" data-link="resume-cybersecurity" className="flex min-h-12 min-w-0 items-center gap-2 rounded-xl bg-teal-300 px-3 py-3 text-sm font-bold text-slate-950 hover:bg-teal-200">
          <FileText className="size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 flex-1"><Localized en="Cybersecurity & SOC" pt="Cibersegurança e SOC" es="Ciberseguridad y SOC" /><span className="block text-xs font-medium">PDF</span></span><ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
        <a href={itResumeUrl} target="_blank" rel="noopener noreferrer" data-link="resume-it" className="flex min-h-12 min-w-0 items-center gap-2 rounded-xl border border-teal-300/55 bg-teal-300/8 px-3 py-3 text-sm font-semibold text-teal-100 hover:border-teal-300">
          <FileText className="size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 flex-1"><Localized en="IT Support & Systems" pt="Suporte de TI e sistemas" es="Soporte de TI y sistemas" /><span className="block text-xs font-medium">PDF</span></span><ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
      <div className="surface-hero min-w-0 rounded-2xl border border-white/10 bg-[#0d1524]/95 p-5 shadow-2xl sm:p-7">
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-teal-300/30">
            <Image src="/profiletemp.jpeg" alt="Portrait of Wayne Howlett" fill priority sizes="96px" className="object-cover"/>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">iHowlett / Connect</p>
            <h1 id="hero-title" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Wayne Howlett</h1>
            <p className="mt-2 text-xs font-medium text-emerald-300"><Localized en={"● Open to technical opportunities"} pt={"● Aberto a oportunidades na área de tecnologia"} es={"● Abierto a oportunidades tecnológicas"} /></p>
          </div>
        </div>
        <p className="mt-6 text-2xl font-semibold tracking-tight text-white"><Localized en={"Beyond the résumé."} pt={"Além do currículo."} es={"Más allá del currículum."} /></p>
        <p className="mt-3 text-sm leading-6 text-slate-300"><Localized en={"IT support, cybersecurity, software development, applied AI integration, networking and cloud infrastructure."} pt={"Suporte de TI, cibersegurança, desenvolvimento de software, integração de IA aplicada, redes e infraestrutura em nuvem."} es={"Soporte de TI, ciberseguridad, desarrollo de software, integración de IA aplicada, redes e infraestructura en la nube."} /></p>

        <p className="mt-3 text-sm leading-6 text-slate-300"><Localized en="This site demonstrates applied AI, multilingual experiences, and accessibility-first interface design." pt="Este site demonstra IA aplicada, experiências multilíngues e design de interfaces com foco em acessibilidade." es="Este sitio demuestra IA aplicada, experiencias multilingües y diseño de interfaces centrado en la accesibilidad." /></p>
        <div className="mt-5"><FeaturedCore /></div>
        <div id="communication-accessibility" className="mt-6 rounded-xl border border-sky-300/25 bg-sky-400/8 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-sky-200"><MessageSquare className="h-5 w-5" aria-hidden="true"/> <Localized en={"Communication accessibility"} pt={"Acessibilidade na comunicação"} es={"Accesibilidad en la comunicación"} /></h2>
          <p className="mt-2 text-sm leading-6 text-slate-200"><Localized en={"English-speaking · Hard of hearing. Written communication strongly preferred; calls are possible but not recommended. Please arrange interview accommodations in advance."} pt={"Falo inglês e tenho deficiência auditiva. Prefiro comunicação por escrito; chamadas são possíveis, mas não recomendadas. Combine adaptações para entrevistas com antecedência."} es={"Hablo inglés y tengo discapacidad auditiva. Prefiero la comunicación escrita; las llamadas son posibles, pero no recomendadas. Acuerda las adaptaciones para entrevistas con antelación."} /></p>
          <div className="mt-4 grid gap-2">
            <a href={`mailto:${emailAddress}`} className="flex min-h-12 items-center gap-3 rounded-lg border border-white/15 bg-slate-950/50 p-3 text-sm hover:border-teal-300"><Mail className="h-5 w-5 shrink-0 text-teal-300" aria-hidden="true"/><span className="min-w-0"><span className="block font-semibold"><Localized en={"Email Wayne"} pt={"Enviar e-mail ao Wayne"} es={"Enviar correo a Wayne"} /></span><span className="block break-all text-xs text-slate-300">{emailAddress}</span></span></a>
            <a href={smsHref} className="flex min-h-12 items-center gap-3 rounded-lg border border-white/15 bg-slate-950/50 p-3 text-sm hover:border-teal-300"><Smartphone className="h-5 w-5 shrink-0 text-teal-300" aria-hidden="true"/><span><span className="block font-semibold"><Localized en={"Text Wayne"} pt={"Enviar SMS ao Wayne"} es={"Enviar SMS a Wayne"} /></span><span className="block text-xs text-slate-300">{textDisplay}</span></span></a>
          </div>
        </div>
        <div className="mt-4"><ResumeChoices /></div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a href={portfolioUrl} className="connect-link justify-center"><Localized en="Portfolio" pt="Portfólio" es="Portafolio" /><ArrowUpRight className="size-4" aria-hidden="true" /></a>
          <a href={architectureUrl} className="connect-link justify-center"><Localized en="How I think" pt="Como eu penso" es="Cómo pienso" /><ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </div>
      </div>
      <ConnectChat />
    </section>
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
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-10 w-16 shrink-0">
          <Image src="/wh-logo.png" alt="" fill sizes="64px" className="object-contain" />
        </div>
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-white">Wayne Howlett</p>
          <p className="break-words text-xs text-slate-400"><Localized en={"Support & Cybersecurity Professional"} pt={"Profissional de suporte e cibersegurança"} es={"Profesional de soporte y ciberseguridad"} /></p>
        </div>
      </div>
      <div className="connect-nav"><ViewSwitcher recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode} /></div>
      <div className="connect-settings">{children}</div>
    </header>
  );
}

function StandardView({onShare,shareMessage}:{onShare:()=>void;shareMessage:string}) {
 return <section className="connect-links" aria-label="Explore professional links">
   <div><h2 className="text-lg font-semibold"><Localized en={"More ways to connect"} pt={"Mais formas de entrar em contato"} es={"Más formas de conectar"} /></h2><p className="text-sm text-slate-400"><Localized en={"Explore my work or save this page for later."} pt={"Explore meu trabalho ou salve esta página para depois."} es={"Explora mi trabajo o guarda esta página para más tarde."} /></p></div>
   <div className="flex flex-wrap gap-2">
    {[{title:"Portfolio",href:portfolioUrl},{title:"Projects",href:projectsUrl},...socialLinks].map(link=><a key={link.title} href={link.href} className="connect-link">{link.title === "Portfolio" ? <Localized en={"Portfolio"} pt={"Portfólio"} es={"Portafolio"} /> : link.title === "Projects" ? <Localized en={"Projects"} pt={"Projetos"} es={"Proyectos"} /> : link.title}<span aria-hidden="true">↗</span></a>)}
    <a className="connect-link" href={icoreUrl}>iCore <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
    <a className="connect-link" href={architectureUrl}><Localized en="Architecture" pt="Arquitetura" es="Arquitectura" /><ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
    <button type="button" className="connect-link" onClick={onShare}><Localized en={"Share link"} pt={"Compartilhar link"} es={"Compartir enlace"} /> <Share2 className="h-4 w-4" aria-hidden="true"/></button>
    <a className="connect-link" href={resumeUrl}><Localized en={"Résumés"} pt={"Currículos"} es={"Currículums"} /> <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
   </div>
   <p role="status" className="text-sm text-slate-400">{shareMessage}</p>
 </section>;
}

function RecruiterIntro() {
 return <section className="surface-card rounded-2xl border border-white/10 bg-slate-900/80 p-6 sm:p-9">
 <p className="text-sm font-semibold text-teal-300"><Localized en={"Hiring & professional opportunities"} pt={"Recrutamento e oportunidades profissionais"} es={"Contratación y oportunidades profesionales"} /></p>
 <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Wayne Howlett</h1>
 <p className="mt-3 max-w-2xl text-slate-300"><Localized en={"Explore technical capabilities, professional experience, education and hands-on project evidence."} pt={"Explore competências técnicas, experiência profissional, formação e evidências de projetos práticos."} es={"Explora capacidades técnicas, experiencia profesional, formación y evidencias de proyectos prácticos."} /></p>
 <div className="mt-5 max-w-xl"><ResumeChoices /></div>
 <div className="mt-4 flex flex-wrap gap-3"><a className="connect-link" href={architectureUrl}><Localized en="How I think" pt="Como eu penso" es="Cómo pienso" /><ArrowUpRight className="size-4" aria-hidden="true" /></a><a className="connect-link" href={`mailto:${emailAddress}`}><Localized en={"Email for hiring inquiries"} pt={"E-mail para recrutamento"} es={"Correo para consultas de contratación"} /></a><a className="connect-link" href={smsHref}><Localized en={"Text Wayne"} pt={"Enviar SMS ao Wayne"} es={"Enviar SMS a Wayne"} /></a></div>
 <p id="communication-accessibility" className="mt-4 max-w-2xl text-sm text-slate-300"><Localized en={"English-speaking · Hard of hearing. Written communication preferred; phone calls are possible but not recommended. Please arrange interview accommodations in advance."} pt={"Falo inglês e tenho deficiência auditiva. Prefiro comunicação por escrito; chamadas são possíveis, mas não recomendadas. Combine adaptações para entrevistas com antecedência."} es={"Hablo inglés y tengo discapacidad auditiva. Prefiero la comunicación escrita; las llamadas son posibles, pero no recomendadas. Acuerda las adaptaciones para entrevistas con antelación."} /></p>
 </section>;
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
        <SectionHeading id="experience-signal" eyebrow="Experience signal" title="Professional technology work is part of the story">
          These entries keep prior professional technical experience visible without turning the Connect page into a full resume.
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
              <Localized en={"Current verified education"} pt={"Formação verificada atual"} es={"Formación verificada actual"} />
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
          <div className="min-w-0">
            <p className="break-words font-semibold text-slate-200">Wayne Howlett</p>
            <p className="mt-1 break-words"><Localized en={"Support & Cybersecurity Professional | Technical Support | Networking | Security Monitoring | Cloud & Systems"} pt={"Profissional de suporte e cibersegurança | Suporte técnico | Redes | Monitoramento de segurança | Nuvem e sistemas"} es={"Profesional de soporte y ciberseguridad | Soporte técnico | Redes | Monitorización de seguridad | Nube y sistemas"} /></p>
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
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => { const media = window.matchMedia("(prefers-color-scheme: dark)"); const sync = () => setSystemDark(media.matches); sync(); media.addEventListener("change", sync); return () => media.removeEventListener("change", sync); }, []);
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
    <main data-theme={theme === "system" ? (systemDark ? "dark" : "light") : theme} className="site-shell bg-slate-950 text-white">
      <div className="site-backdrop" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] min-[390px]:px-4 sm:px-6 lg:px-8">
        <SiteHeader recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode}>
          <label className="connect-icon-control" title={appearance}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
            <select aria-label={appearance} value={theme} onChange={e=>setTheme(e.target.value as typeof theme)}><option value="light">{locale === "en" ? "Light" : "Claro"}</option><option value="dark">{locale === "en" ? "Dark" : locale === "es" ? "Oscuro" : "Escuro"}</option><option value="system">{locale === "en" ? "System" : "Sistema"}</option></select>
          </label>
          <LanguageSelector />
          <AccessibilitySettings />
        </SiteHeader>
        <div id="content" className="grid gap-6" tabIndex={-1}>
          {!recruiterMode && <div className="grid gap-6"><Hero /><StandardView onShare={handleShare} shareMessage={shareMessage} /></div>}
          {recruiterMode && <><RecruiterIntro /><RecruiterView onShare={handleShare} shareMessage={shareMessage}/><details className="connect-links"><summary className="cursor-pointer font-semibold"><Localized en={"Ask Connect AI about Wayne"} pt={"Pergunte ao Connect AI sobre Wayne"} es={"Pregunta a Connect AI sobre Wayne"} /></summary><div className="mt-4"><ConnectChat /></div></details></>}
          <Footer />
        </div>
      </div>
    </main>
  );
}
