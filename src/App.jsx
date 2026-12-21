import { createSignal, createEffect, For, onCleanup } from "solid-js";
import * as THREE from "three";

const filters=[["all","ALL SYSTEMS"],["cloud","CLOUD"],["devops","DEVOPS"],["infra","INFRA"]];
const techs=[
{name:"AWS",group:"cloud",state:"LEARNING",desc:"IAM · VPC · EC2 · S3",icon:"☁",tone:"mint"},
{name:"DOCKER",group:"devops",state:"EXPLORING",desc:"Container fundamentals",icon:"◈",tone:"blue"},
{name:"TERRAFORM",group:"infra",state:"EXPLORING",desc:"Infrastructure as Code",icon:"⌘",tone:"violet"},
{name:"GITHUB ACTIONS",group:"devops",state:"HANDS-ON",desc:"Build · test · deploy",icon:"⟳",tone:"amber"},
{name:"LINUX",group:"infra",state:"FOUNDATION",desc:"Shell · process · services",icon:"⌁",tone:"mint"},
{name:"KUBERNETES",group:"devops",state:"ROADMAP",desc:"Container orchestration",icon:"⎈",tone:"blue"}];
const projects=[
{n:"01",title:"Cloud Portfolio Platform",category:"DEVOPS / DELIVERY",status:"LIVE",desc:"SolidJS와 Vite로 구성한 포트폴리오를 빌드하고 GitHub Actions로 정적 사이트를 배포하는 파이프라인.",tags:["SolidJS","Vite","GitHub Actions","Pages"],image:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1100&q=82",alt:"푸른 지구와 글로벌 네트워크",href:"https://github.com/meoemoeme/liketiger.github.io"},
{n:"02",title:"Cloud Infrastructure Lab",category:"AWS / INFRASTRUCTURE",status:"LEARNING",desc:"AWS 네트워크와 컴퓨팅 구성 요소를 실습하며 아키텍처, 보안 경계, 비용 요소를 정리하는 학습 트랙.",tags:["AWS","VPC","IAM","EC2"],image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1100&q=82",alt:"푸른 조명의 데이터센터 서버 랙",href:"https://github.com/meoemoeme"},
{n:"03",title:"Automation Playground",category:"CI/CD / AUTOMATION",status:"EXPLORING",desc:"반복 가능한 빌드와 배포를 목표로 자동화 워크플로우와 개발 생산성 도구를 실험하는 공간.",tags:["CI/CD","YAML","Git","Automation"],image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=82",alt:"전자 회로 기판의 매크로 사진",href:"https://github.com/meoemoeme"}];
const principles=[["01","Understand deeply","표면적인 사용법을 넘어 시스템이 왜 그렇게 동작하는지 이해합니다."],["02","Automate the repeatable","반복되는 과정은 코드와 자동화로 옮겨 일관성을 만듭니다."],["03","Operate with empathy","사용자와 운영자의 관점에서 안정성, 보안, 비용을 함께 고민합니다."]];
function Icon(p){const common={viewBox:"0 0 24 24",width:p.size||17,height:p.size||17,fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"};return <svg {...common}>{p.name==="arrow"?<><path d="M5 12h14M12 5l7 7-7 7"/></>:p.name==="github"?<><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/></>:p.name==="external"?<><path d="M14 4h6v6M20 4 10 14"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></>:<><path d="M4 7h16M4 12h16M4 17h16"/></>}</svg>}
function ThreeScene(){
 let host;
 createEffect(()=>{
  let renderer,raf,resizeObserver,intersection,disposed=false;
  try{
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=9;
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<650?1.2:1.6));renderer.setClearColor(0,0);host.appendChild(renderer.domElement);
   scene.add(new THREE.AmbientLight(0x9bded5,1.4));
   const light=new THREE.PointLight(0x62f0d0,30,18);light.position.set(3,3,5);scene.add(light);
   const blue=new THREE.PointLight(0x4b7dff,22,16);blue.position.set(-4,-2,2);scene.add(blue);
   const core=new THREE.Group();scene.add(core);
   const sphere=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,3),new THREE.MeshPhysicalMaterial({color:0x142b35,metalness:.8,roughness:.18,emissive:0x0a615b,emissiveIntensity:.55}));
   core.add(sphere);
   const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.34,2),new THREE.MeshBasicMaterial({color:0x8af5dc,wireframe:true,transparent:true,opacity:.22}));core.add(wire);
   const rings=[];[1.75,2.05,2.35].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.007,8,144),new THREE.MeshBasicMaterial({color:i===1?0x6a8dff:0x75ead1,transparent:true,opacity:.4}));m.rotation.set(.8+i*.3,.35+i*.5,i*.4);core.add(m);rings.push(m)});
   const pts=[];for(let i=0;i<32;i++){const t=i*2.399,r=2.05+(i%5)*.23;pts.push(new THREE.Vector3(Math.cos(t)*r,Math.sin(t*1.17)*r*.66,Math.sin(t)*1.2))}
   const ng=new THREE.SphereGeometry(.027,10,10);pts.forEach((p,i)=>{const n=new THREE.Mesh(ng,new THREE.MeshBasicMaterial({color:i%4===0?0x8b9fff:0x8af5dc}));n.position.copy(p);core.add(n)});
   const lp=[];pts.forEach((a,i)=>pts.forEach((b,j)=>{if(j>i&&a.distanceTo(b)<1.7)lp.push(a.x,a.y,a.z,b.x,b.y,b.z)}));
   const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));core.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x66cfc4,transparent:true,opacity:.16})));
   const stars=new Float32Array(450*3);for(let i=0;i<450;i++){stars[i*3]=(Math.random()-.5)*15;stars[i*3+1]=(Math.random()-.5)*10;stars[i*3+2]=(Math.random()-.5)*7-1}
   const sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.BufferAttribute(stars,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0x9bb9d8,size:.014,transparent:true,opacity:.7})));
   const pointer={x:0,y:0,tx:0,ty:0};const move=e=>{const r=host.getBoundingClientRect();pointer.tx=((e.clientX-r.left)/r.width-.5)*.7;pointer.ty=((e.clientY-r.top)/r.height-.5)*.5};host.addEventListener("pointermove",move,{passive:true});
   const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.position.z=w<600?10.5:9;camera.updateProjectionMatrix();renderer.setSize(w,h,false)};
   resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize();
   let visible=true;intersection=new IntersectionObserver(([e])=>visible=e.isIntersecting);intersection.observe(host);
   const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,clock=new THREE.Clock();
   const animate=()=>{if(disposed)return;raf=requestAnimationFrame(animate);if(!visible)return;const t=clock.getElapsedTime();pointer.x+=(pointer.tx-pointer.x)*.035;pointer.y+=(pointer.ty-pointer.y)*.035;core.rotation.y=t*(reduced?.025:.09)+pointer.x;core.rotation.x=Math.sin(t*.18)*.12+pointer.y;sphere.rotation.y=-t*.12;wire.rotation.x=t*.06;rings.forEach((r,i)=>r.rotation.z+=(i%2?-1:1)*(reduced?.0002:.001));stars.rotation.y=t*.008;renderer.render(scene,camera)};
   animate();
   onCleanup(()=>{disposed=true;cancelAnimationFrame(raf);intersection?.disconnect();resizeObserver?.disconnect();host?.removeEventListener("pointermove",move);scene.traverse(o=>{o.geometry?.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())});renderer?.dispose();renderer?.domElement.remove()});
  }catch(e){console.warn("WebGL unavailable; CSS fallback active.",e);renderer?.dispose()}
 });
 return <div class="three-host" ref={host} aria-hidden="true"><div class="scene-fallback"/></div>
}
function Reveal(p){let el;createEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window)){el?.classList.add("visible");return}const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el?.classList.add("visible");io.disconnect()}},{threshold:.12});io.observe(el);onCleanup(()=>io.disconnect())});return <div ref={el} class="reveal">{p.children}</div>}
export default function App(){
 const [menu,setMenu]=createSignal(false),[filter,setFilter]=createSignal("all"),[copied,setCopied]=createSignal(false);
 const shown=()=>filter()==="all"?techs:techs.filter(t=>t.group===filter());
 const copy=async()=>{try{await navigator.clipboard.writeText("https://github.com/meoemoeme");setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{location.href="mailto:https://github.com/meoemoeme"}};
 const close=()=>setMenu(false);
 return <>
 <a class="skip-link" href="#main">본문 바로가기</a><div class="ambient ambient-a"/><div class="ambient ambient-b"/>
 <header class="topbar"><a class="brand" href="#top"><span>◈</span> CLOUD<span class="mint">/</span>LOG</a><div class="availability"><i/> OPEN TO OPPORTUNITIES</div><button class="mobile-menu" aria-label={menu()?"메뉴 닫기":"메뉴 열기"} aria-expanded={menu()} onClick={()=>setMenu(!menu())}><Icon name="menu"/></button><nav class={{"main-nav":true,open:menu()}} aria-label="주요 메뉴"><a href="#about" onClick={close}>ABOUT</a><a href="#stack" onClick={close}>STACK</a><a href="#work" onClick={close}>LAB</a><a href="#contact" onClick={close}>CONTACT</a></nav><a class="nav-cta" href="https://github.com/meoemoeme" target="_blank" rel="noopener noreferrer">GITHUB <Icon name="external" size={13}/></a></header>
 <main id="main">
 <section class="hero" id="top"><div class="hero-grid"/><div class="hero-copy"><div class="eyebrow"><i/> CLOUD ENGINEERING / 2026</div><h1>BUILDING<br/>BEYOND<br/><span class="gradient">THE CLOUD.</span></h1><p class="hero-description">안정적인 시스템에는 좋은 설계와 끊임없는 개선이 필요합니다. 클라우드와 자동화의 원리를 탐구하며 더 나은 인프라를 만들어가는 주니어 엔지니어입니다.</p><div class="hero-actions"><a class="button primary" href="#work">EXPLORE MY LAB <Icon name="arrow"/></a><a class="button ghost" href="https://github.com/meoemoeme" target="_blank" rel="noopener noreferrer"><Icon name="github"/> GITHUB PROFILE</a></div><div class="hero-meta"><span>● LEARN / BUILD / AUTOMATE</span><span>BASED IN KOREA · UTC+9</span></div></div>
 <div class="hero-visual"><ThreeScene/><div class="orbit-label label-top">● DISTRIBUTED SYSTEMS</div><div class="orbit-label label-bottom">FIG. 001 — CLOUD ECOSYSTEM</div><div class="float-card float-top"><b>⌘</b><span>INFRASTRUCTURE<small>AS CODE</small></span><i>↗</i></div><div class="float-card float-bottom"><b class="blue">⌁</b><span>CONTINUOUS<small>DELIVERY</small></span><i>↗</i></div><div class="visual-index">01 <span>/</span> 05</div></div><div class="scroll-cue">— SCROLL TO EXPLORE</div></section>
 <div class="ticker" aria-label="Engineering topics"><div class="ticker-track"><For each={["CLOUD NATIVE","AUTOMATION FIRST","INFRASTRUCTURE AS CODE","RELIABILITY","CONTINUOUS DELIVERY","CLOUD NATIVE","AUTOMATION FIRST","INFRASTRUCTURE AS CODE","RELIABILITY","CONTINUOUS DELIVERY"]}>{x=><span>{x}<b>✳</b></span>}</For></div></div>
 <section class="section" id="about"><div class="section-topline"><span>01 / THE ENGINEER</span><span>WHO I AM</span></div><div class="about-layout"><Reveal><div><div class="micro">A LITTLE INTRODUCTION</div><h2 class="display">CURIOUS<br/>BY NATURE.<br/><em>ENGINEER</em><br/>BY CHOICE.</h2></div></Reveal><Reveal><div class="about-text"><p class="lead">안녕하세요. 클라우드 환경을 이해하고, 자동화로 반복을 줄이며, 안정적인 서비스를 만드는 엔지니어를 지향합니다.</p><p>개발 경험을 기반으로 시스템이 배포되고 운영되는 전체 흐름에 관심을 넓히고 있습니다. 아직 배울 것이 많기에 작은 실험도 기록하고, 실패의 원인을 찾아 다음 개선으로 연결합니다.</p><div class="facts"><div><b>01</b> 원리를 이해하는 학습</div><div><b>02</b> 직접 구축하는 실습</div><div><b>03</b> 기록하고 개선하는 습관</div></div></div></Reveal></div></section>
 <section class="section" id="stack"><div class="section-topline"><span>02 / TECH RADAR</span><span>LEARN · EXPLORE · BUILD</span></div><Reveal><div class="section-title"><div><div class="micro">TOOLS OF THE TRADE</div><h2 class="display">THE <span class="gradient">STACK.</span></h2></div><p>현재 학습 중인 기술과 관심 영역을 탐색해 보세요. 카테고리를 선택하면 카드가 실시간으로 필터링됩니다.</p></div></Reveal><div class="filters" role="group" aria-label="기술 분야 필터"><For each={filters}>{f=><button class={{filter:true,active:filter()===f[0]}} aria-pressed={filter()===f[0]} onClick={()=>setFilter(f[0])}>{f[1]} <span>↗</span></button>}</For></div><div class="tech-grid"><For each={shown()}>{(t,i)=><Reveal><article class="tech-card"><div class="tech-top"><b class={t.tone}>{t.icon}</b><span>{t.state}</span></div><div class="tech-main"><small>{t.group.toUpperCase()} / TOOLSET</small><h3>{t.name}</h3><p>{t.desc}</p></div><div class="tech-foot">TECHNOLOGY <span>↗</span></div></article></Reveal>}</For></div></section>
 <section class="manifesto"><div class="manifesto-inner"><div class="micro">ENGINEERING MANIFESTO / 003</div><p>DON'T JUST<br/>MAKE IT WORK.<br/><span>MAKE IT</span> <em>LAST.</em></p><small>RELIABILITY IS A FEATURE, NOT AN AFTERTHOUGHT.</small></div></section>
 <section class="section" id="work"><div class="section-topline"><span>03 / SELECTED LABS</span><span>EXPERIMENTS & BUILDS</span></div><Reveal><div class="section-title"><div><div class="micro">FROM IDEAS TO INFRASTRUCTURE</div><h2 class="display">THE <span class="gradient">LAB.</span></h2></div><p>학습과 실험을 결과물로 연결하는 공간입니다. 진행 상태를 구분해 실제 구축 경험과 학습 목표를 명확히 표시합니다.</p></div></Reveal><div class="projects"><For each={projects}>{p=><Reveal><article class="project"><div class="project-image"><img src={p.image} alt={p.alt} loading="lazy" decoding="async"/><span>LAB / {p.n}</span><b>↗</b></div><div class="project-info"><div class="project-meta">{p.category}<i>{p.status}</i></div><h3>{p.title}</h3><p>{p.desc}</p><div class="tags"><For each={p.tags}>{t=><span>{t}</span>}</For></div><a href={p.href} target="_blank" rel="noopener noreferrer">EXPLORE PROJECT <Icon name="arrow"/></a></div></article></Reveal>}</For></div></section>
 <section class="section"><div class="section-topline"><span>04 / OPERATING PRINCIPLES</span><span>HOW I THINK</span></div><Reveal><div class="section-title"><div><div class="micro">A BETTER WAY TO BUILD</div><h2 class="display">THE <span class="gradient">MINDSET.</span></h2></div></div></Reveal><div class="principles"><For each={principles}>{p=><Reveal><article><span>{p[0]}</span><h3>{p[1]}</h3><p>{p[2]}</p><i/></article></Reveal>}</For></div></section>
 <section class="contact" id="contact"><div class="contact-orb"/><div class="contact-content"><div class="micro">05 / OPEN CONNECTION</div><h2>LET'S BUILD<br/><span class="gradient">SOMETHING</span><br/>RELIABLE.</h2><p>좋은 시스템과 기술에 관한 대화를 환영합니다.<br/>함께 배우고 성장할 기회를 기다립니다.</p><div class="hero-actions"><a class="button primary" href="https://github.com/meoemoeme" target="_blank" rel="noopener noreferrer"><Icon name="github"/> CONNECT ON GITHUB <Icon name="arrow"/></a><button class="button ghost" onClick={copy}>{copied()?"COPIED ✓":"COPY GITHUB LINK"}</button></div></div></section>
 </main><footer class="footer"><a class="brand" href="#top"><span>◈</span> CLOUD<span class="mint">/</span>LOG</a><span>DESIGNED TO LEARN. BUILT TO IMPROVE.</span><span>© {new Date().getFullYear()} · ALL SYSTEMS NOMINAL</span></footer>
 </>
}
