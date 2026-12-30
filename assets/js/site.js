/* ichub – Innovation Consulting HUB · script del sito (nessun servizio esterno) */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- testi IT/EN dell'interfaccia ---------- */
const EN = {
  nav1:"Mission",navblog:"Articles",nav2:"Contents",nav4:"Take part",
  h1:"The meeting point for those who design innovation.",
  lead:"Innovation Consulting HUB brings together experiences, ideas and experiments on Digital Transformation and System Integration, and shares them with IT consulting professionals.",
  ctablog:"Read the articles",cta2:"Take part",
  h2m:"The mission",
  m1:"ICHUB was created to offer IT consulting professionals a place to meet, exchange views and collaborate.",
  m2:"Every project generates knowledge that rarely leaves the individual engagement. Here it is collected, discussed and made useful to others, with full respect for the confidentiality of clients and organisations.",
  v1h:"Unite",v1p:"Functional, technological and project governance skills that produce better results together.",
  v2h:"Involve",v2p:"Professionals with different backgrounds who share the daily practice of consulting.",
  v3h:"Promote",v3p:"Reflection, experimentation and collaboration on topics of common interest.",
  h2d:"Notes from the near future.",bh1:"Notes from the",bh2:"near future.",
  s2h:"Analysis, project experience and reflections on data, technology and organisation.",
  s2d:"Articles on AI, data, cloud and emerging technology: ideas, field tests and lessons learned.",
  allposts:"All articles",noposts:"The first articles are on their way.",all:"All",
  h2a:"What ICHUB brings together.",s2a:"Four forms of contribution, one criterion: being useful to those who design and build systems.",
  c1h:"Experiences",c1p:"Project cases analysed with method: context, decisions, critical issues and results.",
  c2h:"Ideas",c2p:"Analysis and points of view on data architectures, technologies and organisational models.",
  c3h:"Experiments",c3p:"Feasibility tests carried out on demonstration data: initial hypothesis, method, outcome and limits.",
  c4h:"Collaborations",c4p:"Initiatives developed together by professionals with complementary skills.",
  h2b:"Two fields, one transformation.",
  t1h:"Digital Transformation",t1p:"The evolution of processes, skills and operating models, guided by data and supported by cloud and artificial intelligence.",
  t2h:"System Integration",t2p:"Business systems, applications and data platforms connected in architectures that are coherent, secure and governable over time.",
  t3p:"The focus is on solutions intended for business operations: data platforms, analytical models and AI agents that turn fragmented information into reliable support for decisions, under human responsibility.",
  e1p:"Business process data, with the meaning it has for the people who use it.",e2p:"Tools to integrate, analyse and share information.",e3p:"Services to process large volumes of data and apply artificial intelligence.",
  h2c:"Bring your experience to ICHUB.",s2c:"Participation is open to IT consulting professionals. You can propose a topic, share an experience or discuss an experiment: a short introduction by email is enough.",
  cta3:"Propose a contribution",
  h2e:"ICHUB on Instagram.",s2e:"Summaries, images and videos that accompany the articles.",
  ainote:"The images on this page are conceptual and generated with AI. The trademarks mentioned belong to their respective owners; ICHUB is an independent initiative and is not affiliated with them.",legal:"Legal notice",priv:"Privacy",nonprofit:"personal, non-commercial website",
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
