// افکت و صدای بیشتر برای قاشق (دکمهٔ صدای بازی همه را خاموش می‌کند)
(()=>{
const tone=(f,at,len,type='triangle',vol=.18)=>{if(muted||!audio)return;const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len)};
const clink=()=>{[2100,3150,4200].forEach((f,i)=>tone(f,i*.015,.35,'sine',.12))};
const alarm=()=>{[0,.14,.28].forEach(t=>tone(988,t,.11,'square',.1))};
const fanfare=()=>{[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.25))};
const sad=()=>{[392,330,262].forEach((f,i)=>tone(f,i*.2,.35,'sine'))};
document.head.insertAdjacentHTML('beforeend',`<style>
.pop{position:fixed;left:0;right:0;top:34%;z-index:70;pointer-events:none;text-align:center;font-size:52px;font-weight:900;color:#ffd36b;text-shadow:0 4px 0 #7a1430,0 0 24px #000;animation:popfx 1.1s forwards}
.ring{position:fixed;inset:0;z-index:69;pointer-events:none;box-shadow:inset 0 0 70px 18px #ff5a36;animation:ringfx .5s 3 alternate both}
@keyframes popfx{0%{transform:scale(.2) rotate(-12deg);opacity:0}25%{transform:scale(1.15);opacity:1}75%{opacity:1}100%{transform:translateY(-50px);opacity:0}}@keyframes ringfx{from{opacity:0}to{opacity:1}}
#app .timertext.hot{color:#ff5a36!important;animation:ringfx .25s infinite alternate}
@media (prefers-reduced-motion:reduce){.pop,.ring{display:none}}
</style>`);
const flash=(cls,text,ms)=>{const d=document.createElement('div');d.className=cls;d.textContent=text||'';document.body.append(d);setTimeout(()=>d.remove(),ms)};
let taken=0,phase='',ended=false;
new MutationObserver(()=>{
 if(!game||!app.querySelector('.table')){taken=0;phase='';if(!document.getElementById('res'))ended=false;return}
 const n=(game.spoonTaken||[]).length;
 if(game.phase==='spoons'&&phase!=='spoons'){alarm();buzz([60,40,60]);flash('ring','',1600)}
 if(n>taken){const who=game.players[game.spoonTaken[n-1]];clink();flash('pop',who&&who.isHuman?'🥄 گرفتی!':'🥄 '+(who?who.name:'قاشق'),1100)}
 taken=n;phase=game.phase;
}).observe(app,{childList:true,subtree:true});
// صدای تیک در دو ثانیهٔ آخر
let last='';setInterval(()=>{const e=document.querySelector('#app .timertext');if(!e)return;const v=parseFloat(e.textContent.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace('٫','.'));
 const hot=v>0&&v<=2;e.classList.toggle('hot',hot);if(hot){const s=String(Math.ceil(v*2));if(s!==last){last=s;tone(1200,0,.05,'square',.07)}}},200);
new MutationObserver(()=>{const r=document.getElementById('res');if(r&&!ended){ended=true;r.classList.contains('lose')?sad():fanfare()}if(!r)ended=false}).observe(document.body,{childList:true});
})();
