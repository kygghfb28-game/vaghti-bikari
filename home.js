// نمونهٔ خانهٔ جدید (باشگاه شبانه)
(()=>{
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I={home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',room:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6"/>',cup:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H3c0 3 2 4 4 4M17 6h4c0 3-2 4-4 4M12 14v4M8 21h8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 113.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',spoon:'<ellipse cx="12" cy="7" rx="4" ry="5"/><path d="M12 12v10"/>',crown:'<path d="M3 7l5 4 4-7 4 7 5-4-2 11H5zM5 21h14"/>'};
document.head.insertAdjacentHTML('beforeend',`<style>
.nh{display:flex;flex-direction:column;gap:14px;padding:12px 2px 100px;text-align:right}.nh svg,.nav svg{width:24px;height:24px}
.nh-top{display:flex;align-items:center;gap:8px}.nh-top h1{font-size:1.35rem;margin:0;flex:1}
.nh button,.nav button{font:inherit;color:#f6f1ea;border:0;cursor:pointer;transition:transform .15s}.nh button:active,.nav button:active{transform:scale(.96)}
.ib{width:44px;height:44px;border-radius:14px;background:#ffffff14;display:grid;place-items:center}
.cont{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:18px;background:#ffffff12;text-align:right}
.g{border-radius:26px;padding:20px;display:grid;gap:10px;position:relative;overflow:hidden}.g>svg{position:absolute;left:-10px;top:-10px;width:140px;height:140px;opacity:.18;transform:rotate(-15deg);pointer-events:none}
.g h2{margin:0;font-size:1.8rem}.g p{margin:0;opacity:.85;font-size:.9rem}.g .row2{display:flex;gap:8px}.g button{padding:12px 16px;border-radius:14px;background:#ffffff24;font-weight:700;flex:1}.g button.go{background:#fff;color:#7a1430;flex:2}
.spoon{background:linear-gradient(135deg,#f26a1b,#b5184a)}.coup{background:linear-gradient(135deg,#5b0f22,#1a0710);border:1px solid #d4af5f88}.arena{background:linear-gradient(135deg,#c2741c,#4a2508)}.coup h2,.coup>svg{color:#ffd98a}
.nav{position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));left:12px;right:12px;max-width:480px;margin:auto;display:flex;padding:6px;border-radius:24px;background:#16213acc;backdrop-filter:blur(18px) saturate(1.6);border:1px solid #ffffff26;z-index:20}
.nav button{flex:1;background:none;display:grid;justify-items:center;gap:2px;font-size:.72rem;padding:6px;border-radius:18px;opacity:.65}.nav button.on{background:#f26a1b33;opacity:1;color:#ffc08a}
.rec{background:#ffffff10;border-radius:16px;padding:14px}
</style>`);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const play=k=>{try{localStorage.setItem('vb-last',JSON.stringify(k))}catch(e){}k==='coup'?location.href='coup.html?v='+Date.now():k==='arena'?location.href='arena.html?v='+Date.now():modePage()};
const nav=on=>`<nav class="nav">${[['home','خانه'],['room','اتاق'],['cup','رکوردها'],['user','پروفایل']].map(([k,t])=>`<button data-go="${k}" class="${k===on?'on':''}">${svg(I[k])}${t}</button>`).join('')}</nav>`;
function show(html,on){frame(`<div class="nh">${html}</div>${nav(on)}`);
 const act={arena:()=>play('arena'),home:()=>menu(),room:rooms,cup:records,user:me,help,friends:()=>virtualPage(),net:()=>location.href='coup.html?online=1&v='+Date.now(),rs:()=>{rulesPage();app.querySelector('.muted')?.remove();back(help);top_()},rc:()=>{show(`<div class="nh-top"><h1>قوانین کودتا</h1><button class="ib" data-go="help">←</button></div><div class="rec">${COUP}</div>`,'home')},spoon:()=>play('spoon'),coup:()=>play('coup')};
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>act[b.dataset.go]())}
function home(){const last=get('vb-last',null);
 show(`<div class="nh-top"><h1>وقتی بیکاری</h1><button class="ib" data-go="help" aria-label="قوانین">${svg(I.help)}</button></div>
 ${last?`<button class="cont" data-go="${last}">${svg(I[last==='coup'?'crown':'spoon'])}<span>ادامه بده: <b>${last==='coup'?'کودتا':last==='arena'?'میدان تمرین و نبرد':'قاشق'}</b></span></button>`:''}
 <section class="g spoon">${svg(I.spoon)}<h2>قاشق</h2><p>۲ تا ۶ نفر · سرعت و حواس‌جمعی</p><div class="row2"><button class="go" data-go="spoon">شروع بازی</button><button data-go="friends">با دوستان</button></div></section>
 <section class="g coup">${svg(I.crown)}<h2>کودتا</h2><p>۲ تا ۶ نفر · بلوف و سیاست</p><div class="row2"><button class="go" data-go="coup">ورود به دربار</button></div></section>
 <section class="g arena">${svg('<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>')}<h2>میدان تمرین و نبرد</h2><p>تیراندازی اول‌شخص · رکورد بزن</p><div class="row2"><button class="go" data-go="arena">ورود به میدان</button></div></section>`,'home')}
function records(){const h=get('vb-history',[]),v=get('vb-full-game',{});
 const esc=t=>String(t||'').replace(/</g,'&lt;'),wins=g=>h.filter(x=>x.g===g&&/بردی/.test(x.why)).length;
 const medals=[['✨','اولین امتیاز',h.some(x=>x.d>0)],['🥄','برد در قاشق',wins('قاشق')>0],['👑','برد در کودتا',wins('کودتا')>0],['🔥','رکورد ۱۰ امتیاز',(v.best||0)>=10]];
 show(`<div class="nh-top"><h1>رکوردها</h1></div>
 <div class="st">${[['امتیاز',v.score||0],['رکورد',v.best||0],['برد قاشق',wins('قاشق')],['برد کودتا',wins('کودتا')]].map(([t,n])=>`<div class="rec"><b>${fa(n)}</b><small>${t}</small></div>`).join('')}</div>
 <h3>مدال‌ها · ${fa(medals.filter(m=>m[2]).length)} از ${fa(medals.length)}</h3><div class="st">${medals.map(([ic,t,on])=>`<div class="rec md ${on?'':'off'}"><b>${on?ic:'🔒'}</b><small>${t}</small></div>`).join('')}</div>
 <h3>آخرین امتیازها</h3>${h.slice(0,10).map(x=>`<div class="rec hr"><b class="${x.d<0?'neg':''}">${x.d>0?'+'+fa(x.d):x.d<0?'−'+fa(-x.d):x.g==='کودتا'?'👑':'•'}</b><span>${esc(x.why)}<small>${esc(x.g)} · ${new Date(x.t).toLocaleString('fa-IR',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></span></div>`).join('')||'<div class="rec" style="text-align:center">هنوز دستی ثبت نشده</div><section class="g spoon"><div class="row2"><button class="go" data-go="spoon">اولین بازی را شروع کن</button></div></section>'}`,'cup')}
const top_=()=>{scrollTo(0,0);app.scrollTop=0};
const COUP='<p>هر بازیکن ۲ کارت نفوذ پنهان و ۲ سکه دارد. آخرین بازمانده برنده است.</p><p><b>درآمد:</b> ۱ سکه. <b>کمک خارجی:</b> ۲ سکه، داروغه مسدود می‌کند. <b>کودتا:</b> ۷ سکه، حذف یک نفوذ، بدون دفاع. با ۱۰ سکه اجباری است.</p><p><b>داروغه:</b> مالیات ۳ سکه.<br><b>آدم کش:</b> ترور با ۳ سکه.<br><b>یاغی:</b> دزدی تا ۲ سکه.<br><b>جادوگر:</b> تعویض کارت و مسدود کردن دزدی.<br><b>شاهدخت:</b> مسدود کردن ترور.</p><p>می‌توانی بلوف بزنی. بازندهٔ چالش یک نفوذ از دست می‌دهد.</p>';
const pick=(title,a,b,on)=>show(`<div class="nh-top"><h1>${title}</h1></div><section class="g spoon">${svg(I.spoon)}<h2>قاشق</h2><div class="row2"><button class="go" data-go="${a}">انتخاب قاشق</button></div></section><section class="g coup">${svg(I.crown)}<h2>کودتا</h2><div class="row2"><button class="go" data-go="${b}">انتخاب کودتا</button></div></section>`,on);
function help(){pick('قوانین کدام بازی؟','rs','rc','home');top_()}
function rooms(){pick('اتاق برای کدام بازی؟','friends','net','room')}
// پروفایل = آواتار + همهٔ تنظیمات
function me(){settingsPage();const h=app.querySelector('.hero');if(h){const v=get('vb-full-game',{}),av=localStorage.getItem('vb-av')||'';h.className='pfh';
 h.innerHTML=`<span class="pav">${av.includes('data:')?`<img src="${av.replace(/^"|"$/g,'')}" alt="">`:'😎'}</span><span><b></b><small>امتیاز ${fa(v.score||0)} · رکورد ${fa(v.best||0)}</small></span>`;h.querySelector('b').textContent=v.name||'بازیکن'}
 const b=document.createElement('button');b.className='secondary';b.textContent='🖼 تغییر آواتار';b.onclick=()=>profile();h?.after(b);
 app.insertAdjacentHTML('beforeend',nav('user'));
 const act={home:()=>menu(),room:rooms,cup:records,user:me};app.querySelectorAll('.nav [data-go]').forEach(x=>x.onclick=()=>act[x.dataset.go]());app.style.paddingBottom=''}
// مرحلهٔ ۲: انتخاب حالت
const mode0=modePage;modePage=(...a)=>{mode0(...a);const bot=app.querySelector('#bot'),net=app.querySelector('#virtual');if(!bot||!net)return;
 app.querySelector('.hero')?.remove();bot.parentElement.style.display='none';
 bot.parentElement.insertAdjacentHTML('beforebegin',`<div class="nh"><div class="nh-top"><h1>قاشق؛ چطور بازی کنیم؟</h1></div>
 <section class="g spoon">${svg(I.spoon)}<h2>تک‌نفره</h2><p>با بات‌ها · بدون اینترنت</p><div class="row2"><button class="go" data-m="bot">شروع</button></div></section>
 <section class="g net">${svg(I.room)}<h2>با دوستان</h2><p>اتاق بساز یا با کد وارد شو</p><div class="row2"><button class="go" data-m="virtual">ادامه</button></div></section></div>`);
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>app.querySelector('#'+b.dataset.m).click())};
// مرحلهٔ ۲: اتاق؛ ورود در بالا، تنظیمات فرعی جمع‌شده
let more=false;
const virt0=virtualPage;virtualPage=(...a)=>{virt0(...a);const join=app.querySelector('#join'),create=app.querySelector('#create');if(!join||!create||app.querySelector('.more'))return;
 const js=join.closest('.section'),cs=create.closest('.section');cs.before(js);
 app.querySelector('.hero')?.classList.add('set-hero');
 const d=document.createElement('details');d.className='section more';d.open=more;d.ontoggle=()=>more=d.open;d.innerHTML='<summary>⚙️ طرح میز و تعداد دور</summary>';
 const t=cs.querySelector('.themes')?.closest('.section'),r=cs.querySelector('#rn')?.closest('.section')?.parentElement;
 [t,r].forEach(x=>x&&d.append(x));create.before(d);
 const code=app.querySelector('#joincode');code.addEventListener('input',()=>{const v=code.value.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);if(v!==code.value)code.value=v})};
document.head.insertAdjacentHTML('beforeend',`<style>.st{display:grid;grid-template-columns:1fr 1fr;gap:8px}.st .rec{display:grid;justify-items:center;gap:2px}.st b{font-size:1.7rem;color:#ffd36b}.st small,.hr small{opacity:.7;font-size:.75rem}.md.off{opacity:.45}.nh h3{margin:6px 2px 0;font-size:1rem}.hr{display:flex;gap:12px;align-items:center}.hr>b{min-width:38px;font-size:1.2rem;color:#5eead4;text-align:center}.hr>b.neg{color:#ff8a8a}.hr span{display:grid}
.pfh{display:flex;align-items:center;gap:14px;padding:18px;margin:10px 0;border-radius:26px;background:linear-gradient(135deg,#f26a1b,#b5184a);text-align:right}.pfh b{display:block;font-size:1.5rem}.pfh small{opacity:.85}.pav{width:64px;height:64px;flex:none;border-radius:50%;border:3px solid #ffd36b;display:grid;place-items:center;font-size:36px;overflow:hidden;background:#0004}.pav img{width:100%;height:100%;object-fit:cover}</style>`);
document.head.insertAdjacentHTML('beforeend','<style>.g.net{background:linear-gradient(135deg,#0f766e,#1e3a8a)}.more>summary{cursor:pointer;font-weight:700}.more[open]>summary{margin-bottom:10px}.set-hero{min-height:0!important;padding:18px!important}#app .nh+.choicegrid{display:none}</style>');
const old=menu;menu=()=>{old();home()};
if(document.querySelector('.logo'))home();
})();
// سبک‌های عمومی برنامه نباید دکمه‌های خانه را کم‌رنگ کنند
document.head.insertAdjacentHTML('beforeend','<style>#app .g button.go{background:#fff!important;color:#7a1430!important}#app .coup button.go{background:#ffd98a!important;color:#3a0a16!important}#app .nav button{border:0!important;box-shadow:none!important}#app .nav button:not(.on){background:transparent!important}</style>');

document.head.insertAdjacentHTML('beforeend','<style>#app:has(.nav){padding-bottom:100px!important}</style>');
// مرحلهٔ ۳: میز بازی جمع‌وجور
document.head.insertAdjacentHTML('beforeend',`<style>
#app:has(.game-head){padding-bottom:8px!important}
#app:has(.game-head) .game-head{display:flex;gap:5px;flex-wrap:nowrap;align-items:center;margin:0 0 8px;padding-right:58px;min-height:46px}
#app:has(.game-head) .game-head .pill{margin:0;padding:6px 8px;font-size:.76rem;white-space:nowrap;min-height:0}
#app .table{padding:8px;min-height:0;margin:0}
#app .table .seatrow{gap:6px;margin:0}
#app .table .seat{padding:6px 4px;min-height:0;border-radius:16px}
#app .table .seat .av{width:32px;height:32px;font-size:20px;line-height:32px}
#app .table .seat .status{font-size:.68rem}
#app .table .seat .minis,#app .table .seat .badgeletter{transform:scale(.75)}
#app .table [data-seat="0"]{display:flex;align-items:center;gap:8px;padding:4px 12px;width:max-content;max-width:100%}
#app .table [data-seat="0"] .status,#app .table [data-seat="0"] .minis{display:none}
#app .table .center-table{margin:6px auto;padding:6px;min-height:0}
#app .table .spoons{margin:2px 0;min-height:0;zoom:.72}
#app .table .turnmsg{margin:4px 0 0;font-size:.85rem}
#app .table #bluff{margin:2px;padding:5px 14px}
#app .hand-wrap{margin:8px 0 0;padding:10px}
#app .hand-wrap .hand{margin:4px 0;min-height:0}
#app:has(.game-head)>.muted,#app:has(.game-head) .footer{display:none}
#app:has(.game-head) .log{max-height:2.9em;overflow:auto;font-size:.8rem;line-height:1.45}
#app:has(.game-head) .section:has(.log){padding:8px;margin-top:8px}
#app:has(.game-head) .section:has(.log)>:not(.log){display:none}
</style>`);
(()=>{let inGame=false;const f=frame;frame=c=>{f(c);const now=c.includes('class="table"');if(now&&!inGame)scrollTo(0,0);inGame=now}})();
// مرحلهٔ ۴: صفحهٔ نتیجهٔ تمام‌صفحه
document.head.insertAdjacentHTML('beforeend',`<style>
#res{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;overflow:auto;background:radial-gradient(circle at 50% 25%,#7a2a12,#120a18 70%);color:#fff;text-align:center;animation:rin .4s}
#res.lose{background:radial-gradient(circle at 50% 25%,#1e3a6a,#080d1a 70%)}
#res .cupx{font-size:96px;line-height:1;animation:rpop .7s cubic-bezier(.3,1.6,.5,1)}#res h1{margin:0;font-size:2.4rem;color:#ffd36b}
#res ol{list-style:none;padding:0;margin:0;width:100%;max-width:340px;display:grid;gap:8px}
#res li{display:flex;justify-content:space-between;gap:8px;padding:12px 16px;border-radius:16px;background:#ffffff14;animation:rin .5s both}
#res li:first-child{background:linear-gradient(90deg,#d4912f,#ffd36b);color:#3a1a00;font-weight:800}
#res button{font:inherit;width:100%;max-width:340px;padding:14px;border-radius:16px;border:0;font-weight:800;cursor:pointer;background:#fff;color:#7a1430}#res button.alt{background:#ffffff22;color:#fff}
#res .fall{position:fixed;top:-30px;font-size:22px;animation:rfall linear forwards;pointer-events:none}
@keyframes rin{from{opacity:0;translate:0 20px}}@keyframes rpop{from{scale:.2;rotate:-25deg}}@keyframes rfall{to{transform:translateY(110vh) rotate(500deg)}}
@media (prefers-reduced-motion:reduce){#res *{animation:none!important}#res .fall{display:none}}
</style>`);
(()=>{let shown=null;
const esc=t=>String(t).replace(/[&<>]/g,c=>'&#'+c.charCodeAt(0)+';');
function result(){
 if(!game||game.phase!=='ended'){if(!game||game.phase!=='ended'){document.getElementById('res')?.remove();shown=null}return}
 if(shown===game||!document.getElementById('againGame'))return;shown=game;
 const list=[...game.players].sort((a,b)=>(!!a.eliminated-!!b.eliminated)||((a.letters||0)-(b.letters||0))),win=!!list[0]?.isHuman;
 document.getElementById('res')?.remove();
 const d=document.createElement('div');d.id='res';d.className=win?'win':'lose';
 d.innerHTML=`<div class="cupx">${win?'🏆':'🥄'}</div><h1>${win?'بردی!':'این دست را باختی'}</h1><div>${win?'آخرین قاشق مال تو شد':'برنده: '+esc(list[0]?.name||'')}</div>
 <ol>${list.map((p,i)=>`<li style="animation-delay:${i*.12}s"><span>${['🥇','🥈','🥉'][i]||fa(i+1)} ${esc(p.name)}</span><span>${fa(p.letters||0)} حرف</span></li>`).join('')}</ol>
 <button data-r="againGame">بازی دوباره</button><button class="alt" data-r="mainMenu">منوی اصلی</button>
 ${win?Array.from({length:35},(_,i)=>`<i class="fall" style="left:${Math.random()*100}%;animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()}s">${['✨','🎉','🥄','⭐'][i%4]}</i>`).join(''):''}`;
 document.body.append(d);
 d.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{d.remove();document.getElementById(b.dataset.r)?.click()});
}
// هر بار که صفحه عوض می‌شود بررسی می‌کنیم
new MutationObserver(()=>setTimeout(result,0)).observe(app,{childList:true});
})();

// مرحلهٔ ۶: رفع ایرادهای تست (گوشی کوچک و اندازهٔ لمس)
document.head.insertAdjacentHTML('beforeend',`<style>
#app:has(.game-head){max-width:100%;overflow-x:clip}
#app:has(.game-head) .game-head .pill{min-height:40px;min-width:40px}
#app .table #bluff{min-height:40px}
#app summary{min-height:44px;line-height:36px}
#app .g button{white-space:nowrap}
#app:has(.pfh) .back{display:none}
@media (max-width:360px){
 #app:has(.game-head){padding-left:6px!important;padding-right:6px!important}
 #app:has(.game-head) .game-head{gap:3px;flex-wrap:wrap;padding-right:52px}
 #app:has(.game-head) .table,#app:has(.game-head) .hand-wrap{box-sizing:border-box;max-width:100%}
 #app:has(.game-head) .table{border-width:6px}
 #app .g .row2 button{padding-inline:10px}}
</style>`);
