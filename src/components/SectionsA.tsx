import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Code, Cpu, Database, Download, GraduationCap, Layout, Maximize2, Users, Server, Wrench, X, Zap, ArrowUpRight, MapPin, ArrowRight } from "lucide-react";
import { Btn, BrandIcon, ExtLink, Reveal, Section, Tilt, toast } from "./ui";
import { academicDocuments, myturn, otherProjects, profile, skillGroups, socials } from "../data";

import Scene from "./Scene";

export function resumeAction(mode: "download" | "view") {
  if (!profile.resumeUrl) return toast("Resume PDF not uploaded yet. Add it at public/resume.pdf and set resumeUrl in src/data.ts.");
  if (mode === "view") window.open(profile.resumeUrl, "_blank", "noopener");
  else {
    const a = document.createElement("a");
    a.href = profile.resumeUrl; a.download = "Divya_Patidar_Resume.pdf"; a.click();
  }
}

export function Hero() {
  return (
    <section id="home" className="intro">
      <div className="intro-grid">
        <div className="intro-copy">
          <p className="eyebrow"><MapPin size={14} /> Jaipur, India</p>
          <h1>Divya <span>Patidar</span></h1>
          <h2>Software Engineer &amp; Full-Stack Developer</h2>
          <p className="intro-story">I build real-time web apps with React, Node.js and PostgreSQL. MyTurn lets people join a queue remotely and track their place live.</p>
          <div className="hero-actions">
            <a href="#projects">Explore MyTurn <ArrowRight size={18} /></a>
            <button onClick={() => resumeAction("download")}><Download size={17} /> Download Resume</button>
          </div>
          <div className="intro-links">
            {socials.map(s => <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer"><BrandIcon id={s.id} className="size-4" />{s.name}</a>)}
          </div>
        </div>
        <div className="hero-art"><Scene /></div>
      </div>
      <div className="intro-facts">
        <a href="#education"><strong>{profile.cgpa}<small> / 10</small></strong>CGPA</a>
        <a href="#coding"><strong>250+</strong>LeetCode problems</a>
        <a href="#education"><strong>2028</strong>Expected graduation</a>
      </div>
    </section>
  );
}


export function About() {
  return (
    <Section id="about" className="!py-16 lg:!py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />About me</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 text-balance">
            I like figuring out <span className="grad-text">how things work.</span>
          </h2>
          <div className="space-y-4 mt-6 text-muted leading-[1.7]">
            <p>I’m Divya, a computer science student at JECRC University in Jaipur. I build web applications and spend a lot of time thinking about what happens behind the interface.</p>
            <p>Take MyTurn. What happens when two people join the same queue at exactly the same time? I tested concurrent requests and found that two users could receive the same token. I tested a fix that rejects duplicate numbers and retries with a new one.</p>
            <p>Outside project work, I practice algorithms in C++, from traversing trees to solving dynamic programming problems.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-sm font-medium">
            <a className="inline-flex min-h-11 items-center gap-2 hover:underline" style={{color:"var(--highlight)"}} href="#projects">See how I built MyTurn <ArrowRight size={16}/></a>
            <a className="inline-flex min-h-11 items-center gap-2 hover:underline" href="#coding">Coding profiles <Code size={16}/></a>
          </div>
        </div>
        <aside aria-label="Academic profile" className="relative isolate overflow-hidden rounded-3xl border border-fg/10 bg-bg2 p-5 sm:p-8">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,0.22),transparent_65%)]" />
          <div className="flex justify-between items-center">
            <GraduationCap size={32} style={{color:"var(--highlight)"}} />
            <span className="rounded-full border border-fg/15 px-3 py-1 text-xs">Class of 2028</span>
          </div>
          <h3 className="mt-5 text-2xl font-display font-semibold tracking-tight text-balance">B.Tech in Computer Science and Engineering</h3>
          <p className="mt-2 text-muted text-sm">JECRC University · Jaipur, India</p>
          <div className="border-t border-fg/10 mt-6 pt-5 flex items-baseline gap-2">
            <span className="font-display text-5xl font-semibold tracking-tight grad-text">{profile.cgpa}</span>
            <span className="text-muted text-sm">/ 10 CGPA</span>
          </div>
          <p className="mt-6 text-xs tracking-widest uppercase text-muted">Semester grades · SGPA</p>
          <ul className="grid grid-cols-4 gap-2 mt-3">
            {academicDocuments.map(({ semester, sgpa }) => (
              <li key={semester} className="border-t-2 border-accent2/50 pt-2">
                <span className="block text-xs text-muted">{semester.replace("Semester", "Sem")}</span>
                <span className="font-display font-semibold text-lg">{sgpa}</span>
              </li>
            ))}
          </ul>
          <a href="#education" className="mt-5 inline-flex items-center gap-2 text-sm min-h-11 hover:underline" style={{color:"var(--ice)"}}>View education timeline <ArrowRight size={16}/></a>
        </aside>
      </div>
    </Section>
  );
}


const catIcons: Record<string, typeof Code> = { code: Code, layout: Layout, server: Server, database: Database, cpu: Cpu, tool: Wrench };

const skillExamples: Record<string, string> = {
  code: "I use C++ for algorithm practice, JavaScript for web applications and SQL to work with relational data.",
  layout: "I built MyTurn’s customer dashboard in React so people can check their queue position and estimated wait on a phone or laptop.",
  server: "I built REST endpoints in Express and used Socket.IO to send queue updates without asking users to refresh the page.",
  database: "I used Prisma to save queue tickets in PostgreSQL and tested how the database handles two identical token numbers.",
  cpu: "I’ve solved more than 250 LeetCode problems in C++, including tree traversal, backtracking and dynamic programming.",
  tool: "I use Git and GitHub for version control. I deployed MyTurn on Render so visitors can try the application."
};

export function Skills() {
  const [selected, setSelected] = useState("code");
  return (
    <Section id="skills" className="!py-16 lg:!py-24">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current" />Technical skills</p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] mt-5 mb-9">
          What I <span className="grad-text">work with.</span>
        </h2>
        <div className="grid gap-2 lg:grid-cols-[2fr_3fr] lg:gap-x-10">
          {skillGroups.map((group, i) => {
            const Icon = catIcons[group.icon];
            const active = selected === group.icon;
            const coding = group.icon === "cpu" || group.icon === "code";
            return (
              <div key={group.icon} className="lg:contents">
                <button type="button" aria-expanded={active} aria-controls={"skills-" + group.icon}
                  onClick={event => {
                    const button = event.currentTarget;
                    setSelected(group.icon);
                    if (window.matchMedia("(width < 1024px)").matches) {
                      requestAnimationFrame(() => {
                        if (button.getBoundingClientRect().top < 68) {
                          button.scrollIntoView({ block: "start", behavior: "instant" });
                        }
                      });
                    }
                  }}
                  className={`group flex w-full scroll-mt-20 items-center gap-3 rounded-2xl border p-4 text-left cursor-pointer lg:col-start-1 ${active ? "bg-accent/15 border-accent2/50 text-fg" : "border-transparent text-muted hover:bg-fg/5 hover:text-fg"}`}>
                  <Icon size={20} className="shrink-0" style={{color:active ? "var(--ice)" : undefined}} />
                  <span className="font-display font-medium sm:text-lg">{group.title}</span>
                  <ChevronDown size={17} className={`ml-auto shrink-0 lg:-rotate-90 ${active ? "rotate-180" : ""}`} />
                </button>
                <div id={"skills-" + group.icon} hidden={!active} className="mt-2 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-6">
                  <div className="relative isolate overflow-hidden flex flex-col h-full rounded-3xl border border-fg/10 bg-bg2 p-5 sm:p-9">
                    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,0.26),transparent_65%)]" />
                    <svg aria-hidden className="absolute -right-10 -top-12 -z-10 opacity-25 text-accent2" width="225" height="180" fill="none">
                      {Array.from({length:20},(_,n)=><ellipse key={n} cx="136" cy="52" rx="103" ry="42" transform={`rotate(${n*5} 136 52)`} stroke="currentColor"/>)}
                    </svg>
                    <div className="flex items-center gap-3 mb-5">
                      <Icon size={28} style={{color:"var(--ice)"}}/>
                      <span className="font-mono text-xs tracking-widest text-muted">{String(i+1).padStart(2,"0")} / {String(skillGroups.length).padStart(2,"0")}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{group.title}</h3>
                    <ul className="flex flex-wrap gap-2 mt-5 mb-7">
                      {group.items.map(item => <li key={item} className="rounded-lg bg-fg/5 border border-fg/10 px-3 py-2 text-sm">{item}</li>)}
                    </ul>
                    <div className="mt-auto border-t border-fg/10 pt-5">
                      <p className="eyebrow">In practice</p>
                      <p className="mt-2 leading-relaxed text-muted">{skillExamples[group.icon]}</p>
                      <a href={coding ? "#coding" : "#projects"} className="inline-flex items-center gap-2 mt-3 min-h-11 text-sm font-medium hover:underline" style={{color:"var(--highlight)"}}>
                        {coding ? "View coding profiles" : "Explore MyTurn"} <ArrowRight size={16}/>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}


function CaseStudy({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  const Block = ({ t, children }: { t: string; children: React.ReactNode }) => (
    <div><h4 className="eyebrow mb-3">{t}</h4>{children}</div>
  );
  const List = ({ items }: { items: string[] }) => <ul className="space-y-2 text-muted">{items.map((f) => <li key={f} className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent2 shrink-0" />{f}</li>)}</ul>;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label="MyTurn case study" initial={{ y: 60, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 60 }} onClick={(e) => e.stopPropagation()}
        className="bg-bg2 border border-fg/10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="eyebrow">Case Study</p><h3 className="font-display text-4xl mt-2">{myturn.title}</h3><p className="grad-text font-display text-lg">{myturn.tagline}</p></div>
          <button onClick={onClose} aria-label="Close" className="glass w-11 h-11 rounded-full grid place-items-center shrink-0"><X className="w-5 h-5" /></button>
        </div>
        <Block t="Queue test · PostgreSQL 17">
          <div className="rounded-2xl border border-fg/10 bg-fg/5 p-4 space-y-3 text-sm leading-relaxed">
            <p><strong>20 concurrent joins</strong> produced 20 saved tickets with 20 distinct tokens.</p>
            <p><strong>Forced collision</strong> — the original code saved two tickets with the same number. With the fix, both requests succeeded with distinct numbers.</p>
            <p className="text-muted">In local tests, PostgreSQL enforced uniqueness per queue. After five collisions the API returned HTTP 503 and saved no ticket. The fix is awaiting review in MyTurn PR #1.</p>
            <a href="/projects/myturn/queue-report.md" download className="inline-flex items-center gap-2 min-h-11 hover:underline" style={{color:"var(--highlight)"}}>Download test report <Download size={16}/></a>
            <a href="/projects/myturn/queue-test.txt" download="queue-tokens.cjs" className="ml-4 inline-flex items-center gap-2 min-h-11 hover:underline">Test script <Download size={16}/></a>
          </div>
        </Block>
        <Block t="Problem Statement"><p className="text-muted leading-relaxed">{myturn.problem}</p></Block>
        <Block t="Overview"><p className="text-muted leading-relaxed">{myturn.description}</p></Block>
        <Block t="Solution"><p className="text-muted leading-relaxed">{myturn.solution}</p></Block>
        <Block t="Key Features"><List items={myturn.features} /></Block>
        <Block t="Technology Stack"><div className="flex flex-wrap gap-2">{myturn.stack.map((s) => <span key={s} className="rounded-full bg-accent/15 border border-accent/30 px-3 py-1 text-sm">{s}</span>)}</div></Block>
        <Block t="My Contribution"><List items={myturn.contribution} />{myturn.contributionNote && <p className="text-xs text-muted/70 mt-3 italic">{myturn.contributionNote}</p>}</Block>
        <Block t="Technical Challenges"><List items={myturn.challenges} /></Block>
        <Block t="Screenshots">
          <div className="grid grid-cols-2 gap-3">
            {myturn.screenshots.map((screenshot) => (
              <figure key={screenshot.title} className="overflow-hidden rounded-xl border border-fg/10 bg-bg">
                <a href={screenshot.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${screenshot.title} screenshot`}>
                  <img src={screenshot.image} alt={`MyTurn ${screenshot.title}`} loading="lazy" className="w-full aspect-video object-cover object-top transition-transform duration-500 hover:scale-105" />
                </a>
                <figcaption className="px-3 py-2 text-xs text-muted border-t border-fg/10">{screenshot.title}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
        <div className="flex flex-wrap gap-3 pt-2">
          <Btn variant="primary" href={myturn.demo} external>Live Demo</Btn>
          <Btn href={myturn.github.replace(/\.git$/, "")} external><BrandIcon id="github" className="w-4 h-4" /> GitHub Repository</Btn>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState(0);
  const shot = myturn.screenshots[screen];
  return (
    <Section id="projects" className="!py-14 lg:!py-20">
      <article className="mx-auto max-w-[1120px]">
        <p className="eyebrow flex items-center gap-3 mb-7"><span className="h-px w-8 bg-current" />Featured project</p>
        <div className="grid lg:grid-cols-[.83fr_1.3fr] items-center gap-7 lg:gap-12">
          <div>
            <h2 className="font-display font-bold text-6xl sm:text-7xl tracking-tight">{myturn.title}<span style={{color:"var(--highlight)"}}>.</span></h2>
            <p className="font-display text-2xl sm:text-3xl tracking-tight mt-4 text-balance">Join the queue from anywhere.</p>
            <p className="mt-4 text-muted leading-relaxed">I built MyTurn so people can book appointments, get a digital token and track their wait before they leave home.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["React.js", "Node.js", "PostgreSQL", "Socket.IO"].map(t => <li key={t} className="border border-fg/10 bg-fg/5 text-xs px-2.5 py-1.5 rounded-lg">{t}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2 sm:gap-3 mt-6 text-xs sm:text-sm font-semibold">
              <a href={myturn.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-12 px-2.5 sm:px-4 rounded-xl bg-[#bfb0ff] text-[#101023] hover:bg-[#d2c7ff]">Live demo <ArrowUpRight size={17}/></a>
              <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-12 px-2.5 sm:px-4 rounded-xl border border-fg/20 hover:bg-fg/5 cursor-pointer">Case study <ArrowRight size={16}/></button>
              <a href={myturn.github.replace(/\.git$/, "")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-12 text-muted hover:text-fg"><BrandIcon id="github" className="size-4"/>GitHub</a>
            </div>
          </div>
          <figure className="min-w-0 rounded-3xl border border-fg/10 p-3 sm:p-5 bg-bg2 bg-[radial-gradient(ellipse_at_top_right,rgba(130,99,255,.3),transparent_75%)]">
            <figcaption className="flex items-center justify-between gap-1 mb-3">
              <div role="group" aria-label="MyTurn screenshots" className="flex gap-1">
                {myturn.screenshots.map((item,i) => <button key={item.image} type="button" aria-pressed={screen === i} onClick={() => setScreen(i)}
                  className="rounded-xl min-h-11 px-3 text-xs sm:text-sm cursor-pointer text-muted hover:text-fg aria-pressed:bg-fg/10 aria-pressed:text-fg">{item.title}</button>)}
              </div>
              <a href={shot.image} target="_blank" rel="noopener noreferrer" aria-label={"Open full-size " + shot.title} title="Open full size" className="grid place-items-center size-11 hover:text-accent2"><Maximize2 size={17}/></a>
            </figcaption>
            <a href={shot.image} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in rounded-xl overflow-hidden border border-white/10 bg-[#0b0f1b] shadow-xl">
              <img loading="lazy" width="1485" height="768" className="w-full h-auto" src={shot.image} alt={"MyTurn " + shot.title + " — open full size"}/>
            </a>
          </figure>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-9 pt-7 border-t border-fg/10">
          {[
            {icon: Database, title:"Queue testing", detail:"A forced collision exposed a duplicate. With the fix, both users received distinct tokens."},
            {icon: Zap, title:"Live updates", detail:"Socket.IO keeps queue positions and wait estimates current without a refresh."},
            {icon: Users, title:"Role-based access", detail:"Customers, providers and administrators each have their own views and permissions."}
          ].map(({icon:Icon,title,detail}) => <div key={title} className="flex gap-3">
            <Icon size={19} className="shrink-0 mt-1" style={{color:"var(--ice)"}} />
            <div><h3 className="font-display font-semibold text-lg">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{detail}</p></div>
          </div>)}
        </div>
      </article>


      {otherProjects.length > 0 && (
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          {otherProjects.map((p) => (
            <Reveal key={p.title}>
              <Tilt className="glass rounded-3xl p-6 h-full">
                <h3 className="font-display text-2xl">{p.title}</h3><p className="text-accent2 text-sm">{p.tagline}</p>
                <p className="text-muted mt-3 text-sm">{p.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">{p.stack.map((s) => <span key={s} className="rounded-full bg-fg/5 px-3 py-1 text-xs">{s}</span>)}</div>
                <div className="flex gap-4 mt-5 text-sm">{p.demo && <ExtLink href={p.demo}>Live Demo</ExtLink>}{p.github && <ExtLink href={p.github}>GitHub</ExtLink>}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      )}
      <AnimatePresence>{open && <CaseStudy onClose={() => setOpen(false)} />}</AnimatePresence>
    </Section>
  );
}
export { ChevronDown };
