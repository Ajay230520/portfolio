import React, { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, ExternalLink, Code2, Layers3, BrainCircuit, GraduationCap, MoveUpRight, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { n:"01", name:"HydroLab", type:"Research · Machine Learning", desc:"Hydrogeologically informed spatiotemporal machine learning for seasonal groundwater-level anomaly prediction and driver analysis in Vadodara district, Gujarat.", stack:["Python","Machine Learning","QGIS","Google Earth Engine"], href:"https://github.com/Ajay230520/hydrolab", status:"Research in progress", tint:"mint" },
  { n:"02", name:"Webcraft Intelligence", type:"Engineering toolkit", desc:"A reusable framework and skill collection for building thoughtful, polished web experiences with strong design and engineering practices.", stack:["Web Engineering","AI Agents","Design Systems"], href:"https://github.com/Ajay230520/webcraft-intelligence", status:"Open source", tint:"blue" },
  { n:"03", name:"Weather App", type:"Frontend · Data visualisation", desc:"A weather experience exploring API-driven interfaces, responsive UI and immersive 3D visual presentation.", stack:["React","JavaScript","Three.js","Weather API"], href:"https://github.com/Ajay230520/Weather_App", status:"Project", tint:"violet" },
  { n:"04", name:"MERN Blog", type:"Full-stack application", desc:"A full-stack blogging application built around a React frontend, Node.js services and MongoDB data.", stack:["MongoDB","Express","React","Node.js"], href:"https://github.com/Ajay230520/mern-blog", status:"Project", tint:"orange" },
  { n:"05", name:"Computer Science Study Hub", type:"Learning platform · Documentation", desc:"An organised, evolving knowledge base for computer science concepts, practical notes and structured learning.", stack:["Markdown","Computer Science","GitHub"], href:"https://github.com/Ajay230520/computer-science-study-hub-master", status:"Maintained", tint:"blue" },
  { n:"06", name:"Image Processing Lab", type:"Academic · Computer vision", desc:"A practical collection of image-processing experiments, implementations and visual outputs for postgraduate coursework.", stack:["Python","Image Processing","OpenCV"], href:"https://github.com/Ajay230520/Image-Processing", status:"Coursework", tint:"mint" }
];

const skillGroups = [
  { title:"Frontend", items:["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS","GSAP"] },
  { title:"Backend & data", items:["Node.js","Express.js","MongoDB","PostgreSQL","SQL","Prisma","Firebase","REST APIs"] },
  { title:"AI & research", items:["Python","Machine Learning","Explainable AI","SHAP","Pandas","NumPy","QGIS","Google Earth Engine"] },
  { title:"Tools & workflow", items:["Git","GitHub","Docker","GitHub Actions","Figma","VS Code","Vercel","Google Colab"] }
];

function useGsap(ref, build) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => build(), ref);
    return () => ctx.revert();
  }, [ref, build]);
}

function SectionLabel({ children, n }) {
  return <div className="section-label"><span>{n}</span><span>{children}</span><i /></div>;
}

function ProjectCard({ project, i }) {
  return <article className={`project-card ${project.tint}`}>
    <div className="project-top"><span>{project.n} / 06</span><span>{project.status}</span></div>
    <div className="project-art" aria-hidden="true">
      <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><span>{project.n}</span></div>
      <div className="art-cross cross-one"/><div className="art-cross cross-two"/>
    </div>
    <div className="project-copy">
      <p className="eyebrow">{project.type}</p>
      <h3>{project.name}</h3>
      <p className="project-desc">{project.desc}</p>
      <div className="tag-list">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={17}/></a>
    </div>
  </article>;
}

export default function App() {
  const root = useRef(null);
  useGsap(root, () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    gsap.from(".nav", { y:-24, opacity:0, duration:.8, ease:"power3.out" });
    gsap.from(".hero-kicker, .hero-title .line, .hero-summary, .hero-actions, .hero-meta", {
      y:42, opacity:0, duration:1, stagger:.1, ease:"power3.out", delay:.12
    });
    gsap.to(".hero-glow", { y:90, x:35, duration:8, repeat:-1, yoyo:true, ease:"sine.inOut" });
    gsap.utils.toArray(".reveal").forEach((el) => gsap.from(el, {
      y:48, opacity:0, duration:.9, ease:"power3.out",
      scrollTrigger:{ trigger:el, start:"top 86%", once:true }
    }));
    gsap.utils.toArray(".project-card").forEach((el,i) => gsap.from(el, {
      y:72, opacity:0, rotateX:5, duration:.9, delay:(i%2)*.08, ease:"power3.out",
      scrollTrigger:{trigger:el,start:"top 88%",once:true}
    }));
    gsap.utils.toArray(".skill-group").forEach(el => gsap.from(el.querySelectorAll(".skill-chip"), {
      y:18, opacity:0, stagger:.035, duration:.45, ease:"power2.out",
      scrollTrigger:{trigger:el,start:"top 88%",once:true}
    }));
    gsap.from(".about-stamp", { scale:.7, rotate:-12, opacity:0, duration:1, ease:"back.out(1.7)", scrollTrigger:{trigger:".about-stamp",start:"top 85%",once:true} });
  });

  return <div className="site-shell" ref={root}>
    <div className="ambient ambient-a"/><div className="ambient ambient-b"/><div className="grain"/>
    <header className="nav">
      <a className="brand" href="#top" aria-label="Ajay Muniya home"><span className="brand-mark">a.</span><span>AJAY MUNIYA</span></a>
      <nav className="nav-links" aria-label="Main navigation">
        <a href="#work">Work</a><a href="#about">About</a><a href="#stack">Stack</a><a href="#contact">Contact</a>
      </nav>
      <a className="nav-cta" href="mailto:ajaybhaimuniya@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-glow"/>
        <div className="hero-main">
          <div className="hero-kicker"><span className="status-dot"/> SOFTWARE ENGINEER · AI ENGINEERING</div>
          <h1 className="hero-title"><span className="line">Building useful</span><span className="line"><em>things</em> with code.</span></h1>
          <p className="hero-summary">I'm Ajay — a software engineer focused on full-stack development and applied AI. I turn ideas into thoughtful digital products, and research real-world problems with data.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17}/></a>
            <a className="text-link" href="https://github.com/Ajay230520" target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="portrait-frame">
            <img src="https://avatars.githubusercontent.com/u/112386996?v=4" alt="Ajay Muniya GitHub profile avatar" />
            <span className="portrait-index">FIG. 01 — THE BUILDER</span>
          </div>
          <div className="availability"><span className="status-dot"/> Based in Ahmedabad, India <span className="availability-line"/></div>
        </div>
        <div className="hero-meta"><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span><span>26° / 23° N · GUJARAT, INDIA</span></div>
      </section>

      <section className="intro-strip">
        <div className="strip-inner"><span>CURIOUS BY DEFAULT</span><div className="strip-line"/><p>Software <em>engineering</em> meets real-world problem solving.</p><div className="strip-line"/><span>ALWAYS LEARNING</span></div>
      </section>

      <section className="section-wrap work-section" id="work">
        <SectionLabel n="01">SELECTED WORK</SectionLabel>
        <div className="section-heading reveal"><div><p className="eyebrow">A FEW THINGS I'VE BEEN BUILDING</p><h2>Work that <em>moves</em><br/>ideas forward.</h2></div><p className="heading-note">A mix of product engineering, experiments and research. Each project is a chance to learn something useful and make it real.</p></div>
        <div className="projects-grid">{projects.map((project,i)=><ProjectCard key={project.n} project={project} i={i}/>)}</div>
        <div className="all-work"><a href="https://github.com/Ajay230520?tab=repositories" target="_blank" rel="noreferrer">More on GitHub <MoveUpRight size={16}/></a></div>
      </section>

      <section className="about-section" id="about">
        <div className="section-wrap about-inner">
          <SectionLabel n="02">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <div className="about-copy reveal"><p className="eyebrow">ENGINEER · RESEARCHER · LIFELONG STUDENT</p><h2>Code is the tool.<br/><em>Curiosity is the engine.</em></h2>
              <p>I'm pursuing an M.Tech in Software Engineering at L.D. College of Engineering, Ahmedabad, after completing my B.Tech in Computer Science & Engineering at Parul University.</p>
              <p>My interests sit at the intersection of software engineering, machine learning and geospatial data. I enjoy building across the stack — from clean interfaces and APIs to data pipelines and experiments that help explain what's happening beneath the surface.</p>
              <a className="text-link" href="https://www.linkedin.com/in/ajay-muniya/" target="_blank" rel="noreferrer"><Linkedin size={17}/> Connect on LinkedIn <ArrowUpRight size={15}/></a>
            </div>
            <div className="about-side">
              <div className="about-stamp"><Sparkles size={22}/><span>BUILD<br/>WITH<br/>INTENT.</span><i>AM / 2026</i></div>
              <div className="education-card"><GraduationCap size={20}/><div><span>2026 — PRESENT</span><strong>M.Tech · Software Engineering</strong><small>L.D. College of Engineering, Ahmedabad</small></div></div>
              <div className="education-card"><GraduationCap size={20}/><div><span>COMPLETED · 2025</span><strong>B.Tech · Computer Science & Engineering</strong><small>Parul University, Vadodara</small></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap stack-section" id="stack">
        <SectionLabel n="03">TOOLS OF THE TRADE</SectionLabel>
        <div className="section-heading reveal"><div><p className="eyebrow">TECHNOLOGIES I WORK WITH</p><h2>A stack built for<br/><em>shipping & learning.</em></h2></div><p className="heading-note">The tools change. The fundamentals — clear thinking, good interfaces and reliable systems — stay.</p></div>
        <div className="skills-grid">{skillGroups.map(group=><div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-chips">{group.items.map(item=><span className="skill-chip" key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section className="research-band">
        <div className="section-wrap research-inner">
          <div className="research-copy reveal"><p className="eyebrow">CURRENT RESEARCH · M.TECH</p><h2>Looking beneath<br/>the <em>surface.</em></h2><p>Hydrogeologically informed spatiotemporal machine learning for seasonal groundwater-level anomaly prediction and driver analysis in Vadodara district, Gujarat.</p><div className="tag-list"><span>Spatiotemporal ML</span><span>Geospatial analysis</span><span>Explainable AI</span><span>Earth systems</span></div><a className="text-link" href="https://github.com/Ajay230520/groundwater-ml-research-notes" target="_blank" rel="noreferrer">Research notes <ArrowUpRight size={15}/></a></div>
          <div className="research-visual" aria-label="Abstract animated groundwater data visualisation"><div className="water-grid"/><div className="water-wave wave-a"/><div className="water-wave wave-b"/><div className="depth-label label-a">MONSOON / 01</div><div className="depth-label label-b">AQUIFER / 02</div><div className="depth-readout"><span>FIELD NOTES</span><strong>01<span>/</span>26</strong><small>VADODARA · GUJARAT</small></div></div>
        </div>
      </section>

      <section className="section-wrap approach-section">
        <SectionLabel n="04">HOW I THINK</SectionLabel>
        <div className="approach-grid">
          <div className="approach-item reveal"><span>01</span><Code2 size={22}/><h3>Build with clarity</h3><p>Start with the actual problem. Keep interfaces intuitive and code understandable.</p></div>
          <div className="approach-item reveal"><span>02</span><Layers3 size={22}/><h3>Think in systems</h3><p>Connect frontend, backend, data and deployment into one coherent experience.</p></div>
          <div className="approach-item reveal"><span>03</span><BrainCircuit size={22}/><h3>Stay curious</h3><p>Test assumptions, learn from evidence and use AI where it genuinely adds value.</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <SectionLabel n="05">HAVE A GOOD PROBLEM?</SectionLabel>
          <p className="eyebrow reveal">OPEN TO COLLABORATION & INTERESTING IDEAS</p>
          <h2 className="reveal">Let's make<br/><em>something matter.</em></h2>
          <a className="contact-button" href="mailto:ajaybhaimuniya@gmail.com">Start a conversation <ArrowUpRight size={18}/></a>
          <div className="contact-bottom"><div className="social-links"><a href="https://github.com/Ajay230520" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href="https://www.linkedin.com/in/ajay-muniya/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href="mailto:ajaybhaimuniya@gmail.com"><Mail size={16}/> Email</a></div><span>© {new Date().getFullYear()} AJAY MUNIYA · MADE WITH INTENT</span></div>
        </div>
      </section>
    </main>
  </div>;
}
