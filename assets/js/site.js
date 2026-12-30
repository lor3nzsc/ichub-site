/* ichub – Innovation Consulting HUB · script del sito (nessun servizio esterno) */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- testi IT/EN dell'interfaccia ---------- */
const EN = {
  nav1:"Mission",navblog:"Articles",nav2:"Contents",nav4:"Collaborate",
  h1:"The meeting point for those who design innovation.",
  lead:"ICHUB, Innovation Consulting HUB, brings together experiences, ideas and prototypes on Digital Transformation and System Integration, and encourages exchange among IT consulting professionals.",
  ctablog:"Read the articles",cta2:"Discover the mission",
  h2m:"The mission: sharing experience.",
  m1:"ICHUB was created as a meeting point and a place for possible collaboration among professionals in the field. It shares what is learned in projects, so that each person’s experience becomes a useful reference for others.",
  v1h:"Unite",v1p:"Functional, technological and project skills that rarely meet outside individual organisations.",
  v2h:"Involve",v2p:"People who work in IT consulting every day and want to share a point of view grounded in practice.",
  v3h:"Promote",v3p:"Reflection, experimentation and collaboration on topics of common interest.",
  h2d:"Notes from the near future.",bh1:"Notes from the",bh2:"near future.",
  s2h:"The ICHUB articles: analysis, project experience and reflections on technology, data and organisation.",
  s2d:"Articles on AI, data, cloud and emerging technology: ideas, field tests and lessons learned.",
  allposts:"All articles",noposts:"The first articles are on their way.",all:"All",
  h2a:"What ICHUB brings together.",s2a:"Four kinds of contribution, one concern: documenting what is useful to those who design and build systems.",
  c1h:"Experiences",c1p:"A reasoned account of projects: context, choices, difficulties and results, from the point of view of those who led them.",
  c2h:"Ideas and reflections",c2p:"Analysis of technologies, architectures and organisational models that goes beyond the news of the moment.",
  c3h:"Prototypes",c3p:"Experimental solutions described in how they work, with the limits that emerged and the conditions for using them.",
  c4h:"Collaborations",c4p:"Initiatives built together by professionals with different skills, working towards a common goal.",
  h2b:"Two fields, one transformation.",
  t1h:"Digital Transformation",t1p:"The evolution of processes, skills and operating models made possible by data, cloud and artificial intelligence.",
  t2h:"System Integration",t2p:"The integration of applications, platforms and data into architectures that are coherent, secure and sustainable over time.",
  t3p:"The focus is on solutions intended for business operations: data platforms, automations and AI agents that turn fragmented information into reliable support for decisions, under the responsibility of people.",
  mani:"Innovation matures through exchange among those who design it.",
  h2c:"Take part in ICHUB.",s2c:"If you work in IT consulting, you can propose a topic, share an experience or seek feedback on a prototype. Write a few lines about yourself and the idea you want to bring.",
  cta3:"Propose a contribution",
  h2e:"The same topics, in short form.",s2e:"On Instagram, the summaries, images and videos that accompany ICHUB content.",
  ainote:"The images on this page are conceptual and generated with AI.",legal:"Legal notice",priv:"Privacy",nonprofit:"personal, non-commercial website",
  back:"← All articles",discuss:"Let's talk about it",prev:"Previous",next:"Next",sign:"Lorenzo · ichub",nf:"page not found"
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
