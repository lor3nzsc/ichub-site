/* ichub – Innovation Consulting HUB · script del sito (nessun servizio esterno) */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- testi IT/EN dell'interfaccia ---------- */
const EN = {
  nav1:"What I do",navblog:"Blog",nav4:"Contact",eye:"AI · Data · Autonomous agents",
  h1a:"Intelligence",h1b:"that works with you.",
  lead:"I design and ship AI agents, data platforms and automations that turn scattered information into fast decisions. No demos for their own sake: systems that work on Monday morning.",
  ctablog:"Read the blog",cta2:"Explore",t1:"// 01 — What I do",h2a:"From idea to agent in production.",
  s2a:"Four areas, one goal: put artificial intelligence where it creates measurable value.",
  c1h:"AI Agents",c1p:"Multi-agent systems that read, reason and act on your processes, with human checkpoints where they matter.",
  c2h:"Data & Analytics",c2p:"Cloud and on-premise data platforms, semantic models and dashboards: the solid ground AI can reason on.",
  c3h:"Automation",c3p:"Flows that plug into existing systems and take repetitive work off people's desks.",
  c4h:"AI Strategy",c4p:"Where AI pays off, where it doesn't, with which risks and rules: a concrete roadmap, not a buzzword list.",
  t2:"// 02 — Method",h2b:"Fast prototype. Serious production.",
  f1h:"Listen",f1p:"Real processes, data and constraints, before any model.",f2h:"Prototype",f2p:"A working agent on your data, ready to try.",
  f3h:"Production",f3p:"Security, governance, monitoring and costs under control.",f4h:"Evolve",f4p:"The agent learns from feedback and grows with the organisation.",
  t5:"// 03 — Blog",t5b:"// Blog",h2d:"Notes from the near future.",bh1:"Notes from the",bh2:"near future.",
  s2d:"Articles on AI, data, cloud and emerging technology: ideas, field tests and lessons learned.",
  allposts:"All articles",noposts:"The first articles are on their way.",all:"All",
  t6:"// 04 — Instagram",h2e:"Behind the scenes, in short form.",s2e:"Experiments, events and bite-sized ideas. A hand-picked selection of posts.",
  igfollow:"The first selected posts will appear here. Meanwhile, follow me on Instagram.",
  igsoon:"Instagram profile coming soon",igsoonp:"This section will show a selection of posts as soon as the profile is live.",
  t3:"// 05 — Vision",mani:"AI does not replace people. It removes the noise, so they can focus on what matters.",
  t4:"// 06 — Contact",h2c:"Got a process that deserves an agent?",s2c:"Tell me the problem: in one conversation we'll see whether AI is the right answer.",
  cta3:"Write to me",legal:"Legal notice",priv:"Privacy",nonprofit:"personal, non-commercial website",
  back:"← All articles",discuss:"Let's talk about it",prev:"Previous",next:"Next",sign:"Lorenzo · ichub",nf:"page not found"
};
const IT = {}; $$('[data-i]').forEach(e=>{ if(!(e.dataset.i in IT)) IT[e.dataset.i]=e.textContent; });
const T = {it:IT, en:EN};
const W = {it:["agenti","dati","decisioni","automazione","futuro"],en:["agents","data","decisions","automation","future"]};
const MQ = {it:["Agenti AI","Multi-agent","RAG","Data platform","Analytics","Automazione","LLM","Governance AI","Cloud","Prompt engineering"],
            en:["AI agents","Multi-agent","RAG","Data platform","Analytics","Automation","LLM","AI governance","Cloud","Prompt engineering"]};
let lang='it';
try{ const s=localStorage.getItem('ichub-lang'); if(s==='it'||s==='en') lang=s; else if(!navigator.language.startsWith('it')) lang='en'; }catch(e){}

function setLang(l){
  lang=l; document.documentElement.lang=l;
  $$('[data-i]').forEach(e=>{ const v=T[l][e.dataset.i]; if(v) e.textContent=v; });
  $$('[data-lang]').forEach(d=>d.classList.toggle('show', d.dataset.lang===l));
  $$('.lang button').forEach(b=>b.classList.toggle('on', b.dataset.l===l));
  const mq=$('#mq'); if(mq){ const it=MQ[l].concat(MQ[l]); mq.innerHTML=it.map(x=>'<span>'+x+'</span>').join(''); }
  splitMani(); wi=0; play();
  try{ localStorage.setItem('ichub-lang',l); }catch(e){}
}
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));

/* ---------- menu mobile ---------- */
const burger=$('.burger'), menu=$('#menu');
function openMenu(o){ menu.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); }
burger.onclick=()=>openMenu(!menu.classList.contains('open'));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>openMenu(false)));
addEventListener('keydown',e=>{ if(e.key==='Escape' && menu.classList.contains('open')){ openMenu(false); burger.focus(); } });

/* ---------- parola che si scrive da sola ---------- */
const rot=$('#rot'); let wi=0, ci=0, del=false;
function tick(){
  if(!rot) return;
  const w=W[lang][wi%W[lang].length];
  if(RM){ rot.textContent='// '+w; wi++; return setTimeout(tick,2200); }
  if(!del){ ci++; rot.textContent='// '+w.slice(0,ci); if(ci===w.length){ del=true; return setTimeout(tick,1600);} }
  else{ ci--; rot.textContent='// '+w.slice(0,ci); if(ci===0){ del=false; wi++; } }
  setTimeout(tick, del?45:90);
}

/* ---------- console dell'agente ---------- */
const S = {
 it:[["u","› utente: confronta le vendite del trimestre con il budget e segnala le anomalie"],
     ["a","◇ agente.planner  → scompongo la richiesta in 3 passi"],
     ["t","  ├─ data.connector   leggo vendite e budget"],["bar"],
     ["t","  ├─ analytics.model  calcolo scostamenti per area"],
     ["t","  └─ reviewer         verifico coerenza dei risultati"],
     ["a","◇ agente.insight  → 2 aree fuori soglia, 1 trend da monitorare"],
     ["ok","✔ report pronto · in attesa di approvazione umana"]],
 en:[["u","› user: compare this quarter's sales with budget and flag anomalies"],
     ["a","◇ agent.planner   → splitting the request into 3 steps"],
     ["t","  ├─ data.connector   reading sales and budget"],["bar"],
     ["t","  ├─ analytics.model  computing variances by area"],
     ["t","  └─ reviewer         checking result consistency"],
     ["a","◇ agent.insight   → 2 areas out of range, 1 trend to watch"],
     ["ok","✔ report ready · awaiting human approval"]]
};
const cb=$('#cb'); let run=0; const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function play(){
  if(!cb) return;
  const id=++run; cb.innerHTML='';
  for(const [k,txt] of S[lang]){
    if(id!==run) return;
    if(k==='bar'){ const d=document.createElement('div'); d.className='bar'; d.innerHTML='<b></b>'; cb.appendChild(d);
      await wait(60); d.firstChild.style.width='100%'; await wait(1300); continue; }
    const d=document.createElement('div'); d.className='l k-'+k; cb.appendChild(d);
    if(RM){ d.textContent=txt; continue; }
    for(let i=1;i<=txt.length;i++){ if(id!==run) return; d.textContent=txt.slice(0,i); await wait(k==='u'?22:12); }
    await wait(380);
  }
  await wait(4200); if(id===run) play();
}

/* ---------- manifesto ---------- */
const mani=$('#mani');
function splitMani(){ if(!mani) return; mani.innerHTML=T[lang].mani.split(' ').map(w=>'<span class="w">'+w+'</span>').join(' '); litMani(); }
function litMani(){
  if(!mani) return;
  const ws=mani.querySelectorAll('.w'), r=mani.getBoundingClientRect(), vh=innerHeight;
  const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(vh*.6)));
  ws.forEach((w,i)=>w.classList.toggle('lit', RM || i<p*ws.length));
}

/* ---------- filtro articoli per tema ---------- */
function filter(f){
  $$('.chip').forEach(c=>c.classList.toggle('on', c.dataset.f===f));
  $$('.posts .post').forEach(p=>{ const t=(p.dataset.tags||'').split(','); p.style.display=(!f||t.includes(f))?'':'none'; });
}
$$('.chip').forEach(c=>c.onclick=()=>{ filter(c.dataset.f); history.replaceState(null,'',c.dataset.f?'#'+c.dataset.f:location.pathname); });
if($('.filters') && location.hash) filter(decodeURIComponent(location.hash.slice(1)));

/* ---------- comparsa, header, luce del mouse ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const hd=$('#hd');
addEventListener('scroll',()=>{ hd.classList.toggle('scrolled',scrollY>20); litMani(); },{passive:true});
hd.classList.toggle('scrolled',scrollY>20);
const glow=$('#glow'); const mouse={x:-999,y:-999};
addEventListener('pointermove',e=>{ glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; mouse.x=e.clientX; mouse.y=e.clientY; },{passive:true});
$$('.card,.post').forEach(c=>c.addEventListener('pointermove',e=>{ const r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px'); }));

/* ---------- rete neurale animata ---------- */
const cv=$('#net'), cx=cv.getContext('2d'); let P=[], dpr=Math.min(devicePixelRatio||1,2), Wd, Ht; const pulses=[];
const dense = document.body.classList.contains('home') ? 14000 : 26000;
function size(){ Wd=innerWidth; Ht=innerHeight; cv.width=Wd*dpr; cv.height=Ht*dpr; cx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(Math.min(110, Wd*Ht/dense));
  P=Array.from({length:n},()=>({x:Math.random()*Wd,y:Math.random()*Ht,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6,h:Math.random()<.5?0:1})); }
function frame(){
  cx.clearRect(0,0,Wd,Ht); const L=140;
  for(let i=0;i<P.length;i++){ const a=P[i];
    if(!RM){ a.x+=a.vx; a.y+=a.vy; if(a.x<0||a.x>Wd)a.vx*=-1; if(a.y<0||a.y>Ht)a.vy*=-1;
      const dx=a.x-mouse.x, dy=a.y-mouse.y, d=Math.hypot(dx,dy); if(d<160&&d>0){ a.x+=dx/d*.8; a.y+=dy/d*.8; } }
    for(let j=i+1;j<P.length;j++){ const b=P[j], d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<L){ cx.strokeStyle='rgba(120,150,255,'+(1-d/L)*.22+')'; cx.lineWidth=.7; cx.beginPath(); cx.moveTo(a.x,a.y); cx.lineTo(b.x,b.y); cx.stroke();
        if(!RM && Math.random()<.0007) pulses.push({a,b,t:0}); } } }
  for(const a of P){ cx.fillStyle=a.h?'rgba(0,240,255,.85)':'rgba(168,85,247,.85)'; cx.beginPath(); cx.arc(a.x,a.y,a.r,0,7); cx.fill(); }
  for(let k=pulses.length-1;k>=0;k--){ const p=pulses[k]; p.t+=.025; if(p.t>=1){ pulses.splice(k,1); continue; }
    const x=p.a.x+(p.b.x-p.a.x)*p.t, y=p.a.y+(p.b.y-p.a.y)*p.t;
    cx.fillStyle='#b6ff3b'; cx.shadowColor='#b6ff3b'; cx.shadowBlur=12; cx.beginPath(); cx.arc(x,y,2,0,7); cx.fill(); cx.shadowBlur=0; }
  if(!RM) requestAnimationFrame(frame);
}
addEventListener('resize',()=>{ size(); if(RM) frame(); });

size(); frame(); setLang(lang); tick();
})();
