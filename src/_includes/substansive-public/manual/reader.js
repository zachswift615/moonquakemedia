const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const chapters=$$('.page'), nav=$$('nav a'), sidebar=$('aside'),browse=$('#browse'),search=$('#search');
function drawer(open){ sidebar.classList.toggle('open',open); browse.setAttribute('aria-expanded',String(open)); }
function edition(id,initial=false){
  const anchor=chapters.find(s=>s.getBoundingClientRect().bottom>95 && s.getBoundingClientRect().top<100);
  const top=anchor?.getBoundingClientRect().top;
  $$('.edition').forEach(e=>e.hidden=!e.classList.contains(id));
  $$('#switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.id===id)));
  if(!initial){
    if(anchor)scrollBy(0,anchor.getBoundingClientRect().top-top);
    try{ localStorage.setItem('substansive-guide',id); }catch{}
    const url=new URL(location.href);url.searchParams.set('platform',id);
    try{history.replaceState(null,'',url)}catch{}
  }
  filter();
}
function filter(){
 const q=search.value.trim().toLowerCase();
 nav.forEach((a,i)=>a.hidden=!chapters[i].innerText.toLowerCase().includes(q));
 $$('.tag').forEach(t=>t.hidden=!nav.some(a=>!a.hidden && a.dataset.group===t.textContent));
 $('#none').hidden=nav.some(a=>!a.hidden);
}
let initial=new URL(location.href).searchParams.get('platform');
try{initial||=localStorage.getItem('substansive-guide')}catch{}
edition(['win','mac'].includes(initial)?initial:/Mac|iPhone|iPad/.test(navigator.platform)?'mac':'win',true);
search.oninput=filter;
search.onkeydown=e=>{if(e.key==='Enter')nav.find(a=>!a.hidden)?.click()};
$$('#switch button').forEach(b=>b.onclick=()=>edition(b.id));
browse.onclick=()=>drawer(!sidebar.classList.contains('open'));
$$('nav a,.identity').forEach(a=>a.addEventListener('click',()=>drawer(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)});
const light=$('dialog');light.querySelector('button').onclick=()=>light.close();
light.onclick=e=>{if(e.target===light)light.close()};
$$('figure a').forEach(a=>a.onclick=e=>{
 if(!light.showModal)return;
 e.preventDefault();const img=a.querySelector('img');$('dialog img').src=img.src;$('dialog img').alt=img.alt;
 light.showModal();
});
const mark=()=>{
 let i=chapters.findIndex(s=>s.getBoundingClientRect().bottom>110);
 if(chapters[0].getBoundingClientRect().top>110)i=-1;
 nav.forEach((a,j)=>a.classList.toggle('on',i===j));
};
window.addEventListener('scroll',mark,{passive:true});mark();
