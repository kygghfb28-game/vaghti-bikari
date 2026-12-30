// score history: what you got, when and why
(()=>{
const read=()=>{try{return JSON.parse(localStorage.getItem('vb-history'))||[]}catch(e){return[]}};
const add=x=>{try{localStorage.setItem('vb-history',JSON.stringify([x,...read()].slice(0,200)))}catch(e){}};
let last=score,mode=net;
setInterval(()=>{
 const d=score-last;last=score;
 if(mode!==net){mode=net;return}
 if(!d||!game)return;
 const bluff=game.log.slice(0,3).some(t=>t.includes('گول بلوف'));
 const why=d>=3?'بازی را بردی':d>0?'قاشق را به‌موقع و درست برداشتی':bluff?'گول بلوف خوردی':'دیر رسیدی و قاشقی نمانده بود';
 add({t:Date.now(),g:'قاشق',d,why:why+' • دور '+fa(game.round)+(net?' • آنلاین':' • با بات')});
},200);
function page(){
 const all=read(),sign=d=>d>0?'+'+fa(d):d<0?'−'+fa(-d):'';
 const list=g=>all.filter(x=>x.g===g).map(x=>`<div class="rule"><b>${sign(x.d)} ${x.why}</b><br><small class="muted">${new Date(x.t).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short'})}</small></div>`).join('')||'<p class="muted">هنوز چیزی ثبت نشده.</p>';
 frame(`<h1 style="margin:22px 0">تاریخچه امتیازها ⭐</h1><div class="section"><b>🥄 قاشق</b>${list('قاشق')}</div><div class="section"><b>👑🗡️ کودتا</b><p class="muted">کودتا امتیاز ندارد؛ برد و باخت ثبت می‌شود.</p>${list('کودتا')}</div><button class="back" id="back" aria-label="بازگشت"></button>`);
 back(menu);scrollTo(0,0);
}
app.addEventListener('click',e=>{const b=e.target.closest('.box');if(b&&app.querySelector('#play')&&b.textContent.includes('امتیاز'))page()});
const css=document.createElement('style');css.textContent='#app:has(#play) .row .box{cursor:pointer}';document.head.appendChild(css);
})();
