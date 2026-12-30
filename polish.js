// onboarding and connection notices
(()=>{
const get=()=>{try{return JSON.parse(localStorage.getItem('vb-comfort'))||{}}catch(e){return{}}};
const put=(k,v)=>{const o=get();o[k]=v;try{localStorage.setItem('vb-comfort',JSON.stringify(o))}catch(e){}};
document.head.insertAdjacentHTML('beforeend',`<style>
html.big{font-size:112.5%}html.calm *{animation-duration:.01ms!important;transition:none!important}
#toast{position:fixed;left:16px;right:16px;bottom:100px;z-index:90;margin:auto;max-width:360px;padding:12px;border-radius:14px;text-align:center;background:#16213af2;color:#fff;border:1px solid #ffffff33}
#intro{position:fixed;inset:0;z-index:85;display:grid;place-items:center;padding:20px;background:#070c18ee;color:#fff;text-align:center}
#intro>div{max-width:340px;width:100%}#intro .ic{font-size:72px}#intro button{font:inherit;width:100%;padding:14px;margin-top:8px;border:0;border-radius:16px;font-weight:700;cursor:pointer}
.sw{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:44px}.sw input{width:24px;height:24px}
</style>`);
const STEPS=[['🎮','خوش اومدی!','دو تا بازی داری: قاشق و کودتا. با بات یا با دوستات.'],['🥄','قاشق','۴ تا کارت هم‌عدد جمع کن و قاشق رو بردار. هر کی جا بمونه یه حرف می‌گیره.'],['👥','با دوستان','اتاق بساز و کد ۵ رقمی یا لینک دعوت رو براشون بفرست.']];
function intro(i){document.getElementById('intro')?.remove();if(i>=STEPS.length){put('seen',1);return}
 const[ic,t,x]=STEPS[i],d=document.createElement('div');d.id='intro';d.setAttribute('role','dialog');
 d.innerHTML=`<div><div class="ic">${ic}</div><h2>${t}</h2><p>${x}</p><p>${STEPS.map((_,n)=>n===i?'●':'○').join(' ')}</p><button id="nx">${i<2?'بعدی':'بزن بریم'}</button><button id="sk" style="background:none;color:#fff">رد کردن</button></div>`;
 document.body.append(d);d.querySelector('#nx').onclick=()=>intro(i+1);d.querySelector('#sk').onclick=()=>intro(STEPS.length)}
let timer;function toast(t,stay){document.getElementById('toast')?.remove();clearTimeout(timer);const d=document.createElement('div');d.id='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);if(!stay)timer=setTimeout(()=>d.remove(),3000)}
addEventListener('offline',()=>toast('📡 اینترنت قطع شد. بازی با بات هنوز کار می‌کنه.',true));
addEventListener('online',()=>toast('✅ دوباره وصل شدی'));
if(!get().seen&&!new URLSearchParams(location.search).get('room'))intro(0);
})();
