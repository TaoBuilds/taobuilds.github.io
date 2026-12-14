(async()=>{
const picker=document.querySelector('#taoLang'), zh='zh-CN',current=document.documentElement.lang===zh?zh:'en', url=new URL(location.href);
const valid=x=>[...picker.options].some(o=>o.value===x);
let saved;try{saved=localStorage.getItem('taoLocale')}catch{}
const query=url.searchParams.get('lang');
let lang=valid(query)?query:valid(saved)?saved:current;
function change(l,manual){
  const cross=(l===zh)!==(current===zh);
  const next=cross?new URL(picker.dataset.alternate,location.href):new URL(location.href);
  if(l===zh&&next.pathname==='/')next.pathname='/zh/';
  if(cross&&next.pathname===url.pathname)return;
  next.searchParams.set('lang',l);
  if(manual)location.assign(next.href);else location.replace(next.href);
}
picker.onchange=()=>change(picker.value,true);
if(valid(query)){try{localStorage.setItem('taoLocale',lang)}catch{}}
if((lang===zh)!==(current===zh))return change(lang,false);
picker.value=lang;
if(current===zh){
 document.querySelectorAll('a[href="/"]').forEach(a=>a.href='/zh/');
 return;
}
if(lang==='en')return;
try{
const dict=await (await fetch('/js/languages/'+lang+'.json?v=1')).json();
const tr=s=>dict[s.trim().replace(/\s+/g,' ')]||s;
const it=document.createTreeWalker(document.body,4);
let n;while(n=it.nextNode()){
 if(n.parentElement.closest('script,style,pre,code,select,svg,noscript,.home-hero__visual'))continue;
 const s=n.data.trim();if(s)n.data=n.data.replace(s,()=>tr(s));
}
document.title=document.title.split(' · ').map(tr).join(' · ');
document.documentElement.lang=lang;
document.querySelectorAll('[placeholder]').forEach(e=>{e.placeholder=tr(e.placeholder);e.setAttribute('aria-label',e.placeholder)});
document.querySelectorAll('[data-search]').forEach(e=>e.dataset.search+=' '+e.textContent.trim());
const status=document.querySelector('[data-filter-status]');
if(status){
 const [all,matches]={ja:['全件','検索結果'],de:['Alle Einträge','Treffer'],es:['Total','Resultados'],fr:['Total','Résultats']}[lang];
 status.dataset.all=all+' (%count%)';status.dataset.matches=matches+' (%count%)';
 document.querySelector('[data-filter-input]').dispatchEvent(new Event('input'));
}
const note=document.createElement('a');
note.textContent={ja:'機械翻訳 · 英語の原文',fr:'Traduction automatique · Original anglais',es:'Traducción automática · Original en inglés',de:'Maschinelle Übersetzung · Englisches Original'}[lang];
url.searchParams.set('lang','en');note.href=url.href;note.style.cssText='display:block;text-align:center;font-size:13px;padding:8px';
(document.querySelector('article .post-content,main')||document.querySelector('footer')).prepend(note);
}catch(e){picker.value='en';console.warn(e)}
})();