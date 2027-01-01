/* Statistiche di visita: un solo invio a GoatCounter per pagina aperta.
   Niente cookie. Parametri: https://www.goatcounter.com/help/pixel */
(function(){
const url=document.currentScript.dataset.conta, K='ichub-no-statistiche';
let no=false; try{ no=localStorage.getItem(K)==='1'; }catch(e){}

/* pagina privacy: esclusione su richiesta del visitatore */
document.querySelectorAll('[data-escludi]').forEach(b=>{
  const mostra=()=>{ b.textContent=no?b.dataset.riattiva:b.dataset.escludi; b.setAttribute('aria-pressed',no); };
  b.onclick=()=>{ try{ no?localStorage.removeItem(K):localStorage.setItem(K,'1'); no=!no; }catch(e){} document.querySelectorAll('[data-escludi]').forEach(x=>x.dispatchEvent(new Event('mostra'))); };
  b.addEventListener('mostra',mostra); mostra();
});

/* non si conta chi si è escluso, chi lo chiede dal browser (GPC, Do Not Track), le prove in locale e i robot */
if(no || navigator.globalPrivacyControl || navigator.doNotTrack==='1' || navigator.webdriver
   || location.hostname!=='www.ichub.it' || parent!==window) return;

const q=new URLSearchParams();   // dell'indirizzo si inviano solo i parametri delle campagne
new URLSearchParams(location.search).forEach((v,k)=>{ if(['utm_source','utm_campaign'].includes(k)) q.set(k,v); });
const d=new URLSearchParams({p:location.pathname, t:document.title, rnd:Math.random().toString(36).slice(2,7)});
if(document.referrer) d.set('r',document.referrer);
if([...q].length) d.set('q','?'+q);
const invia=()=>navigator.sendBeacon && navigator.sendBeacon(url+'?'+d);
if(document.visibilityState==='visible') invia();
else document.addEventListener('visibilitychange',function f(){ if(document.visibilityState==='visible'){ document.removeEventListener('visibilitychange',f); invia(); } });
})();
