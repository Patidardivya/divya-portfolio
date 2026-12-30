import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Copy, Network, Layers, Server, Database, Cloud, BookMarked, Code2, Maximize2, X, ArrowUp, Award, BookOpen, CheckCircle2, Download, Eye, FileText, Mail, MapPin, Plus, Send, Trophy, ArrowUpRight } from "lucide-react";
import { Btn, BrandIcon, ExtLink, Heading, Magnetic, Reveal, Section, Tilt } from "./ui";

import { academicDocuments, achievements, certCategories, certificates, education, learning, myturn, navItems, profile, socials, statusLabels } from "../data";

export function Education() {
  const credits = academicDocuments.reduce((sum, doc) => sum + doc.credits, 0);
  return (
    <Section id="education" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Education</p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 mb-10">
          Academic <span className="grad-text">timeline.</span>
        </h2>
        <div className="grid lg:grid-cols-[1fr_1.08fr] gap-10 lg:gap-16 items-center">
          <ol className="space-y-8">
            {education.map(item => (
              <li key={item.when} className="relative pl-9 sm:pl-12 group">
                <span aria-hidden className="absolute left-[9px] top-3 -bottom-11 w-px bg-gradient-to-b from-accent2 to-fg/20 group-last:hidden" />
                <span aria-hidden className={`absolute left-0 top-1 grid place-items-center rounded-full size-[19px] border bg-bg ${item.current ? "border-accent2 shadow-[0_0_18px_#9471ff80]" : "border-fg/25"}`}>
                  <span className={`rounded-full size-2 ${item.current ? "bg-accent2" : "bg-muted"}`} />
                </span>
                <div className="flex items-center gap-3 text-sm font-medium min-h-7">
                  <span style={{color:"var(--ice)"}}>{item.when}</span>
                  {item.current && <span className="text-xs bg-accent/15 border border-accent2/30 rounded-full px-3 py-1">In progress</span>}
                </div>
                <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight mt-2 leading-tight text-balance">
                  {item.title}
                  {item.score && <span className="ml-3 inline-block text-lg" style={{color:"var(--highlight)"}}>{item.score}</span>}
                </h3>
                <p className="mt-2 text-muted text-sm leading-relaxed">{item.sub}</p>
                {item.current && <p className="mt-2 text-sm">Expected graduation · 2028</p>}
              </li>
            ))}
          </ol>
          <aside aria-label="University grade cards" className="relative isolate overflow-hidden rounded-3xl border border-fg/10 bg-bg2 p-5 sm:p-8">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,.28),transparent_72%)]" />
            <div className="flex justify-between items-start">
              <div>
                <p className="eyebrow">Cumulative GPA</p>
                <p className="mt-2 font-display"><strong className="text-5xl sm:text-6xl tracking-tight grad-text">{profile.cgpa}</strong><span className="text-muted ml-2">/ 10</span></p>
              </div>
              <div className="text-right text-sm text-muted mt-1">
                <p>{academicDocuments.length} semesters</p>
                <p className="mt-1">{credits} credits</p>
              </div>
            </div>
            <h3 className="font-display text-xl font-semibold mt-7 mb-3">Semester grade cards</h3>
            <ul>
              {academicDocuments.map(doc => (
                <li key={doc.semester} className="flex items-center gap-1 sm:gap-3 border-t border-fg/10 py-2">
                  <a href={doc.image} target="_blank" rel="noopener noreferrer" aria-label={`View ${doc.title}`} className="flex flex-1 items-center min-h-12 gap-2 sm:gap-3 group">
                    <FileText size={18} className="hidden sm:block" style={{color:"var(--highlight)"}} />
                    <span className="flex-1 text-sm font-medium group-hover:underline">{doc.semester}<span className="block mt-0.5 text-xs text-muted font-normal">{doc.credits} credits</span></span>
                    <span className="text-sm tabular-nums font-medium">{doc.sgpa} <span className="text-xs text-muted">SGPA</span></span>
                    <ArrowUpRight size={16} className="text-muted group-hover:text-fg" />
                  </a>
                  <a href={doc.image} download aria-label={`Download ${doc.title}`} title="Download grade card" className="grid size-11 place-items-center rounded-xl hover:bg-fg/10"><Download size={16}/></a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </Section>
  );
}


const chip = "rounded-full border border-fg/15 px-3 py-1 text-xs text-muted";

export function Certifications() {
  const [topic, setTopic] = useState("All");
  const [selected, setSelected] = useState(certificates[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const topics = ["All", ...certCategories.filter(t => certificates.some(c => c.category === t))];
  const list = topic === "All" ? certificates : certificates.filter(c => c.category === topic);
  const labels: Record<string, string> = { "Data Structures and Algorithms": "DSA" };
  return (
    <Section id="certifications" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Certifications &amp; courses</p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 mb-7">Credential <span className="grad-text">gallery.</span></h2>
        <div role="group" aria-label="Filter credentials by topic" className="flex flex-wrap gap-2 mb-7">
          {topics.map(t => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}
              className="min-h-11 rounded-full border border-fg/15 px-3 sm:px-4 text-xs sm:text-sm cursor-pointer text-muted hover:text-fg hover:border-accent2/60 aria-pressed:bg-[#bfb0ff] aria-pressed:text-[#101023] transition-colors">
              {labels[t] ?? t} <span className="ml-1 opacity-80">{t === "All" ? certificates.length : certificates.filter(c => c.category === t).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{list.length} results</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map(c => (
            <article key={c.fileUrl} className="group flex flex-col min-w-0 rounded-3xl bg-bg2 overflow-hidden border border-fg/10 hover:border-accent2/60 transition-colors">
              <button type="button" onClick={() => {setSelected(c); dialog.current?.showModal();}}
                className="text-left flex flex-col flex-1 w-full cursor-pointer focus-visible:outline-offset-[-4px]" aria-haspopup="dialog" aria-label={"Preview " + c.name}>
                <span className="relative grid place-items-center w-full h-48 p-5 bg-[radial-gradient(ellipse_at_top_left,rgba(135,103,255,.30),transparent_85%),linear-gradient(130deg,transparent,rgba(100,210,238,.08))]">
                  <img src={c.image} alt="" loading="lazy" className="max-w-full h-[152px] object-contain drop-shadow-xl transition-transform motion-safe:group-hover:scale-[1.03]" />
                  <span className="absolute right-3 top-3 grid place-items-center rounded-full bg-bg/95 border border-fg/15 size-8"><Maximize2 size={14}/></span>
                </span>
                <span className="block p-5 w-full">
                  <span className="flex items-center gap-2 text-xs font-medium" style={{color:"var(--ice)"}}><Award size={16}/>{c.type}</span>
                  <span className="block font-display text-xl font-semibold leading-tight tracking-tight mt-3 text-balance">{c.name}</span>
                  <span className="block text-sm text-muted mt-2">{c.org}</span>
                </span>
              </button>
              <div className="flex justify-between items-center gap-2 border-t border-fg/10 mx-5 py-1 text-xs text-muted">
                <span>{c.date}</span>
                <a href={c.fileUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open certificate for " + c.name} className="min-h-11 inline-flex items-center gap-1 font-medium hover:underline" style={{color:"var(--highlight)"}}>Certificate <ArrowUpRight size={15}/></a>
              </div>
            </article>
          ))}
        </div>
        <dialog ref={dialog} aria-labelledby="credential-title" className="m-auto w-[92vw] max-w-2xl max-h-[90dvh] rounded-3xl bg-bg2 text-fg border border-fg/15 backdrop:bg-black/75 backdrop:backdrop-blur-sm overscroll-contain">
          <div className="sticky top-0 bg-bg2 flex justify-between items-center px-5 py-2 z-10">
            <span className="eyebrow">{selected.type}</span>
            <button type="button" aria-label="Close preview" className="cursor-pointer grid place-items-center size-11 hover:bg-fg/10 rounded-full" onClick={() => dialog.current?.close()}><X size={19}/></button>
          </div>
          <div className="px-5 pb-6">
            <a href={selected.fileUrl} target="_blank" rel="noopener noreferrer"><img className="mx-auto max-h-[38dvh] object-contain" src={selected.image} alt={"Open " + selected.name}/></a>
            <h3 id="credential-title" className="font-display text-2xl font-semibold mt-5">{selected.name}</h3>
            <p className="mt-2 text-muted text-sm">{selected.org} · {selected.date}</p>
            <div className="flex flex-wrap gap-2 mt-4">{selected.skills.map(s => <span className={chip} key={s}>{s}</span>)}</div>
            {selected.note && <p className="text-sm mt-4">{selected.note}</p>}
            {selected.credentialId && <p className="text-xs mt-3 break-words text-muted">Credential ID <span className="font-mono text-fg">{selected.credentialId}</span></p>}
            <div className="flex flex-wrap gap-5 text-sm mt-5">
              <ExtLink href={selected.fileUrl}>Open certificate</ExtLink>
              {selected.verifyUrl && <ExtLink href={selected.verifyUrl}>{selected.verifyUrl.includes("onwingspan") ? "Verification portal" : "Issuer website"}</ExtLink>}
            </div>
          </div>
        </dialog>
      </div>
    </Section>
  );
}


export function Achievements() {
  return (
    <Section id="achievements" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Achievements &amp; recognition</p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 mb-8">Selected <span className="grad-text">milestones.</span></h2>
        <div className="grid md:grid-cols-2 gap-5">
          {achievements.highlights.map(item => {
            const code = item.kind === "coding";
            const Icon = code ? Code2 : Award;
            const accent = code ? "var(--highlight)" : "var(--ice)";
            return (
              <article key={item.title} className="relative isolate overflow-hidden flex flex-col bg-bg2 rounded-3xl border border-fg/10 p-5 sm:p-7"
                style={{backgroundImage: code ? "radial-gradient(ellipse at top right,#8155ff45,transparent 77%)" : "radial-gradient(ellipse at top right,#22b9cc30,transparent 77%)"}}>
                <svg aria-hidden="true" viewBox="0 0 160 160" className="absolute right-2 top-3 sm:right-5 w-[32%] max-w-40 -z-10" fill="none" stroke="currentColor" style={{color:accent}}>
                  {Array.from({length:24},(_,i) => <rect key={i} x="27" y="27" width="106" height="106" rx={code ? 16 : 43} opacity=".31" strokeWidth=".85" transform={`rotate(${i * (code ? 2 : 3.75)} 80 80) scale(${1-i*.009}) translate(${i*.8} ${i*.8})`} />)}
                  <Icon x={58} y={58} width={44} height={44} strokeWidth={1.4} />
                </svg>
                <p className="font-medium text-sm" style={{color:accent}}>{item.issuer}</p>
                <p className="font-display font-bold text-6xl sm:text-7xl tracking-tight mt-5">{item.stat}</p>
                <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight mt-3">{item.title}</h3>
                <p className="mt-2 text-muted text-sm leading-relaxed mb-4">{item.detail}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 self-start min-h-11 hover:underline text-sm font-medium" style={{color:accent}}>{item.link}<ArrowUpRight size={16}/></a>
              </article>
            );
          })}
        </div>
        <ul className="mt-6 divide-y divide-fg/10">
          {achievements.records.map(item => {
            const Icon = item.href.startsWith("#") ? BookOpen : item.href.endsWith("ju-rhythm.jpg") ? Award : Trophy;
            return <li key={item.title}>
              <a className="group flex items-center gap-3 sm:gap-5 py-4" href={item.href} target={item.href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
                <span className="shrink-0 grid place-items-center size-10 rounded-xl bg-accent/10" style={{color:"var(--highlight)"}}><Icon size={19}/></span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-semibold leading-tight">{item.title}</span>
                  <span className="block text-sm text-muted mt-1">{item.detail}</span>
                </span>
                <span className="hidden sm:block text-sm text-muted group-hover:text-fg">{item.link}</span>
                <ArrowUpRight aria-label={item.link} size={17} className="shrink-0 group-hover:text-accent2" />
              </a>
            </li>;
          })}
        </ul>
      </div>
    </Section>
  );
}


const layers = [
  { label: "Frontend", tools: ["React.js", "Tailwind CSS", "Vite"], detail: "Customers can join a queue and track their estimated wait from the dashboard." },
  { label: "Backend", tools: ["Node.js", "Express.js", "Socket.IO"], detail: "The server sends live queue updates to customers and service providers." },
  { label: "Database", tools: ["PostgreSQL", "Prisma ORM"], detail: "Prisma saves tickets in PostgreSQL and retrieves the records used to calculate queue position." },
];

export function Coding() {
  const [layer, setLayer] = useState(0);
  const solved = achievements.highlights.find(h => h.kind === "coding");
  const linkedin = socials.find(s => s.id === "linkedin")!;
  return (
    <Section id="coding" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Coding profiles</p>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08]">Developer <span className="grad-text">dashboard.</span></h2>
          <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg min-h-11"><BrandIcon id="linkedin" className="size-4"/>Connect on LinkedIn <ArrowUpRight size={15}/></a>
        </div>
        <div className="grid lg:grid-cols-2 gap-5">
          {socials.filter(s => s.id !== "linkedin").map(s => {
            const git = s.id === "github";
            const tint = git ? "var(--highlight)" : "var(--ice)";
            return (
              <article key={s.id} className="min-w-0 flex flex-col rounded-3xl border border-fg/10 bg-bg2 px-4 sm:px-7"
                style={{backgroundImage: git ? "radial-gradient(ellipse at 100% 0%,#8257ff29,transparent 70%)" : "radial-gradient(ellipse at 100% 0%,#2dd4bf1c,transparent 70%)"}}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex gap-3 items-center py-5 border-b border-fg/10">
                  <span className="grid place-items-center size-12 rounded-2xl bg-fg/5 border border-fg/10" style={{color:tint}}><BrandIcon id={s.id} className="size-7"/></span>
                  <div><h3 className="text-xl font-semibold font-display">{s.name}</h3><p className="text-sm text-muted">@{s.url.split("/").filter(Boolean).pop()}</p></div>
                  <ArrowUpRight className="ml-auto text-muted group-hover:text-fg" size={20}/>
                </a>
                {git ? (
                  <div className="py-6 flex-1">
                    <p className="text-xs uppercase tracking-widest" style={{color:tint}}>Featured repository</p>
                    <a href={myturn.github.replace(/\.git$/, "")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 my-3 w-fit hover:underline">
                      <BookMarked size={23} style={{color:tint}}/><h4 className="font-display text-3xl font-semibold tracking-tight">{myturn.title}</h4><ArrowUpRight size={17}/>
                    </a>
                    <p className="text-sm text-muted">Real-time queue management and appointment booking</p>
                    <div className="flex rounded-xl p-1 mt-6 bg-bg/60 border border-fg/10" role="group" aria-label="Explore the MyTurn stack">
                      {layers.map((l,i) => <button key={l.label} type="button" aria-pressed={layer===i} onClick={() => setLayer(i)} className="flex-1 cursor-pointer min-h-10 text-xs sm:text-sm font-medium rounded-lg text-muted hover:text-fg aria-pressed:bg-accent/25 aria-pressed:text-fg">{l.label}</button>)}
                    </div>
                    <div aria-live="polite" className="mt-4">
                      <ul className="flex flex-wrap gap-2">{layers[layer].tools.map(tool => <li key={tool} className="rounded-lg px-2.5 py-1.5 text-xs bg-accent/10 border border-accent2/20">{tool}</li>)}</ul>
                      <p className="mt-3 text-muted text-sm leading-relaxed">{layers[layer].detail}</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 flex-1">
                    <div className="flex flex-wrap gap-4 items-center justify-between">
                      <div><p className="font-display text-5xl font-bold tracking-tight" style={{color:tint}}>{solved?.stat}</p>
                      <p className="mt-2 text-sm">Problems solved in C++</p></div>
                      <div className="flex gap-3" aria-label="2026 LeetCode coding badges">
                        {[50,100].map(n => <div key={n} className="text-center rounded-2xl px-4 py-3 bg-fg/5 border border-fg/10">
                          <Award className="mx-auto mb-1" style={{color:tint}} size={22}/><p className="text-sm font-semibold">{n} days</p>
                        </div>)}
                      </div>
                    </div>
                    <p className="mt-5 text-sm text-muted">Earned the 50 Days and 100 Days coding badges in 2026.</p>
                    <h4 className="mt-6 mb-3 text-xs uppercase tracking-widest" style={{color:tint}}>Practice topics</h4>
                    <ul className="flex flex-wrap gap-2">
                      {["Dynamic programming", "Backtracking", "Trees", "Arrays", "Hash tables", "Two pointers"].map(topic => <li key={topic} className="rounded-lg px-2.5 py-1.5 text-xs bg-fg/5 border border-fg/10">{topic}</li>)}
                    </ul>
                  </div>
                )}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-5 text-sm font-medium border-t border-fg/10 hover:underline" style={{color:tint}}>View {s.name} profile <ArrowUpRight size={17}/></a>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}


const learningIcons: Record<string, typeof Code2> = {
  "Advanced Data Structures and Algorithms": Network,
  "Full-Stack Development": Layers,
  "Backend Engineering": Server,
  "Database Management": Database,
  "Cloud Fundamentals": Cloud,
  "Software Engineering Best Practices": Code2,
};

export function Learning() {
  const [stage, setStage] = useState(-1);
  const topics = learning.filter(t => stage === -1 || t.status === stage)
    .sort((a,b) => b.status - a.status);
  return (
    <Section id="learning" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Currently learning</p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 mb-7">My learning <span className="grad-text">goals.</span></h2>
        <div className="flex flex-wrap gap-2 mb-7" role="group" aria-label="Filter by learning stage">
          {[-1, 2, 1, 0].map(id => (
            <button type="button" key={id} aria-pressed={stage === id} onClick={() => setStage(id)}
              className="min-h-11 rounded-full border border-fg/15 px-4 text-sm cursor-pointer text-muted hover:text-fg hover:border-accent2/60 aria-pressed:bg-[#bfb0ff] aria-pressed:text-[#101023]">
              {id === -1 ? "All topics" : statusLabels[id]}
              <span className="ml-2 opacity-80">{id === -1 ? learning.length : learning.filter(t => t.status === id).length}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">{topics.length} topics shown</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({topic, status, goal}) => {
            const Icon = learningIcons[topic] ?? BookOpen;
            const color = ["var(--fg)", "var(--highlight)", "var(--ice)"][status];
            return (
              <li key={topic} className="rounded-3xl bg-bg2 border border-fg/10 p-5 sm:p-6"
                style={{backgroundImage: `radial-gradient(ellipse at top left, color-mix(in srgb, ${color} 10%, transparent), transparent 75%)`}}>
                <div className="flex items-center justify-between mb-4" style={{color}}>
                  <span className="size-11 rounded-xl grid place-items-center border border-fg/10 bg-fg/5"><Icon size={22}/></span>
                  <span className="flex items-center gap-2 font-medium text-xs"><span className="size-1.5 rounded-full bg-current"/>{statusLabels[status]}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight leading-tight text-balance">{topic}</h3>
                <p className="text-sm leading-relaxed text-muted mt-3">{goal}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}


export function Resume() {
  const solved = achievements.highlights.find(h => h.kind === "coding");
  return (
    <Section id="resume" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px] grid items-center lg:grid-cols-[1.2fr_1fr] gap-9 lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Resume</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5">Divya <span className="grad-text">Patidar</span></h2>
          <p className="mt-4 text-lg text-balance">Seeking software development internships and software engineering roles.</p>
          <p className="flex items-center gap-2 mt-3 text-muted text-sm"><MapPin size={16}/>{profile.location}</p>
          <ul className="my-6 divide-y divide-fg/10 border-y border-fg/10">
            {[
              { Icon: BookOpen, title: "B.Tech in Computer Science and Engineering", detail: `JECRC University · ${profile.cgpa}/10 CGPA · Expected 2028`, link: "#education" },
              { Icon: Code2, title: `${solved?.stat} LeetCode problems solved in C++`, detail: "Data structures, algorithms and dynamic programming", link: "#coding" },
              { Icon: Layers, title: "MyTurn · Real-time queue management", detail: "Built with React, Node.js, PostgreSQL and Socket.IO", link: "#projects" }
            ].map(({Icon,title,detail,link}) => (
              <li key={link}>
                <a href={link} className="flex gap-3 items-center py-4 group">
                  <span className="grid place-items-center shrink-0 size-10 rounded-xl bg-accent/10" style={{color:"var(--highlight)"}}><Icon size={19}/></span>
                  <span className="flex-1"><span className="block font-display font-semibold">{title}</span><span className="block mt-1 text-sm text-muted">{detail}</span></span>
                  <ArrowUpRight size={16} className="text-muted group-hover:text-fg shrink-0"/>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 font-semibold text-sm">
            <a href={profile.resumeUrl} download="Divya_Patidar_Resume.pdf" className="flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#bfb0ff] text-[#101023] hover:bg-[#d2c7ff]"><Download size={17}/>Download resume</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 min-h-12 px-5 border border-fg/20 rounded-xl hover:bg-fg/5"><Eye size={17}/>View PDF</a>
          </div>
          <div className="flex flex-wrap gap-x-5 text-sm mt-4 text-muted">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 min-h-10 hover:text-fg"><Mail size={16}/>Email me</a>
            {socials.slice(0,2).map(s => <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-10 hover:text-fg"><BrandIcon id={s.id} className="size-4"/>{s.name}</a>)}
          </div>
        </div>
        <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Divya Patidar’s full resume in a new tab"
          className="block group w-full max-w-md mx-auto rounded-3xl border border-fg/10 bg-bg2 p-4 sm:p-6 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,.3),transparent_70%)] hover:border-accent2/60 transition-colors">
          <span className="flex items-center gap-2 text-sm mb-5"><FileText size={18} style={{color:"var(--ice)"}}/>Resume preview<Maximize2 size={16} className="ml-auto"/></span>
          <img src={profile.resumePreview} alt="Divya Patidar’s resume" loading="lazy" className="w-full max-h-[490px] object-contain drop-shadow-xl"/>
          <span className="mt-5 flex items-center justify-between text-xs text-muted">PDF · 1 page<span className="flex items-center gap-1 text-sm group-hover:underline" style={{color:"var(--highlight)"}}>Open full size <ArrowUpRight size={15}/></span></span>
        </a>
      </div>
    </Section>
  );
}


export function Contact() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [failMsg, setFailMsg] = useState("");
  const validate = () => {
    const e: Record<string, string> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
    if (v.subject.trim().length < 3) e.subject = "Please add a subject.";
    if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  };
  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (state === "sending") return;
    const e = validate(); setErr(e);
    if (Object.keys(e).length) return;
    if (!profile.formEndpoint) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`)}`;
      return;
    }
    setState("sending");
    try {
      const r = await fetch(profile.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error();
      setState("done"); setV({ name: "", email: "", subject: "", message: "" });
    } catch { setFailMsg("Something went wrong sending your message. Please try again or use LinkedIn."); setState("fail"); }
  };
  const field = "w-full rounded-xl bg-fg/5 border border-fg/15 px-4 py-3 text-fg placeholder:text-muted/60 focus:border-accent transition-colors";
  const F = (k: keyof typeof v, label: string, area = false) => (
    <label className="block">
      <span className="text-sm text-muted">{label}</span>
      {area ? <textarea rows={4} className={`${field} mt-1.5`} value={v[k]} onChange={e => { setV({ ...v, [k]: e.target.value }); setErr({...err, [k]: ""}); setState("idle"); }} readOnly={state === "sending"} required aria-invalid={!!err[k]} />
        : <input autoComplete={k === "subject" ? "off" : k} type={k === "email" ? "email" : "text"} className={`${field} mt-1.5`} value={v[k]} onChange={e => { setV({ ...v, [k]: e.target.value }); setErr({...err, [k]: ""}); setState("idle"); }} readOnly={state === "sending"} required aria-invalid={!!err[k]} />}
      {err[k] && <span className="text-sm text-red-400">{err[k]}</span>}
    </label>
  );
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Select the address to copy it manually.");
    }
  }
  return (
    <Section id="contact" className="!py-14 lg:!py-20">
      <div className="mx-auto max-w-[1120px] grid lg:grid-cols-[1fr_1.12fr] gap-9 lg:gap-16 items-center">
        <div>
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current"/>Contact</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5">Let’s <span className="grad-text">talk.</span></h2>
          <p className="text-muted leading-relaxed mt-5 max-w-md">I’m looking for software development internships and software engineering roles. If you’re hiring, I’d love to hear about your team and the role.</p>
          <div className="mt-7 border-y border-fg/10 py-4">
            <div className="flex items-center gap-2">
              <a href={`mailto:${profile.email}`} className="flex-1 min-w-0 break-all font-medium hover:underline sm:text-lg">{profile.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address" className="grid place-items-center size-11 rounded-xl bg-fg/5 hover:bg-fg/10 cursor-pointer"><Copy size={18}/></button>
            </div>
            <p role="status" className="text-sm text-muted">{copyStatus}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 mt-4 text-sm font-medium">
            <a href={socials.find(s => s.id === "linkedin")?.url} target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center min-h-11 hover:underline"><BrandIcon id="linkedin" className="size-4"/>LinkedIn <ArrowUpRight size={15}/></a>
            <a href={profile.resumeUrl} download="Divya_Patidar_Resume.pdf" className="flex gap-2 items-center min-h-11 hover:underline"><Download size={16}/>Download resume</a>
          </div>
          <p className="mt-3 text-muted flex items-center gap-2 text-sm"><MapPin size={16}/>{profile.location}</p>
        </div>
        <form onSubmit={submit} noValidate className="rounded-3xl border border-fg/10 p-5 sm:p-8 bg-bg2 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,.2),transparent_70%)] space-y-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight">Write a message</h3>
          <div className="grid sm:grid-cols-2 gap-4">{F("name", "Your name")}{F("email", "Reply email")}</div>
          {F("subject", "Subject")}
          {F("message", "Message", true)}
          <button disabled={state === "sending"} className="flex w-full justify-center items-center gap-2 rounded-xl min-h-12 bg-[#bfb0ff] hover:bg-[#d2c7ff] text-[#101023] font-semibold text-sm cursor-pointer disabled:opacity-60">
            <Mail size={17}/>{state === "sending" ? "Sending…" : profile.formEndpoint ? "Send message" : "Open email app"}
          </button>
          <p role="status" className="text-sm text-muted">
            {state === "fail" ? failMsg : profile.formEndpoint ? (state === "done" ? "Message sent." : "") : "Review and send the draft in your email app."}
          </p>
        </form>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="px-5 sm:px-8 py-9 bg-bg2">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <a href="#home" className="font-display font-bold text-xl tracking-tight">Divya Patidar<span className="text-accent2">.</span></a>
          <a href="#home" className="flex items-center gap-2 text-sm min-h-11 hover:underline">Back to top <ArrowUp size={16}/></a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm text-muted mt-3">
          {[...navItems, {id:"resume",label:"Resume"}].map(n => <a key={n.id} href={"#" + n.id} className="inline-flex items-center min-h-11 hover:text-fg">{n.label}</a>)}
        </nav>
        <div className="mt-5 pt-5 border-t border-fg/10 flex flex-wrap items-center justify-between gap-3 text-muted">
          <p className="text-xs">© {new Date().getFullYear()} Divya Patidar</p>
          <div className="flex gap-2">
            {socials.map(s => <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid place-items-center size-11 hover:text-fg"><BrandIcon id={s.id} className="size-5"/></a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
export { FileText, Plus };
