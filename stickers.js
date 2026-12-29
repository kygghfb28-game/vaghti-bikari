const STICKERS=[['😂','دیر رسیدی!'],['🥄','قاشق مال منه'],['😎','آب خوردن بود'],['😭','نامردیه!'],['👀','حواستو جمع کن'],['👏','دمت گرم'],['🐢','زود باش دیگه'],['🔥','آتیشی شدم']];
let lastSticker=0;
document.head.insertAdjacentHTML('beforeend','<style>#tray{position:fixed;left:8px;right:8px;bottom:80px;z-index:65;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px;border-radius:20px;background:#0b1830f2;border:1px solid #ffffff33}#tray button{margin:0;padding:8px 2px;font-size:.72rem}#tray b{display:block;font-size:2rem}.bubble{position:fixed;z-index:75;pointer-events:none;transform:translateX(-50%);text-align:center;background:#fff;color:#111;border-radius:18px;padding:6px 10px;font-weight:700;font-size:.8rem;box-shadow:0 8px 20px #0008;animation:sticker 2.4s ease both}.bubble b{display:block;font-size:2.4rem}@keyframes sticker{0%{opacity:0;scale:.3}12%{opacity:1;scale:1.2}20%,85%{opacity:1;scale:1}100%{opacity:0;translate:0 -30px}}</style>');
function showSticker(id,k){const seat=rectOf(`[data-seat="${id}"]`),s=STICKERS[k];if(!seat||!s)return;const el=document.createElement('div');el.className='bubble';el.innerHTML=`<b>${s[0]}</b>${s[1]}`;el.style.left=Math.min(innerWidth-70,Math.max(70,seat.left+seat.width/2))+'px';el.style.top=Math.max(8,seat.top-20)+'px';document.body.appendChild(el);sound('pass');setTimeout(()=>el.remove(),2400)}
let seen={};
function checkStickers(s){const n=s.players.length;s.players.forEach((p,i)=>{const key=net+':'+i;if(i!==s.me&&seen[key]!==undefined&&p.sq>seen[key])showSticker((i-s.me+n)%n,p.st);seen[key]=p.sq})}
function sendSticker(k){document.getElementById('tray')?.remove();if(!game||Date.now()-lastSticker<2000)return;lastSticker=Date.now();showSticker(0,k);
 if(net)rpc('send_sticker',{r:net,k}).then(refresh,e=>console.warn(e));
 else{const bots=alivePlayers().filter(p=>!p.isHuman);const b=bots[Math.random()*bots.length|0];if(b)setTimeout(()=>showSticker(b.id,Math.random()*STICKERS.length|0),1100)}}
function toggleTray(){const old=document.getElementById('tray');if(old)return old.remove();const t=document.createElement('div');t.id='tray';t.innerHTML=STICKERS.map((s,i)=>`<button data-st="${i}"><b>${s[0]}</b>${s[1]}</button>`).join('');document.body.appendChild(t);t.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>sendSticker(+b.dataset.st))}
const renderNoSticker=renderGame,frameNoSticker=frame;
renderGame=()=>{renderNoSticker();const head=document.querySelector('.game-head')||document.getElementById('mute')?.parentElement;if(!head||!game||game.phase==='ended')return;const b=document.createElement('button');b.className='pill';b.textContent='💬';b.setAttribute('aria-label','استیکر');b.onclick=toggleTray;head.appendChild(b)};
frame=c=>{frameNoSticker(c);if(!c.includes('class="table"'))document.getElementById('tray')?.remove()};
// tap the spoon itself instead of the button
document.head.insertAdjacentHTML('beforeend','<style>#takeNow,#takeSpoon{display:none}.spoons.tap{cursor:pointer;touch-action:manipulation;gap:12px;padding:4px}.spoons.tap svg:not(.gone){width:36px;height:84px;animation:pick .7s ease-in-out infinite}@keyframes pick{50%{translate:0 -8px;filter:drop-shadow(0 0 10px var(--gold))}}.spoonhint{font-weight:700;color:var(--gold);margin-top:6px}</style>');
const renderNoTap=renderGame;
renderGame=()=>{renderNoTap();const btn=document.getElementById('takeSpoon')||document.getElementById('takeNow'),box=document.querySelector('.table .spoons');if(!btn||!box)return;
 box.classList.add('tap');box.setAttribute('role','button');box.setAttribute('aria-label','برداشتن قاشق');box.onpointerdown=()=>{box.onpointerdown=null;btn.click()};
 box.insertAdjacentHTML('afterend','<div class="spoonhint">👆 بزن رو قاشق!</div>')};
