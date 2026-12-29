/* ichub – Innovation Consulting HUB · script del sito (nessun servizio esterno) */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- testi IT/EN dell'interfaccia ---------- */
const EN = {
  pnl:"From data to decision",p1h:"Data",p1p:"Cloud and on-premise systems",p2h:"Platform",p2p:"Semantic models and dashboards",
  p3h:"AI agents",p3p:"Read, reason and act on processes",p4h:"Human control",p4p:"Approval at the steps that matter",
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
  back:"← All articles",discuss:"Let's talk about it",prev:"Previous",next:"Next",sign:"Lorenzo · ichub",nf:"page not found",serie:"Series",soon:"Coming soon",part:"Part"
};
const IT = {}; $$('[data-i]').forEach(e=>{ if(!(e.dataset.i in IT)) IT[e.dataset.i]=e.textContent; });
const T = {it:IT, en:EN};
let lang='it';
try{ const s=localStorage.getItem('ichub-lang'); if(s==='it'||s==='en') lang=s; else if(!navigator.language.startsWith('it')) lang='en'; }catch(e){}

function setLang(l){
  lang=l; document.documentElement.lang=l;
  $$('[data-i]').forEach(e=>{ const v=T[l][e.dataset.i]; if(v) e.textContent=v; });
  $$('[data-lang]').forEach(d=>d.classList.toggle('show', d.dataset.lang===l));
  $$('.lang button').forEach(b=>b.classList.toggle('on', b.dataset.l===l));
  
  try{ localStorage.setItem('ichub-lang',l); }catch(e){}
}
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));

/* ---------- menu mobile ---------- */
const burger=$('.burger'), menu=$('#menu');
function openMenu(o){ menu.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); }
burger.onclick=()=>openMenu(!menu.classList.contains('open'));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>openMenu(false)));
addEventListener('keydown',e=>{ if(e.key==='Escape' && menu.classList.contains('open')){ openMenu(false); burger.focus(); } });

/* ---------- filtro articoli per tema ---------- */
function filter(f){
  $$('.chip').forEach(c=>{ const on=c.dataset.f===f; c.classList.toggle('on',on); c.setAttribute('aria-pressed',on); });
  $$('.posts .post').forEach(p=>{ const t=(p.dataset.tags||'').split(','); p.style.display=(!f||t.includes(f))?'':'none'; });
}
$$('.chip').forEach(c=>c.onclick=()=>{ filter(c.dataset.f); history.replaceState(null,'',c.dataset.f?'#'+c.dataset.f:location.pathname); });
if($('.filters') && location.hash) filter(decodeURIComponent(location.hash.slice(1)));

/* ---------- comparsa, header, luce del mouse ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const hd=$('#hd');
addEventListener('scroll',()=>{ hd.classList.toggle('scrolled',scrollY>20); },{passive:true});
hd.classList.toggle('scrolled',scrollY>20);
setLang(lang);
})();
