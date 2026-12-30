// app themes unlocked by earned points
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const SKINS=[['','پیش‌فرض',0,'#f26a1b','#b5184a',''],['sea','اقیانوس',5,'#0891b2','#1d4ed8','#06283d'],['forest','جنگل',15,'#16a34a','#065f46','#0a2416'],['gold','سلطنتی',30,'#b8860b','#6b1d3a','#1c0f14']];
const points=()=>Math.max(get('vb-full-game',{}).best||0,get('vb-history',[]).reduce((s,x)=>s+(x.d>0?x.d:0),0),get('vb-points',0));
document.head.insertAdjacentHTML('beforeend','<style>'+SKINS.slice(1).map(([k,,,a,b,bg])=>{const h=`html[data-skin=${k}]`;return `${h} body:not([data-theme]){background:radial-gradient(circle at 50% 0,${b}66,transparent 55%),${bg}!important}${h} body:not([data-theme]) :is(.g.spoon,.pfh,.primary,#app .hero){background:linear-gradient(135deg,${a},${b})!important}`}).join('')+'.skins{display:grid;grid-template-columns:1fr 1fr;gap:8px}#app .skins button{min-height:76px;border-radius:16px;color:#fff!important;border:3px solid transparent!important;margin:0;font:inherit;font-weight:700}#app .skins button.on{border-color:#fff!important}#app .skins button:disabled{opacity:.5}.skins small{display:block;font-weight:400}</style>');
const apply=()=>{const s=get('vb-skin','');const ok=SKINS.find(x=>x[0]===s&&points()>=x[2]);if(ok&&s)document.documentElement.dataset.skin=s;else delete document.documentElement.dataset.skin};
const frame0=frame;frame=c=>{frame0(c);
 // keep the best total, because history only holds the last entries
 try{localStorage.setItem('vb-points',JSON.stringify(points()))}catch(e){}
 apply();
 const s=document.getElementById('save');if(!s||!document.getElementById('name')||document.getElementById('skins'))return;
 const d=document.createElement('details');d.className='section';d.id='skins';const have=points();
 const draw=()=>{const cur=document.documentElement.dataset.skin||'';
  d.innerHTML=`<summary><b>🎁 تم‌ها</b></summary><p>امتیازی که تا حالا گرفتی: ${fa(have)}</p><div class="skins">${SKINS.map(([k,t,need,a,b])=>`<button data-k="${k}" class="${k===cur?'on':''}" style="background:linear-gradient(135deg,${a},${b})!important" ${have<need?'disabled':''}>${have<need?'🔒 ':''}${t}<small>${need?fa(need)+' امتیاز':'رایگان'}</small></button>`).join('')}</div>`;
  d.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{try{localStorage.setItem('vb-skin',JSON.stringify(x.dataset.k))}catch(e){}apply();draw()})};
 draw();const all=app.querySelectorAll('details.set,.section');const last=all[all.length-1];(last.closest('details')||last).after(d)};
apply();
})();
