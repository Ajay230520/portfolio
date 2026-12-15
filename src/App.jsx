import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
gsap.config({ nullTargetWarn: false });

const USER = "Ajay230520";
const PROFILE = {
  name: "Ajay Muniya",
  title: "Full-Stack Software Engineer",
  tagline: "I build digital products and explore the intelligence behind them.",
  status: "M.Tech Software Engineering · Ahmedabad, India",
  email: "ajaybhaimuniya@gmail.com",
  linkedin: "https://www.linkedin.com/in/ajay-muniya/",
  github: "https://github.com/Ajay230520",
  avatar: "https://avatars.githubusercontent.com/u/112386996?v=4"
};

const PROJECTS = [
  { name:"HydroLab", repo:"hydrolab", desc:"A research workspace for hydrogeologically informed spatiotemporal machine learning and groundwater anomaly analysis.", tags:["Python","Spatiotemporal ML","Geospatial"], category:"Research · In progress", lang:"Python", featured:true },
  { name:"Webcraft Intelligence", repo:"webcraft-intelligence", desc:"A practical web engineering knowledge base for design systems, frontend architecture and AI-assisted workflows.", tags:["Web engineering","AI agents","Design"], category:"Engineering toolkit", lang:"TypeScript" },
  { name:"Weather App", repo:"Weather_App", desc:"An interactive weather application combining API-driven data with a rich, responsive interface.", tags:["React","API integration","Three.js"], category:"Frontend · Visualisation", lang:"JavaScript" },
  { name:"MERN Blog", repo:"mern-blog", desc:"A full-stack blogging application built around React, Node.js, Express and MongoDB.", tags:["MongoDB","Express","React","Node.js"], category:"Full-stack application", lang:"JavaScript" },
  { name:"Computer Science Study Hub", repo:"computer-science-study-hub-master", desc:"Structured notes and learning material for computer science topics, practicals and revision.", tags:["Documentation","Markdown","Learning"], category:"Knowledge platform", lang:"Markdown" },
  { name:"Image Processing Lab", repo:"Image-Processing", desc:"An academic collection of image-processing practicals, experiments and visual results.", tags:["Python","Image processing","OpenCV"], category:"Academic · Computer vision", lang:"Python" }
];

const LANG_COLORS = {
  JavaScript:"#f1e05a", TypeScript:"#3178c6", Python:"#4b8bbe", Java:"#b07219",
  "C++":"#f34b7d", C:"#777777", HTML:"#e34c26", CSS:"#563d7c",
  Jupyter:"#da5b0b", Shell:"#89e051", Go:"#00add8", Rust:"#dea584",
  PHP:"#4f5d95", Vue:"#41b883", Other:"#77788c"
};
const STACK = [
  ["FRONTEND", ["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS","GSAP"]],
  ["BACKEND & DATA", ["Node.js","Express.js","MongoDB","PostgreSQL","SQL","Prisma","Firebase","REST APIs"]],
  ["AI & RESEARCH", ["Python","Machine Learning","Explainable AI","SHAP","Pandas","NumPy","QGIS","Google Earth Engine"]],
  ["TOOLS & WORKFLOW", ["Git","GitHub","Docker","GitHub Actions","Figma","VS Code","Vercel","Google Colab"]]
];

function usePortfolioData() {
  const [data,setData] = useState({loading:true, profile:null, repos:[], languages:[], error:false});
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const headers = { Accept:"application/vnd.github+json" };
        const [p,r] = await Promise.all([
          fetch("https://api.github.com/users/"+USER,{headers,signal:controller.signal}),
          fetch("https://api.github.com/users/"+USER+"/repos?per_page=100&sort=updated",{headers,signal:controller.signal})
        ]);
        if(!p.ok || !r.ok) throw new Error("GitHub API request failed");
        const profile = await p.json();
        const repositories = await r.json();
        const publicRepos = repositories.filter(x=>!x.fork && !x.private);
        const languageTotals = {};
        publicRepos.forEach(repo=>{
          if(repo.language) languageTotals[repo.language]=(languageTotals[repo.language]||0)+Math.max(repo.size||1,1);
        });
        const total = Object.values(languageTotals).reduce((a,b)=>a+b,0)||1;
        const languages = Object.entries(languageTotals).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([name,n])=>({name,value:Math.round(n/total*100)}));
        setData({loading:false,profile,repos:publicRepos,languages,error:false});
      } catch(error) {
        if(error.name!=="AbortError") setData(d=>({...d,loading:false,error:true}));
      }
    }
    load();
    return ()=>controller.abort();
  },[]);
  return data;
}

function ParticleHero({name, active}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const pointer = useRef({x:-9999,y:-9999});
  const frame = useRef(0);

  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas) return;
    const ctx=canvas.getContext("2d");
    let width=0,height=0,dpr=1,raf=0;
    const build=()=>{
      const rect=canvas.getBoundingClientRect();
      width=rect.width; height=rect.height; dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.floor(width*dpr); canvas.height=Math.floor(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const off=document.createElement("canvas"); off.width=Math.floor(width*dpr); off.height=Math.floor(height*dpr);
      const o=off.getContext("2d"); o.scale(dpr,dpr); o.fillStyle="#fff"; o.textAlign="center"; o.textBaseline="middle";
      const mobile=width<760;
      const lines=mobile?["AJAY","MUNIYA"]:[name.toUpperCase()];
      let size=mobile?Math.min(width*.24, height*.22):Math.min(width*.132,height*.25);
      o.font=`700 ${size}px "Space Grotesk", sans-serif`;
      const maxWidth=Math.max(...lines.map(t=>o.measureText(t).width));
      if(maxWidth>width*.9){size*=width*.9/maxWidth;o.font=`700 ${size}px "Space Grotesk", sans-serif`;}
      lines.forEach((line,i)=>o.fillText(line,width/2,height*.41+(i-(lines.length-1)/2)*size*1.03));
      const pixels=o.getImageData(0,0,off.width,off.height).data;
      const step=Math.max(3,Math.round(size/35));
      const next=[];
      const colors=["#8b6cff","#55ddff","#c6ff3d"];
      for(let y=0;y<off.height;y+=step*dpr) for(let x=0;x<off.width;x+=step*dpr){
        if(pixels[(y*off.width+x)*4+3]<150) continue;
        const px=x/dpr,py=y/dpr,a=Math.random()*Math.PI*2,dist=Math.max(width,height)*(0.45+Math.random());
        const old=particlesRef.current[next.length];
        next.push({x:old?.x??Math.random()*width,y:old?.y??Math.random()*height,
          tx:px,ty:py,sx:width/2+Math.cos(a)*dist,sy:height/2+Math.sin(a)*dist,
          vx:0,vy:0,size:Math.max(1.5,step*.62),color:colors[Math.min(2,Math.floor(px/width*3))],phase:Math.random()*6.28});
      }
      particlesRef.current=next;
    };
    const draw=(time)=>{
      ctx.clearRect(0,0,width,height);
      const t=time*.001, mx=pointer.current.x,my=pointer.current.y;
      particlesRef.current.forEach(p=>{
        const fromX=p.sx+(p.tx-p.sx)*active,fromY=p.sy+(p.ty-p.sy)*active;
        const tx=fromX+Math.sin(t*1.1+p.phase)*.7,ty=fromY+Math.cos(t*1.3+p.phase)*.7;
        p.vx+=(tx-p.x)*.065;p.vy+=(ty-p.y)*.065;
        const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;
        if(d2<11000){const d=Math.sqrt(d2)||1,f=(1-d2/11000)*3.4;p.vx+=dx/d*f;p.vy+=dy/d*f;}
        p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy;
        ctx.fillStyle=p.color;ctx.globalAlpha=.92;ctx.fillRect(p.x,p.y,p.size,p.size);
      });
      ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
    };
    const onPointer=e=>{const r=canvas.getBoundingClientRect();pointer.current={x:e.clientX-r.left,y:e.clientY-r.top};};
    const onLeave=()=>pointer.current={x:-9999,y:-9999};
    const resize=new ResizeObserver(build);resize.observe(canvas);
    canvas.addEventListener("pointermove",onPointer);canvas.addEventListener("pointerleave",onLeave);
    build();raf=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(raf);resize.disconnect();canvas.removeEventListener("pointermove",onPointer);canvas.removeEventListener("pointerleave",onLeave);};
  },[name,active]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-label={name}/>;
}

function SectionLabel({number,children}) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i/></div>;
}

function ProjectArtwork({index}) {
  const symbols=["◌","⌘","⌁","⌗","✳","∿"];
  return <div className={"artwork artwork-"+index} aria-hidden="true">
    <div className="art-grid"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/>
    <div className="art-symbol">{symbols[index%symbols.length]}</div>
    <span className="art-orbit-dot dot-a"/><span className="art-orbit-dot dot-b"/>
  </div>;
}

function ProjectCard({project,index,repoData}) {
  const actual=repoData?.find(r=>r.name.toLowerCase()===project.repo.toLowerCase());
  const handlePointerMove = event => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", (event.clientX - rect.left) + "px");
    event.currentTarget.style.setProperty("--pointer-y", (event.clientY - rect.top) + "px");
  };
  const handlePointerLeave = event => {
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
  };
  return <article className={"project-card accent-"+index} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
    <div className="project-meta"><span>{String(index+1).padStart(2,"0")} / 06</span><span>{actual?.language||project.category}</span></div>
    <ProjectArtwork index={index}/>
    <div className="project-copy">
      <div className="project-category">{project.category}</div>
      <h3>{project.name}</h3>
      <p>{project.desc}</p>
      <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <div className="project-foot">
        <span>{actual?actual.stargazers_count+" stars":"Selected project"}</span>
        <a href={"https://github.com/"+USER+"/"+project.repo} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </article>;
}

export default function App() {
  const root=useRef(null);
  const {loading,profile,repos,languages,error}=usePortfolioData();
  const [heroActive,setHeroActive]=useState(0);
  const [mobileMenu,setMobileMenu]=useState(false);
  const sortedRepos=useMemo(()=>[...repos].sort((a,b)=>b.stargazers_count-a.stargazers_count),[repos]);
  const featured=useMemo(()=>{
    const byName=PROJECTS.map(p=>({...p,actual:repos.find(r=>r.name.toLowerCase()===p.repo.toLowerCase())})).filter(p=>p.actual);
    return byName.length?byName:PROJECTS;
  },[repos]);

  // Keep the intro independent from GitHub loading: data refreshes must never
  // revert or restart the full-screen intro timeline.
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduce ? 0.32 : 1;
    gsap.set(q(".boot-line"), { autoAlpha: 0, y: 10 });
    gsap.set(q(".boot-progress"), { scaleX: 0, transformOrigin: "left center" });
    gsap.set(q(".hero-copy > *"), { autoAlpha: 0, y: 28 });

    const intro = gsap.timeline();
    intro
      .fromTo(q(".typed-command"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 * speed })
      .to(q(".boot-line"), { autoAlpha: 1, y: 0, stagger: 0.16 * speed, duration: 0.3 * speed, ease: "power2.out" })
      .to(q(".boot-progress"), { scaleX: 1, duration: 0.55 * speed, ease: "power3.inOut" }, "<")
      .to(q(".boot-screen"), {
        autoAlpha: 0, duration: 0.55 * speed, delay: 0.25 * speed,
        onComplete: () => setHeroActive(1)
      })
      .to(q(".hero-copy > *"), {
        autoAlpha: 1, y: 0, stagger: 0.11 * speed, duration: 0.65 * speed, ease: "power3.out"
      }, "-=0.1");
    if (!reduce) gsap.to(q(".aurora-blob"), {
      x: 38, y: 28, scale: 1.12, duration: 8, repeat: -1,
      yoyo: true, ease: "sine.inOut", stagger: 1.1
    });
    return () => intro.kill();
  }, { scope: root });

  // Scroll animations are re-created when repository data changes, without
  // touching the intro overlay above.
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduce ? 0.35 : 1;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1px)", () => {
      gsap.utils.toArray(q(".split-heading")).forEach(el => {
        const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "split-word" });
        gsap.from(split.words, {
          yPercent: reduce ? 0 : 110, stagger: 0.055 * speed, duration: 0.8 * speed, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 84%", once: true }
        });
      });
      gsap.utils.toArray(q(".reveal, .project-card")).forEach((el, i) => {
        gsap.from(el, {
          y: reduce ? 10 : 55, rotateX: reduce ? 0 : (el.classList.contains("project-card") ? 5 : 0),
          duration: 0.85 * speed, delay: (i % 2) * 0.06 * speed,
          ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray(q(".stat-number")).forEach(el => {
        const end = Number(el.dataset.value) || 0;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: end, duration: 1.35 * speed, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(counter.value).toLocaleString("en-IN"); }
        });
      });
      gsap.utils.toArray(q(".language-bar-fill")).forEach(el => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1, duration: 1.05 * speed, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        });
      });
      const title = q(".contact-title");
      if (title.length) gsap.from(title, {
        y: reduce ? 8 : 70, duration: 0.9 * speed, ease: "power4.out",
        scrollTrigger: { trigger: title[0], start: "top 80%", once: true }
      });
      if (!reduce) gsap.to(q(".status-pulse"), {
        boxShadow: "0 0 0 10px #c6ff3d00", duration: 1.5,
        repeat: -1, ease: "power1.out"
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [loading], revertOnUpdate: true });

  const status=loading?"Reading public repositories":error?"GitHub API unavailable":"Public profile · Ahmedabad, India";
  const repoCount=profile?.public_repos ?? null;
  const followerCount=profile?.followers ?? null;
  const totalStars=repos.reduce((sum,r)=>sum+(r.stargazers_count||0),0);

  return <div className="portfolio-app" ref={root} id="top">
    <div className="aurora-bg"><div className="aurora-blob blob-violet"/><div className="aurora-blob blob-cyan"/><div className="aurora-blob blob-lime"/></div>
    <div className="noise-layer"/>
    <div className="boot-screen" aria-hidden={heroActive===1}>
      <div className="boot-half boot-top"/><div className="boot-half boot-bottom"/>
      <div className="boot-terminal">
        <div className="terminal-bar"><i/><i/><i/><span>ajay@portfolio ~/main</span></div>
        <div className="terminal-body">
          <div className="terminal-prompt"><b>›</b> <span className="typed-command"/> <i className="terminal-cursor"/></div>
          <div className="boot-line"><b>●</b> Connecting to public GitHub API <span>OK</span></div>
          <div className="boot-line"><b>●</b> Loading profile and repositories <span>OK</span></div>
          <div className="boot-line"><b>●</b> Preparing featured projects <span>OK</span></div>
          <div className="boot-line"><b>●</b> Initialising GSAP timelines <span>OK</span></div>
          <div className="boot-progress"><i/></div>
        </div>
      </div>
    </div>

    <header className="top-nav">
      <a className="brand-link" href="#top"><span className="brand-glyph">a.</span><span>AJAY MUNIYA</span></a>
      <nav className={mobileMenu?"nav-items open":"nav-items"} aria-label="Main navigation">
        <a onClick={()=>setMobileMenu(false)} href="#work">Work</a><a onClick={()=>setMobileMenu(false)} href="#stack">Stack</a><a onClick={()=>setMobileMenu(false)} href="#about">About</a><a onClick={()=>setMobileMenu(false)} href="#contact">Contact</a>
      </nav>
      <a className="nav-contact" href={"mailto:"+PROFILE.email}>Let's talk <ArrowUpRight size={14}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileMenu(v=>!v)} aria-label="Toggle navigation"><span/><span/></button>
    </header>

    <main>
      <section className="hero-section">
        <ParticleHero name={PROFILE.name} active={heroActive}/>
        <div className="hero-copy">
          <div className="hero-topline"><span className="status-pulse"/> SOFTWARE ENGINEER <i/> AI & APPLIED RESEARCH</div>
          <h1 className="hero-headline"><span>Building with</span><em>curiosity.</em></h1>
          <p>{PROFILE.tagline} I'm Ajay, a software engineer exploring full-stack development, AI engineering and geospatial machine learning.</p>
          <div className="hero-buttons"><a className="primary-button" href="#work">Explore work <ArrowDownRight size={17}/></a><a className="secondary-button" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a></div>
        </div>
        <div className="hero-bottomline"><span><MapPin size={13}/> {PROFILE.status}</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
      </section>

      <section className="stats-section" id="stats">
        <div className="section-shell">
          <div className="api-label"><span>GET</span> api.github.com/users/{USER} <b>{loading?"LOADING":"200 OK"}</b></div>
          <h2 className="stats-heading split-heading">Every repo, <em>part of the story.</em></h2>
          <div className="stats-grid">
            <div className="stat-block"><strong className="stat-number" data-value={repoCount??0}>{loading?"—":repoCount??"—"}</strong><span>PUBLIC REPOSITORIES</span></div>
            <div className="stat-block"><strong className="stat-number" data-value={followerCount??0}>{loading?"—":followerCount??"—"}</strong><span>GITHUB FOLLOWERS</span></div>
            <div className="stat-block"><strong className="stat-number" data-value={totalStars}>{loading?"—":totalStars}</strong><span>STARS ON PUBLIC REPOS</span></div>
            <div className="stat-block"><strong className="stat-number" data-value={featured.length}>{featured.length}</strong><span>FEATURED PROJECTS</span></div>
          </div>
          <div className="activity-panel">
            <div className="activity-top"><span>PROJECT UPDATE ACTIVITY</span><span>LAST 12 MONTHS · REPOSITORY PUSH DATES</span></div>
            <div className="activity-grid">{Array.from({length:52*7},(_,i)=>{
              const d=new Date();d.setDate(d.getDate()-(52*7-i));
              const latest=sortedRepos.find(r=>new Date(r.pushed_at).toDateString()===d.toDateString());
              const level=latest?Math.min(4,1+(latest.stargazers_count||0)>12?4:2):0;
              return <i key={i} className={"activity-cell level-"+level} title={latest?latest.name+" updated "+d.toDateString():d.toDateString()}/>;
            })}</div>
            <div className="activity-foot"><span>Public repository push dates, not GitHub contribution counts</span><span className="activity-legend">Less <i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/><i className="level-4"/> More</span></div>
          </div>
        </div>
      </section>

      <section className="marquee-section" aria-label="Technology highlights">
        <div className="marquee-row marquee-forward"><div>{["FULL-STACK","AI ENGINEERING","MACHINE LEARNING","GEOSPATIAL DATA","PRODUCT BUILDING"].map((s,i)=><span key={i}>{s} <em>✳</em></span>)}</div><div aria-hidden="true">{["FULL-STACK","AI ENGINEERING","MACHINE LEARNING","GEOSPATIAL DATA","PRODUCT BUILDING"].map((s,i)=><span key={i}>{s} <em>✳</em></span>)}</div></div>
        <div className="marquee-row marquee-reverse"><div>{["REACT","NODE.JS","PYTHON","POSTGRESQL","GSAP","TYPESCRIPT"].map((s,i)=><span key={i}>{s} <em>✳</em></span>)}</div><div aria-hidden="true">{["REACT","NODE.JS","PYTHON","POSTGRESQL","GSAP","TYPESCRIPT"].map((s,i)=><span key={i}>{s} <em>✳</em></span>)}</div></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="section-heading-row"><div><div className="eyebrow">01 / SELECTED WORK</div><h2 className="split-heading">Things I've <em>made.</em></h2></div><p>Six repositories from my experiments in product engineering, practical software and applied research.</p></div>
          <div className="project-deck">
            <div className="project-deck-head"><span>FEATURED REPOSITORIES</span><span>GITHUB.COM/{USER.toUpperCase()}</span></div>
            <div className="project-deck-grid">{featured.map((p,i)=><ProjectCard key={p.repo} project={p} index={i} repoData={repos}/>)}</div>
          </div>
          <div className="all-repos"><a href={PROFILE.github+"?tab=repositories"} target="_blank" rel="noreferrer">Explore all public repositories <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="stack-section" id="stack">
        <div className="section-shell stack-layout">
          <div className="stack-heading"><div className="eyebrow">02 / TOOLS & TECHNOLOGIES</div><h2 className="split-heading">What I <em>work with.</em></h2><p>A growing toolkit across frontend, backend, AI research and developer workflows.</p></div>
          <div className="stack-groups">{STACK.map(([title,items])=><div className="stack-group" key={title}><h3>{title}</h3><div className="stack-chips">{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
        </div>
        <div className="language-section">
          <div className="section-shell language-layout">
            <div><div className="eyebrow">LANGUAGES ACROSS PUBLIC REPOSITORIES</div><h2 className="split-heading">My code, <em>in languages.</em></h2>
              <ul className="language-legend">{(languages.length?languages:[{name:"JavaScript",value:0},{name:"Python",value:0}]).map(x=><li key={x.name}><span>{x.name}</span><div><i className="language-bar-fill" style={{"--fill":x.value+"%"}}/></div><b>{x.value}%</b></li>)}</ul>
            </div>
            <div className="donut-wrap"><svg viewBox="0 0 220 220" className="language-donut">
              <circle cx="110" cy="110" r="82" fill="none" stroke="#ffffff12" strokeWidth="18"/>
              {(()=>{let offset=0;const circ=2*Math.PI*82;return languages.map((l,i)=>{const dash=circ*l.value/100;const node=<circle key={l.name} className="donut-segment" cx="110" cy="110" r="82" fill="none" stroke={LANG_COLORS[l.name]||"#c6ff3d"} strokeWidth="18" strokeDasharray={dash+" "+(circ-dash)} strokeDashoffset={-circ*offset/100} transform="rotate(-90 110 110)"/>;offset+=l.value;return node;});})()}
            </svg><div><strong>{languages.length}</strong><span>LANGUAGES</span></div></div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-shell">
          <div className="eyebrow">03 / ABOUT THE BUILDER</div>
          <div className="about-layout">
            <div className="about-copy"><h2 className="split-heading">Software is my craft.<br/><em>Curiosity is my compass.</em></h2>
              <p>I'm Ajay Muniya, pursuing an M.Tech in Software Engineering at L.D. College of Engineering, Ahmedabad. I completed my B.Tech in Computer Science & Engineering at Parul University, Vadodara.</p>
              <p>I enjoy working across the stack: creating responsive interfaces, building APIs and data-backed products, and exploring how machine learning can help answer domain-specific questions.</p>
              <p>Outside product development, my current research explores groundwater-level anomaly prediction using hydrogeological context, spatiotemporal ML and explainable analysis.</p>
              <div className="about-socials"><a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={"mailto:"+PROFILE.email}><Mail size={16}/> Email</a></div>
            </div>
            <div className="education-stack">
              <div className="education-card"><span>2026 — PRESENT</span><strong>M.Tech · Software Engineering</strong><small>L.D. College of Engineering · Ahmedabad</small></div>
              <div className="education-card"><span>COMPLETED · 2025</span><strong>B.Tech · Computer Science & Engineering</strong><small>Parul University · Vadodara</small></div>
              <div className="research-card"><div className="research-grid"/><span>ONGOING RESEARCH</span><strong>Groundwater ML<br/> & explainable analysis</strong><small>Vadodara district · Gujarat</small><a href="https://github.com/Ajay230520/groundwater-ml-research-notes" target="_blank" rel="noreferrer">Research notes <ArrowUpRight size={14}/></a></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="section-shell">
          <div className="eyebrow">04 / WHAT'S NEXT?</div>
          <div className="contact-kicker"><Sparkles size={16}/> OPEN TO COLLABORATION & INTERESTING IDEAS</div>
          <h2 className="contact-title">Let's build<br/><em>something useful.</em></h2>
          <a className="contact-button" href={"mailto:"+PROFILE.email}>Say hello <ArrowUpRight size={18}/></a>
          <div className="footer-bottom"><div><a href={PROFILE.github}>GitHub</a><a href={PROFILE.linkedin}>LinkedIn</a><a href={"mailto:"+PROFILE.email}>Email</a></div><span>© {new Date().getFullYear()} AJAY MUNIYA · BUILT WITH REACT & GSAP</span></div>
        </div>
      </footer>
    </main>
  </div>;
}
