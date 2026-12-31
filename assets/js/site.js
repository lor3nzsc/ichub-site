/* ichub – Innovation Consulting HUB · script del sito (nessun servizio esterno) */
(function(){
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- testi IT/EN dell'interfaccia ---------- */
/* I testi stanno in _data/testi.yml. La lingua iniziale è quella della pagina: niente cambio
   automatico in base al browser, perché i motori di ricerca devono leggere un'unica versione. */
const T = JSON.parse($('#testi').textContent);
let lang=document.documentElement.lang==='en'?'en':'it';
const twin=$('.lang a');            // la home ha una pagina distinta per ogni lingua
if(!twin) try{ const s=localStorage.getItem('ichub-lingua'); if(s==='it'||s==='en') lang=s; }catch(e){}

function setLang(l){
  lang=l; if(!$('article[lang]')) document.documentElement.lang=l;
  $$('[data-i]').forEach(e=>{ const v=T[l][e.dataset.i]; if(v) e.textContent=v; });
  $$('[data-lang]').forEach(d=>d.classList.toggle('show', d.dataset.lang===l));
  $$('.lang button').forEach(b=>b.classList.toggle('on', b.dataset.l===l));
}
const save=l=>{ try{ localStorage.setItem('ichub-lingua',l); }catch(e){} };
$$('.lang button').forEach(b=>b.onclick=()=>{ save(b.dataset.l); setLang(b.dataset.l); });
$$('.lang a').forEach(a=>a.addEventListener('click',()=>save(a.dataset.l)));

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
if(!twin) setLang(lang);
})();
