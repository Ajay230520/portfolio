import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

try { gsap.registerPlugin(ScrollTrigger, SplitText); } catch (error) { console.error("GSAP plugin setup failed:", error); }
gsap.config({ nullTargetWarn: false });

// Run animation setup after React has rendered, but never let an animation
// setup error prevent the portfolio itself from rendering.
function useGSAP(callback) {
  useEffect(() => {
    try {
      const cleanup = callback();
      return typeof cleanup === "function" ? cleanup : undefined;
    } catch (error) {
      console.error("Portfolio animation setup failed:", error);
      return undefined;
    }
  }, []);
}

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
  const particleCanvas=useRef(null);
  const particleMotion=useRef({assemble:0,explode:0,wave:-1,list:[],width:0,height:0});
  const {loading,profile,repos,languages,error}=usePortfolioData();
  const [mobileMenu,setMobileMenu]=useState(false);
  const sortedRepos=useMemo(()=>[...repos].sort((a,b)=>b.stargazers_count-a.stargazers_count),[repos]);
  const featured=useMemo(()=>{
    const byName=PROJECTS.map(p=>({...p,actual:repos.find(r=>r.name.toLowerCase()===p.repo.toLowerCase())})).filter(p=>p.actual);
    return byName.length?byName:PROJECTS;
  },[repos]);

  // Fail open: never leave visitors behind the intro curtain if an animation fails.
  useEffect(() => {
    const fallback = window.setTimeout(() => {
      const screen = document.querySelector(".boot-screen");
      if (screen) screen.style.display = "none";
      document.querySelectorAll(".hero-copy > *").forEach((el) => {
        el.style.opacity = "1";
        el.style.visibility = "visible";
      });
    }, 4800);
    return () => window.clearTimeout(fallback);
  }, []);

  // Reference-inspired terminal intro: the curtain opens, then the particle name assembles.
  useGSAP(() => {
    const q=gsap.utils.selector(root);
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed=reduce ? 0.45 : 1;
    gsap.set(q(".boot-line"),{autoAlpha:0,y:10});
    gsap.set(q(".boot-progress"),{scaleX:0,transformOrigin:"left center"});
    gsap.set(q(".hero-copy > *"),{autoAlpha:0,y:28});
    const intro=gsap.timeline({delay:.25});
    intro.fromTo(q(".typed-command"),{autoAlpha:0},{autoAlpha:1,duration:.3*speed})
      .to({progress:0},{progress:1,duration:1.05*speed,ease:"none",onUpdate:function(){const command="build my portfolio from github.com/"+USER;const target=q(".typed-command")[0];if(target)target.textContent=command.slice(0,Math.ceil(command.length*this.targets()[0].progress));}},"<")
      .to(q(".boot-line"),{autoAlpha:1,y:0,stagger:.13*speed,duration:.28*speed,ease:"power2.out"})
      .fromTo(q(".boot-message"),{opacity:.35},{opacity:1,duration:.42*speed,stagger:.08*speed},"<")
      .to(q(".boot-status"),{opacity:0,duration:.08*speed,stagger:.08*speed,onComplete:()=>q(".boot-status").forEach(el=>{el.textContent="done";el.style.opacity="1";})},"<+=.2")
      .to(q(".boot-progress"),{scaleX:1,duration:.5*speed,ease:"power3.inOut"},"<")
      .to(q(".boot-terminal"),{scale:.94,autoAlpha:0,duration:.35*speed,ease:"power2.in"},"+=.2")
      .to(q(".boot-top"),{yPercent:-100,duration:reduce ? 0.45 : 1,ease:"expo.inOut"},"-=.05")
      .to(q(".boot-bottom"),{yPercent:100,duration:reduce ? 0.45 : 1,ease:"expo.inOut"},"<")
      .set(q(".boot-screen"),{display:"none"})
      .to(particleMotion.current,{assemble:1,duration:reduce ? 0.6 : 2.4,ease:"expo.out"},"-=.75")
      .to(particleMotion.current,{wave:()=>Math.hypot(particleMotion.current.width,particleMotion.current.height),duration:1.5*speed,ease:"power1.in"},"-=.4")
      .set(particleMotion.current,{wave:-1})
      .to(q(".hero-copy > *"),{autoAlpha:1,y:0,stagger:.1*speed,duration:.6*speed,ease:"power3.out"},"-=.25")
      .from(q(".top-nav > *"),{autoAlpha:0,y:-14,stagger:.07,duration:.5*speed,ease:"power3.out"},"<");
    q(".aurora-blob").forEach((blob,i)=>gsap.to(blob,{
      x:()=>gsap.utils.random(-12,12)+"vw",y:()=>gsap.utils.random(-10,10)+"vh",
      scale:()=>gsap.utils.random(.85,1.2),duration:7+i*2,repeat:-1,yoyo:true,
      repeatRefresh:true,ease:"sine.inOut"
    }));
    gsap.to(q(".status-pulse"),{boxShadow:"0 0 0 10px #c6ff3d00",duration:1.4,repeat:-1,ease:"power1.out"});
    return ()=>intro.kill();
  },{scope:root});

  // Scroll choreography adapted from the reference: pinned scenes, velocity marquee,
  // stacked projects, data counters and a magnetic contact action.
  useGSAP(() => {
    const q=gsap.utils.selector(root);
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed=reduce ? 0.4 : 1;
    const mm=gsap.matchMedia();
    mm.add("(min-width: 1px)",()=>{
      // Hero: scroll scrubs the assembled particle name apart.
      gsap.timeline({scrollTrigger:{trigger:q(".hero-section")[0],start:"top top",end:reduce?"+=35%":"+=115%",scrub:1,pin:!reduce,anticipatePin:1}})
        .to(particleMotion.current,{explode:1,ease:"power2.in",duration:1},0)
        .to(q(".hero-copy"),{autoAlpha:0,y:-45,duration:.35},0);

      // Stats: pin briefly, count values and fill the activity grid in a wave.
      const statEls=gsap.utils.toArray(q(".stat-number"));
      const counters=statEls.map(el=>({el,to:Number(el.dataset.value)||0,value:0}));
      const cells=gsap.utils.toArray(q(".activity-cell"));
      const statsTl=gsap.timeline({defaults:{ease:"power3.out"},scrollTrigger:{
        trigger:q(".stats-section")[0],start:"top top+=4",end:reduce?"+=40%":"+=95%",scrub:1,pin:!reduce,anticipatePin:1
      }});
      statsTl.from(q(".api-label"),{autoAlpha:0,y:18,duration:.25},0)
        .from(q(".stats-heading"),{autoAlpha:0,y:45,duration:.35},0)
        .from(q(".stat-block"),{autoAlpha:0,y:35,stagger:.08,duration:.35},.12)
        .to(counters,{value:(i,o)=>o.to,duration:.9,stagger:.08,ease:"power2.out",
          onUpdate:()=>counters.forEach(o=>o.el.textContent=Math.round(o.value).toLocaleString("en-IN"))},.2)
        .from(q(".activity-panel"),{autoAlpha:0,y:35,duration:.35},.28)
        .fromTo(cells,{scale:0,backgroundColor:"#16161d"},{scale:1,backgroundColor:(i,el)=>el.classList.contains("level-4")?"#c6ff3d":el.classList.contains("level-3")?"#91b530":el.classList.contains("level-2")?"#647b24":el.classList.contains("level-1")?"#38451d":"#20202a",
          duration:.28,ease:"back.out(2)",stagger:{grid:"auto",from:"start",amount:.9}},.42);

      // Marquee: direction and speed react to scroll velocity.
      const row1=q(".marquee-forward > div"),row2=q(".marquee-reverse > div");
      const loops=[gsap.to(row1,{xPercent:-50,duration:24,ease:"none",repeat:-1}),gsap.fromTo(row2,{xPercent:-50},{xPercent:0,duration:28,ease:"none",repeat:-1})];
      const rows=q(".marquee-row");
      const skew=rows.map(el=>gsap.quickTo(el,"skewX",{duration:.45,ease:"power3"}));
      let settle;
      const marqueeTrigger=ScrollTrigger.create({trigger:q(".marquee-section")[0],start:"top bottom",end:"bottom top",onUpdate(self){
        const velocity=self.getVelocity(),boost=1+Math.min(Math.abs(velocity)/220,8);
        loops.forEach(loop=>gsap.to(loop,{timeScale:boost*self.direction,duration:.2,overwrite:true}));
        skew.forEach(fn=>fn(gsap.utils.clamp(-14,14,velocity/-150)));
        settle?.kill();
        settle=gsap.delayedCall(.22,()=>{skew.forEach(fn=>fn(0));loops.forEach(loop=>gsap.to(loop,{timeScale:self.direction,duration:.7,overwrite:true}));});
      }});

      // Work: the project cards become a scroll-controlled overlapping deck.
      const cards=gsap.utils.toArray(q(".project-card"));
      if(cards.length){
        gsap.set(cards.slice(1),{yPercent:115,rotationX:-16,transformOrigin:"50% 100%"});
        const work=gsap.timeline({scrollTrigger:{trigger:q(".work-section")[0],start:"top top+=8",end:reduce?"+=80%":()=>"+="+cards.length*68+"%",scrub:1,pin:!reduce,anticipatePin:1,invalidateOnRefresh:true}});
        work.from(q(".section-heading-row"),{autoAlpha:0,y:25,duration:.3},0);
        cards.forEach((card,i)=>{
          const at=i===0 ? 0.18 : i*0.92;
          if(i>0){
            work.to(card,{yPercent:0,rotationX:0,duration:.75,ease:"power2.out"},at)
              .to(cards.slice(0,i),{scale:(j)=>1-(i-j)*.045,yPercent:(j)=>-(i-j)*4,duration:.75,ease:"power2.out"},at);
          }
          const title=card.querySelector("h3");
          if(title){
            const split=SplitText.create(title,{type:"chars",mask:"chars"});
            work.from(split.chars,{yPercent:110,stagger:.018,duration:.35,ease:"power3.out"},at+.2);
          }
          work.from(card.querySelectorAll(".project-meta,.project-category,p,.project-tags span,.project-foot"),{
            autoAlpha:0,y:16,stagger:.035,duration:.3,ease:"power2.out"
          },at+.25);
          work.from(card.querySelectorAll(".art-ring,.art-symbol,.art-orbit-dot"),{
            scale:.65,rotation:-18,stagger:.035,duration:.45,ease:"back.out(1.8)"
          },at+.18);
        });
      }

      // Skills: draw the donut and fill the language bars as they enter view.
      const donut=q(".language-donut");
      const segments=donut?Array.from(donut.querySelectorAll(".donut-segment")):[];
      const circumference=2*Math.PI*82;
      segments.forEach((circle,i)=>{
        const dash=circle.getAttribute("stroke-dasharray")?.split(" ")[0]||circumference;
        gsap.fromTo(circle,{strokeDasharray:`0 ${circumference}`,strokeDashoffset:0},{
          strokeDasharray:`${dash} ${circumference}`,duration:.7,ease:"power2.out",
          scrollTrigger:{trigger:donut,start:"top 78%",once:true,delay:i*.12}
        });
      });
      gsap.from(q(".language-bar-fill"),{scaleX:0,transformOrigin:"left center",duration:.9,stagger:.12,ease:"power3.out",
        scrollTrigger:{trigger:q(".language-section")[0],start:"top 72%",once:true}});
      gsap.from(q(".language-legend li"),{autoAlpha:0,x:-28,stagger:.1,duration:.4,ease:"power2.out",
        scrollTrigger:{trigger:q(".language-section")[0],start:"top 72%",once:true}});

      // About cards reveal with a slight 3D tilt.
      gsap.utils.toArray(q(".education-card,.research-card")).forEach((el,i)=>gsap.from(el,{
        y:45,rotationY:reduce?0:(i%2?8:-8),autoAlpha:0,duration:.75,delay:i*.08,ease:"power3.out",
        scrollTrigger:{trigger:el,start:"top 88%",once:true}
      }));

      // Contact: flip each letter up; make the CTA magnetic on pointer devices.
      const contact=q(".contact-title");
      if(contact.length){
        const split=SplitText.create(contact[0],{type:"chars",mask:"chars"});
        gsap.from(split.chars,{rotationX:-100,yPercent:60,autoAlpha:0,transformOrigin:"50% 100%",stagger:.025,duration:.85,ease:"expo.out",
          scrollTrigger:{trigger:q(".contact-section")[0],start:"top 60%",once:true}});
      }
      let buttonCleanup=()=>{};
      const button=q(".contact-button")[0];
      if(button&&!reduce){
        const moveX=gsap.quickTo(button,"x",{duration:.35,ease:"power3"});
        const moveY=gsap.quickTo(button,"y",{duration:.35,ease:"power3"});
        const onMove=e=>{const r=button.getBoundingClientRect();moveX((e.clientX-r.left-r.width/2)*.28);moveY((e.clientY-r.top-r.height/2)*.28);};
        const onLeave=()=>{moveX(0);moveY(0);};
        button.addEventListener("pointermove",onMove);button.addEventListener("pointerleave",onLeave);
        buttonCleanup=()=>{button.removeEventListener("pointermove",onMove);button.removeEventListener("pointerleave",onLeave);};
      }
      ScrollTrigger.refresh();
      return ()=>{buttonCleanup();marqueeTrigger.kill();settle?.kill();loops.forEach(loop=>loop.kill());};
    });
    return ()=>mm.revert();
  },{scope:root,dependencies:[loading],revertOnUpdate:true});


  useEffect(() => {
    const canvas = particleCanvas.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const P = particleMotion.current;
    const pointer = {x:-9999,y:-9999};
    let width=0,height=0,dpr=1,raf=0,resizeObserver;
    const build = () => {
      const rect=canvas.getBoundingClientRect();
      width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);
      if(!width||!height) return;
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const off=document.createElement("canvas");off.width=Math.round(width*dpr);off.height=Math.round(height*dpr);
      const o=off.getContext("2d");o.scale(dpr,dpr);o.fillStyle="#fff";o.textAlign="center";o.textBaseline="middle";
      const portrait=width/height<0.8;
      const rows=portrait?["Ajay","Muniya"]:["Ajay Muniya"];
      let fontSize=portrait?Math.min(width*.27,height*.16):Math.min(width*.135,height*.27);
      o.font=`700 ${fontSize}px "Space Grotesk",sans-serif`;
      const widest=Math.max(...rows.map(t=>o.measureText(t).width));
      if(widest>width*.92){fontSize*=width*.92/widest;o.font=`700 ${fontSize}px "Space Grotesk",sans-serif`;}
      rows.forEach((t,i)=>o.fillText(t,width/2,height*.42+(i-(rows.length-1)/2)*fontSize*.95));
      const pixels=o.getImageData(0,0,off.width,off.height).data;
      const step=Math.max(3,Math.round(fontSize/34));
      const old=P.list;P.list=[];
      for(let y=0;y<off.height;y+=step*dpr) for(let x=0;x<off.width;x+=step*dpr){
        if(pixels[(y*off.width+x)*4+3]<128) continue;
        const angle=Math.random()*Math.PI*2,far=(.5+Math.random())*Math.max(width,height);
        const prev=old[P.list.length],px=x/dpr,py=y/dpr;
        P.list.push({hx:px,hy:py,x:prev?.x??Math.random()*width,y:prev?.y??Math.random()*height,vx:0,vy:0,
          sx:width/2+Math.cos(angle)*far*.6,sy:height/2+Math.sin(angle)*far*.6,
          ex:Math.cos(angle)*far,ey:Math.sin(angle)*far,size:step*.62,phase:Math.random()*6.28,
          color:Math.min(2,Math.floor(px/width*3))});
      }
      P.width=width;P.height=height;
    };
    const draw = time => {
      if(!P.width||!P.height){raf=requestAnimationFrame(draw);return;}
      const t=time*.001,cx=P.width/2,cy=P.height*.42;
      ctx.clearRect(0,0,P.width,P.height);
      ctx.globalAlpha=Math.max(0,1-P.explode*.85);
      for(const p of P.list){
        const tx=p.sx+(p.hx-p.sx)*P.assemble+p.ex*P.explode+Math.sin(t*1.6+p.phase)*.7;
        const ty=p.sy+(p.hy-p.sy)*P.assemble+p.ey*P.explode+Math.cos(t*1.3+p.phase)*.7;
        p.vx+=(tx-p.x)*.075;p.vy+=(ty-p.y)*.075;
        const dx=p.x-pointer.x,dy=p.y-pointer.y,d2=dx*dx+dy*dy;
        if(d2<9000){const f=(1-d2/9000)*4,d=Math.sqrt(d2)||1;p.vx+=dx/d*f;p.vy+=dy/d*f;}
        if(P.wave>0){const wx=p.x-cx,wy=p.y-cy,d=Math.hypot(wx,wy)||1,dist=Math.abs(d-P.wave);if(dist<70){const f=(1-dist/70)*3.2;p.vx+=wx/d*f;p.vy+=wy/d*f;}}
        p.vx*=.8;p.vy*=.8;p.x+=p.vx;p.y+=p.vy;
        const colors=["#8b6cff","#3de0ff","#c6ff3d"];ctx.fillStyle=colors[p.color];
        const size=p.size*(1+P.explode*3.5);ctx.fillRect(p.x-size/2,p.y-size/2,size,size);
      }
      ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
    };
    const onMove=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;};
    const onLeave=()=>{pointer.x=pointer.y=-9999;};
    resizeObserver=new ResizeObserver(build);resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove",onMove);canvas.addEventListener("pointerleave",onLeave);
    document.fonts.ready.then(build);build();raf=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(raf);resizeObserver?.disconnect();canvas.removeEventListener("pointermove",onMove);canvas.removeEventListener("pointerleave",onLeave);};
  },[]);

  const status=loading?"Reading public repositories":error?"GitHub API unavailable":"Public profile · Ahmedabad, India";
  const repoCount=profile?.public_repos ?? null;
  const followerCount=profile?.followers ?? null;
  const totalStars=repos.reduce((sum,r)=>sum+(r.stargazers_count||0),0);

  return <div className="portfolio-app" ref={root} id="top">
    <div className="aurora-bg"><div className="aurora-blob blob-violet"/><div className="aurora-blob blob-cyan"/><div className="aurora-blob blob-lime"/></div>
    <div className="noise-layer"/>
    <div className="boot-screen">
      <div className="boot-half boot-top"/><div className="boot-half boot-bottom"/>
      <div className="boot-terminal">
        <div className="terminal-bar"><i/><i/><i/><span>ajay@portfolio ~/main</span></div>
        <div className="terminal-body">
          <div className="terminal-prompt"><b>›</b> <span className="typed-command"/> <i className="terminal-cursor"/></div>
          <div className="boot-line"><b>●</b> <span className="boot-message">Connecting to public GitHub API</span> <span className="boot-status">OK</span></div>
          <div className="boot-line"><b>●</b> <span className="boot-message">Loading profile and repositories</span> <span className="boot-status">OK</span></div>
          <div className="boot-line"><b>●</b> <span className="boot-message">Preparing featured projects</span> <span className="boot-status">OK</span></div>
          <div className="boot-line"><b>●</b> <span className="boot-message">Initialising GSAP timelines</span> <span className="boot-status">OK</span></div>
          <div className="boot-progress"><i/></div>
        </div>
      </div>
    </div>

    <header className="top-nav">
      <a className="brand-link" href="#top" aria-label="Back to top"><span className="brand-glyph">a.</span></a>
      <nav className={mobileMenu?"nav-items open":"nav-items"} aria-label="Main navigation">
        <a onClick={()=>setMobileMenu(false)} href="#work">Work</a><a onClick={()=>setMobileMenu(false)} href="#stack">Stack</a><a onClick={()=>setMobileMenu(false)} href="#about">About</a><a onClick={()=>setMobileMenu(false)} href="#contact">Contact</a>
      </nav>
      <a className="nav-contact" href={"mailto:"+PROFILE.email}>Let's talk <ArrowUpRight size={14}/></a>
      <button className="mobile-toggle" onClick={()=>setMobileMenu(v=>!v)} aria-label="Toggle navigation"><span/><span/></button>
    </header>

    <main>
      <section className="hero-section">
        <canvas ref={particleCanvas} className="particle-canvas" aria-label="Ajay Muniya"/>
        <div className="hero-copy">
          <div className="hero-topline"><span className="status-pulse"/> SOFTWARE ENGINEER <i/> AI & APPLIED RESEARCH</div>
          <h1 className="hero-headline"><span>Building with</span><em>curiosity.</em></h1>
          <p>{PROFILE.tagline} I explore full-stack development, AI engineering and geospatial machine learning.</p>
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
              <p>I am pursuing an M.Tech in Software Engineering at L.D. College of Engineering, Ahmedabad. I completed my B.Tech in Computer Science & Engineering at Parul University, Vadodara.</p>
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
          <div className="footer-bottom"><div><a href={PROFILE.github}>GitHub</a><a href={PROFILE.linkedin}>LinkedIn</a><a href={"mailto:"+PROFILE.email}>Email</a></div><span>© {new Date().getFullYear()} · BUILT WITH REACT & GSAP</span></div>
        </div>
      </footer>
    </main>
  </div>;
}
