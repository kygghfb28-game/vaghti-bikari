// onboarding, comfort settings, connection notices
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
const apply=()=>{const o=get();document.documentElement.classList.toggle('big',!!o.big);document.documentElement.classList.toggle('calm',!!o.calm);muted=!!o.mute};
const buzz0=buzz;buzz=p=>{if(!get().still)buzz0(p)};
const fly0=fly;fly=(...a)=>{if(!get().calm)fly0(...a)};
apply();
const frame0=frame;frame=c=>{frame0(c);
 const s=document.getElementById('save');if(!s||!document.getElementById('name')||document.getElementById('comfort'))return;
 const o=get(),row=(k,t,on)=>`<label class="sw"><span>${t}</span><input type="checkbox" data-k="${k}" ${on?'checked':''}></label>`;
 const d=document.createElement('details');d.className='section';d.id='comfort';
 d.innerHTML='<summary><b>♿ صدا و راحتی</b></summary>'+row('mute','صدا',!muted)+row('still','لرزش',!o.still)+row('big','متن بزرگ‌تر',o.big)+row('calm','انیمیشن کمتر',o.calm)+'<button class="secondary" id="again">📖 دیدن دوباره‌ی آموزش</button>';
 (s.closest('details')||s.closest('.section')).after(d);
 d.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>{const k=i.dataset.k;put(k,k==='mute'||k==='still'?!i.checked:i.checked);apply()});
 d.querySelector('#again').onclick=()=>intro(0)};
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
