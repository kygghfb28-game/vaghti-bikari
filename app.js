
const app=document.getElementById('app');let net=null;
const SUITS=[{s:'♠',red:false},{s:'♥',red:true},{s:'♦',red:true},{s:'♣',red:false}];
const RANKS=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
const LETTERS=Array.from('قاشق');
let score=0,best=0,players=4,roomCode='',playerName='بازیکن',game=null,turnInterval=null,turnTimeout=null,botTimeout=null,spoonTimeouts=[],roundTimeout=null,selectedCard=-1;
try{const saved=JSON.parse(localStorage.getItem('vb-full-game')||'{}');score=saved.one?saved.score||0:Math.round((saved.score||0)/10);best=saved.one?saved.best||0:Math.round((saved.best||0)/10);playerName=saved.name||playerName}catch(e){}
let muted=false,audio=null;try{muted=localStorage.getItem('vb-mute')==='1'}catch(e){}
document.addEventListener('pointerdown',()=>{try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch(e){}});
const SOUNDS={pass:[[320,0,.06]],turn:[[660,0,.1],[880,.09,.14]],spoon:[[1500,0,.09],[2100,.05,.18]],lose:[[330,0,.18],[247,.17,.2],[165,.36,.35]],win:[[523,0,.14],[659,.13,.14],[784,.26,.14],[1047,.39,.4]]};
function sound(name){if(muted||!audio)return;SOUNDS[name].forEach(([f,at,len])=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+at;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len)})}
function buzz(p){if(!muted&&navigator.vibrate)navigator.vibrate(p)}
function rectOf(q){const el=document.querySelector(q);return el?el.getBoundingClientRect():null}
function fly(a,b,cls,text){if(!a||!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const el=document.createElement('div');el.className='fly '+cls;el.innerHTML=text||'';if(text)el.classList.add('spoons');document.body.appendChild(el);if(!el.animate){el.remove();return}const at=r=>`translate(${r.left+r.width/2-18}px,${r.top+r.height/2-24}px)`;el.animate([{transform:at(a)+' rotate(0deg)'},{transform:at(b)+' rotate(360deg)'}],{duration:420,easing:'ease-in-out'}).onfinish=()=>el.remove()}
function showRoundResult(p){const box=document.createElement('div');box.id='roundfx';const out=p.letters>=LETTERS.length;box.innerHTML=`<div class="panel"><div class="big">${out?'💥':p.isHuman?'😬':'🥄'}</div><div class="result">${p.isHuman?'تو قاشق نگرفتی!':escapeHtml(p.name)+' قاشق نگرفت!'}</div><div style="margin:14px 0">${LETTERS.map((l,i)=>`<span class="badgeletter ${i===p.letters-1?'new':''}">${i<p.letters?l:'·'}</span>`).join('')}</div><div class="note">${out?'کلمه کامل شد و از بازی حذف شد.':'تا چند لحظه دیگه ادامه می‌دیم…'}</div></div>`;document.body.appendChild(box)}
const THEMES={classic:'🃏 کلاسیک',cafe:'🫖 قهوه‌خونه',night:'🌙 شب',liquid:'💧 لیکویید'};let theme='classic';try{theme=localStorage.getItem('vb-theme')||theme}catch(e){}
function themeMarkup(){return `<div class="section"><b>طرح میز</b><div class="themes">${Object.entries(THEMES).map(([k,v])=>`<button data-t="${k}" class="${k===theme?'on':''}">${v}</button>`).join('')}</div></div>`}
function bindThemes(){document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{theme=b.dataset.t;try{localStorage.setItem('vb-theme',theme)}catch(e){}document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b))})}
const SPOON=gone=>`<svg class="${gone?'gone':''}" viewBox="0 0 24 60"><ellipse cx="12" cy="14" rx="10" ry="13"/><path d="M10 25h4l2 30q-4 7-8 0z"/></svg>`;
const SKIN='<circle cx="20" cy="22" r="8" fill="#f1c9a0"/><path d="M16 21h2M22 21h2" stroke="#222" stroke-width="1.6"/>';
const COURT={K:'<path d="M5 50q1-18 15-18t15 18z" fill="#9e2a2a"/>'+SKIN+'<path d="M13 24q7 15 14 0-7 5-14 0z" fill="#3a2417"/><path d="M11 15V3l5 5 4-7 4 7 5-5v12z" fill="#e8b12f"/>',
Q:'<path d="M9 34Q6 8 20 9t11 25z" fill="#1c7c80"/><path d="M5 50q1-17 15-17t15 17z" fill="#1c7c80"/>'+SKIN+'<path d="M17 26q3 2 6 0" stroke="#b3243b" fill="none"/><path d="M13 14l3-6 4 4 4-4 3 6z" fill="#e8b12f"/>',
J:'<path d="M5 50q1-18 15-18t15 18z" fill="#2b5c9e"/>'+SKIN+'<path d="M11 17q0-13 9-14t9 14z" fill="#8a8f98"/><path d="M11 17h18M34 6v44" stroke="#6b4a22" stroke-width="2"/><path d="M34 1l3 8h-6z" fill="#8a8f98"/>'};
let ui='modern';try{ui=localStorage.getItem('vb-ui')||ui}catch(e){}document.body.classList.toggle('modern',ui!=='simple');document.body.classList.toggle('glass',ui==='liquid');
const UIS={simple:'ساده',modern:'مدرن',liquid:'لیکویید'};
function uiMarkup(){return `<div class="section"><b>حالت UI</b><div class="themes">${Object.entries(UIS).map(([k,v])=>`<button data-u="${k}" class="${k===ui?'on':''}">${v}</button>`).join('')}</div></div>`}
function bindUi(){document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{ui=b.dataset.u;document.body.classList.toggle('modern',ui!=='simple');document.body.classList.toggle('glass',ui==='liquid');try{localStorage.setItem('vb-ui',ui)}catch(e){}document.querySelectorAll('[data-u]').forEach(x=>x.classList.toggle('on',x===b))})}
const fa=n=>Number(n).toLocaleString('fa-IR');
function save(){try{localStorage.setItem('vb-full-game',JSON.stringify({one:1,score,best,name:playerName}))}catch(e){}}
function frame(content){app.innerHTML=content;if(content.includes('class="table"'))document.body.dataset.theme=theme;else delete document.body.dataset.theme;app.classList.toggle('has-back',content.includes('class="back"'));window.scrollTo(0,0)}
function back(fn){const b=document.getElementById('back');if(b)b.onclick=fn}
function clearTimers(){clearInterval(turnInterval);clearTimeout(turnTimeout);clearTimeout(botTimeout);clearTimeout(roundTimeout);spoonTimeouts.forEach(clearTimeout);spoonTimeouts=[];document.getElementById('roundfx')?.remove()}
function menu(){
 clearTimers();game=null;
 frame(`<div class="row"><div style="display:flex;gap:5px"><button class="iconbtn" id="info">ℹ️</button><button class="iconbtn" id="settings">⚙️</button></div><div class="box score">⭐ امتیاز شما: ${fa(score)}</div></div>
 <div style="font-size:3rem;margin-top:20px">🎮</div><div class="logo">Mini Games</div><div class="box" style="font-size:1.1rem">⭐ بازی ( وقتی بیکاری ) ⭐</div>
 <div class="hero"><div style="font-size:5rem">🥄</div><b>قاشق</b><button class="primary" id="play">▶️ شروع بازی</button></div>
 ${[1,2,3].map(()=>'<div class="box row lock"><span>بازی بعدی<br><small>به‌زودی...</small></span><span>🔒</span></div>').join('')}
 <div class="row footer"><div class="box score">🏆 بهترین امتیاز: ${fa(best)}</div><button class="exit" id="exit">🚪 خروج</button></div>`);
 document.getElementById('play').onclick=modePage;document.getElementById('info').onclick=creatorsPage;document.getElementById('settings').onclick=settingsPage;
 document.getElementById('exit').onclick=()=>{frame('<div class="hero"><b>خروج از بازی</b><p class="muted">برای برگشت به بازی دکمه زیر را بزن.</p><button class="primary" id="again">بازگشت به منو</button></div>');document.getElementById('again').onclick=menu};
}
function modePage(){frame(`<div class="hero"><div style="font-size:3rem">🥄</div><b>بازی قاشق</b><div class="muted">حالت بازی را انتخاب کن</div></div><div class="choicegrid"><button class="choice" id="bot"><span>🤖</span><b>بازی با بات</b><small>بازی آفلاین</small></button><button class="choice" id="virtual"><span>🌐</span><b>بازی مجازی</b><small>ساخت یا ورود به اتاق</small></button></div><button class="back" id="back" aria-label="بازگشت"></button>`);
 document.getElementById('bot').onclick=botPage;document.getElementById('virtual').onclick=virtualPage;back(menu)}
function counterMarkup(){return `<div class="counter"><button id="minus">−</button><span class="count" id="count">${fa(players)}</span><button id="plus">+</button></div><div class="muted">۲ تا ۶ نفر (با احتساب خودت)</div>`}
function bindCounter(){document.getElementById('minus').onclick=()=>{players=Math.max(2,players-1);document.getElementById('count').textContent=fa(players)};document.getElementById('plus').onclick=()=>{players=Math.min(6,players+1);document.getElementById('count').textContent=fa(players)}}
function botPage(){frame(`<div class="hero"><div style="font-size:2.5rem">🤖</div><b>بازی با بات</b><div class="muted">تعداد بازیکنان را انتخاب کن</div></div><div class="section"><div style="font-weight:800">تعداد بازیکنان</div>${counterMarkup()}</div>${themeMarkup()}<button class="primary" id="start">شروع بازی</button><button class="back" id="back" aria-label="بازگشت"></button>`);
 bindCounter();bindThemes();document.getElementById('start').onclick=startGame;back(modePage)}
function virtualPage(){frame(`<div class="hero"><div style="font-size:2.5rem">🌐</div><b>بازی مجازی</b><div class="muted">ساخت اتاق یا ورود با کد</div></div><div class="section"><h2>ساخت اتاق</h2><div class="muted">تعداد بازیکنان اتاق</div>${counterMarkup()}${themeMarkup()}<button class="primary" id="create">ساخت اتاق</button><div id="created"></div></div><div class="section"><h2>ورود به اتاق</h2><div class="muted">کد اتاق را وارد کن</div><input class="field" id="joincode" maxlength="5" inputmode="numeric" placeholder="کد ۵ رقمی"><button class="primary" id="join">ورود به اتاق</button><div id="joinmsg" class="note"></div><div class="note">اتصال آنلاین در این نسخه فعال نیست.</div></div><button class="back" id="back" aria-label="بازگشت"></button>`);
 bindCounter();bindThemes();document.getElementById('create').onclick=()=>{roomCode=String(10000+Math.floor(Math.random()*90000));document.getElementById('created').innerHTML=`<div style="margin-top:14px;border-top:1px solid #2e5278;padding-top:12px"><div class="muted">کد اتاق شما</div><div class="roomcode">${roomCode}</div><div class="note">این کد نمایشی است و هنوز بازیکن دیگری نمی‌تواند متصل شود.</div><div class="muted">ظرفیت: ${fa(players)} نفر، طرح میز: ${THEMES[theme]}</div></div>`};
 document.getElementById('join').onclick=()=>{const v=document.getElementById('joincode').value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));document.getElementById('joinmsg').textContent=/^\d{5}$/.test(v)?'کد وارد شد؛ اتصال آنلاین در نسخه بعد فعال می‌شود.':'کد اتاق باید ۵ رقم باشد.'};back(modePage)}
function settingsPage(){frame(`<div class="hero"><b>تنظیمات</b></div><div class="section">نام بازیکن<br><input class="field" id="name" maxlength="14" value="${escapeHtml(playerName)}"><button class="primary" id="save">ذخیره</button></div>${uiMarkup()}<button class="back" id="back" aria-label="بازگشت"></button>`);bindUi();document.getElementById('save').onclick=()=>{playerName=document.getElementById('name').value.trim()||'بازیکن';save();menu()};back(menu)}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const RULES=[
'بازی با ۲ تا ۶ نفر و یک دسته ۵۲تایی ورق انجام می‌شود.',
'به هر بازیکن ۴ کارت داده می‌شود و تعداد قاشق‌ها همیشه یکی کمتر از تعداد بازیکنان است.',
'در هر نوبت، بازیکن یک کارت دریافت می‌کند و باید یکی از ۵ کارت خود را به نفر بعدی رد کند.',
'نوبت هر بازیکن ۵ ثانیه است. اگر در زمان تعیین‌شده کارتی انتخاب نکند، بازی به‌صورت خودکار یک کارت را برایش رد می‌کند.',
'بازیکنان باید تلاش کنند ۴ کارت هم‌عدد جمع کنند؛ مثلاً چهار کارت ۷.',
'هر بازیکنی که چهار کارت هم‌عدد داشته باشد، می‌تواند قاشق را بردارد. به‌محض برداشتن اولین قاشق، مرحله رقابت برای قاشق شروع می‌شود.',
'بقیه بازیکنان نیز باید سریع قاشق بردارند. چون قاشق‌ها یکی کمتر از بازیکنان است، یک نفر بدون قاشق می‌ماند.',
'بازیکنی که قاشق نگیرد یک حرف از کلمه «قاشق» دریافت می‌کند.',
'هر بازیکنی که تمام حروف «قاشق» را جمع کند از بازی حذف می‌شود.',
'پس از هر دور، کارت‌ها دوباره پخش می‌شوند. آخرین بازیکن باقی‌مانده برنده است.'
];
function creatorsPage(){frame(`<div class="hero"><div style="font-size:1.2rem">سازنده‌ها</div><b style="font-size:2.5rem;margin:10px 0 0">Claude و کیارش</b></div><button id="gamerules" style="margin-top:18px;padding:14px 22px">📖 قوانین بازی</button><button class="back" id="back" aria-label="بازگشت"></button>`);document.getElementById('gamerules').onclick=rulesGamesPage;back(menu)}
function rulesGamesPage(){frame(`<h1 style="margin:22px 0 28px">قوانین بازی‌ها</h1><div class="hero"><div style="font-size:2rem;font-weight:800;margin:8px 0 18px">قاشق 🥄</div><button class="primary" id="readspoon">خواندن قوانین</button></div>${[1,2].map(()=>'<div class="box row lock"><span>بازی بعدی<br><small>به‌زودی...</small></span><span>🔒</span></div>').join('')}<button class="back" id="back" aria-label="بازگشت"></button>`);document.getElementById('readspoon').onclick=rulesPage;back(creatorsPage)}
function rulesPage(){frame(`<h1 style="margin:22px 0 24px">قوانین بازی قاشق 🥄</h1><div class="section">${RULES.map((r,i)=>`<div class="rule">${fa(i+1)}. ${r}</div>`).join('')}</div><div class="muted">سازنده: کیارش</div><button class="back" id="back" aria-label="بازگشت"></button>`);back(rulesGamesPage)}
function shuffledDeck(){let d=[];for(const suit of SUITS)for(const rank of RANKS)d.push({rank,suit:suit.s,red:suit.red,id:rank+suit.s});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function startGame(){clearTimers();const n=players;game={players:[{id:0,name:playerName,isHuman:true,hand:[],letters:0,points:0,eliminated:false},...Array.from({length:n-1},(_,i)=>({id:i+1,name:['آراد','رها','پارسا','نیما','سارا'][i],isHuman:false,hand:[],letters:0,points:0,eliminated:false}))],round:1,deck:[],discard:[],spoons:[],activeIndex:0,pending:null,phase:'turn',deadline:0,log:[],roundStarter:null,spoonTaken:[],selected:-1,roundEnding:false};dealRound()}
function dealRound(){clearTimers();if(!game)return;const alive=game.players.filter(p=>!p.eliminated);if(alive.length<=1){endGame(alive[0]);return}
 game.deck=shuffledDeck();game.discard=[];alive.forEach(p=>{p.hand=[];for(let i=0;i<4;i++)p.hand.push(drawCard())});game.spoons=Array(alive.length-1).fill(false);game.activeIndex=0;game.pending=null;game.phase='turn';game.spoonTaken=[];game.roundEnding=false;game.latePenalty=false;game.seen=new Set();game.log.unshift(`دور ${fa(game.round)} شروع شد.`);setActiveTurn()}
function drawCard(){if(!game.deck.length){if(game.discard.length){game.deck=game.discard.splice(0);for(let i=game.deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[game.deck[i],game.deck[j]]=[game.deck[j],game.deck[i]]}}else game.deck=shuffledDeck()}return game.deck.pop()}
function alivePlayers(){return game.players.filter(p=>!p.eliminated)}
function currentPlayer(){return alivePlayers()[game.activeIndex]}
function hasFour(p){const counts={};for(const c of p.hand)counts[c.rank]=(counts[c.rank]||0)+1;return Object.keys(counts).some(k=>counts[k]>=4)}
function startTurnClock(ms=5000){clearInterval(turnInterval);clearTimeout(turnTimeout);game.deadline=Date.now()+ms;turnInterval=setInterval(()=>{const el=document.getElementById('timer');const fill=document.getElementById('timerfill');if(!el||!game)return;const left=Math.max(0,game.deadline-Date.now());el.textContent=(left/1000).toFixed(1)+' ثانیه';if(fill)fill.style.width=(left/5000*100)+'%';},100);turnTimeout=setTimeout(()=>{if(game&&game.phase==='turn'&&currentPlayer()?.isHuman)autoHumanPass()},ms)}
function setActiveTurn(){if(!game||game.phase!=='turn')return;const p=currentPlayer();if(!p){finishRound();return}
 if(game.activeIndex===0){if(game.pending){game.discard.push(game.pending);game.pending=null}p.hand.push(drawCard())}else if(game.pending){p.hand.push(game.pending);game.pending=null}else{p.hand.push(drawCard())}
 if(hasFour(p)){if(p.isHuman){game.log.unshift('چهار کارت هم‌عدد داری! قاشق را بردار.');renderGame();startTurnClock();return}else{renderGame();botTimeout=setTimeout(()=>{if(game&&game.phase==='turn')beginSpoonRace(p)},650);return}}
 if(p.isHuman){game.selected=-1;renderGame();startTurnClock();sound('turn')}else{renderGame();clearTimeout(botTimeout);botTimeout=setTimeout(()=>botPass(p),850+Math.random()*650);startTurnClock()}
}
function chooseBotCard(p){let counts={};p.hand.forEach(c=>counts[c.rank]=(counts[c.rank]||0)+1);let bestIndex=0,bestValue=Infinity;for(let i=0;i<p.hand.length;i++){const value=counts[p.hand[i].rank]+Math.random()*.25;if(value<bestValue){bestValue=value;bestIndex=i}}return bestIndex}
function passCard(p,index,automatic=false){if(!game||game.phase!=='turn'||p!==currentPlayer())return;clearInterval(turnInterval);clearTimeout(turnTimeout);clearTimeout(botTimeout);const card=p.hand.splice(index,1)[0];if(!card)return;const fromSeat=rectOf(`[data-seat="${p.id}"]`);sound('pass');
 const alive=alivePlayers();const last=game.activeIndex===alive.length-1;if(last){game.discard.push(card);game.pending=null;game.log.unshift(`${p.name} یک کارت را کنار گذاشت.`)}else{game.pending=card;game.log.unshift(`${p.name} کارت را رد کرد.`)}
 game.activeIndex=(game.activeIndex+1)%alive.length;game.selected=-1;
 const next=currentPlayer();if(!last&&next&&hasFour(next)){if(next.isHuman){game.log.unshift('چهار کارت هم‌عدد داری؛ قاشق را بردار!');setActiveTurn();return}else{setActiveTurn();return}}
 setActiveTurn();fly(fromSeat,rectOf(last?'.center-table':`[data-seat="${next.id}"]`),'card')
}
function botPass(p){if(!game||game.phase!=='turn'||p!==currentPlayer())return;if(hasFour(p)){beginSpoonRace(p);return}passCard(p,chooseBotCard(p),true)}
function autoHumanPass(){if(!game||game.phase!=='turn')return;const p=currentPlayer();if(!p?.isHuman)return;passCard(p,chooseBotCard(p),true);if(game&&game.phase==='turn'){game.log.unshift('زمان تمام شد؛ کارت به‌صورت خودکار رد شد.');renderGame()}}
function beginSpoonRace(starter){if(!game||game.phase!=='turn')return;clearInterval(turnInterval);clearTimeout(turnTimeout);clearTimeout(botTimeout);game.phase='spoons';game.roundStarter=starter.id;game.spoonTaken=[];game.log.unshift(`${starter.name} قاشق را برداشت!`);buzz([120,60,120]);takeSpoon(starter);renderGame();
 const alive=alivePlayers();alive.filter(p=>!p.isHuman&&p.id!==starter.id).forEach(p=>{const t=setTimeout(()=>{if(game&&game.phase==='spoons'&&!p.eliminated)takeSpoon(p)},450+Math.random()*1250);spoonTimeouts.push(t)});
 roundTimeout=setTimeout(()=>finishRound(),5200)}
function takeSpoon(p){
 if(!game||game.phase!=='spoons'||p.eliminated||game.spoonTaken.includes(p.id))return false;
 const free=game.spoons.findIndex(x=>!x);
 if(free<0){
   if(p.isHuman&&!game.latePenalty){game.latePenalty=true;score-=1;save();game.log.unshift('قاشقی باقی نمانده بود؛ ۱ امتیاز جریمه شدی.');renderGame()}
   return false;
 }
 game.spoons[free]=true;game.spoonTaken.push(p.id);
 if(p.isHuman){
   if(hasFour(p)){score+=1;game.log.unshift('قاشق را درست گرفتی؛ ۱ امتیاز مثبت!')}
      best=Math.max(best,score);save();
 }
 game.log.unshift(`${p.name} قاشق گرفت.`);const fromSpoons=rectOf('.spoons');renderGame();fly(fromSpoons,rectOf(`[data-seat="${p.id}"]`),'',SPOON(false));sound('spoon');
 if(game.spoonTaken.length>=game.spoons.length){clearTimeout(roundTimeout);roundTimeout=setTimeout(()=>finishRound(),450)}
 return true;
}
function finishRound(){if(!game||game.phase!=='spoons'||game.roundEnding)return;game.roundEnding=true;clearTimeout(roundTimeout);spoonTimeouts.forEach(clearTimeout);const missed=alivePlayers().find(p=>!game.spoonTaken.includes(p.id));if(missed){missed.letters=Math.min(LETTERS.length,missed.letters+1);game.log.unshift(`${missed.name} قاشق نگرفت و حرف ${LETTERS[missed.letters-1]} را گرفت.`)}
 game.phase='roundEnd';renderGame();if(missed){showRoundResult(missed);if(missed.isHuman){sound('lose');buzz(350)}}game.next=()=>{if(!game)return;if(missed&&missed.letters>=LETTERS.length){missed.eliminated=true;game.log.unshift(`${missed.name} از بازی حذف شد.`)}const alive=alivePlayers();if(alive.length<=1){endGame(alive[0]);return}game.round++;dealRound()};roundTimeout=setTimeout(game.next,3000)}
function endGame(winner){clearTimers();if(winner?.isHuman){score+=3;best=Math.max(best,score);save()}game.phase='ended';renderGame();sound(winner?.isHuman?'win':'lose');const b=document.getElementById('againGame');if(b)b.onclick=()=>{game=null;botPage()};const m=document.getElementById('mainMenu');if(m)m.onclick=menu}
function cardHTML(c,i,selected){const isNew=!game.seen.has(c.id),order=isNew?game.fresh++:0;game.seen.add(c.id);const four=game.players[0].hand.filter(x=>x.rank===c.rank).length>=4;return `<button style="animation-delay:${order*90}ms" class="playcard ${isNew?'deal':''} ${four?'four':''} ${c.red?'red':''} ${selected?'selected':''}" data-card="${i}" aria-label="کارت ${c.rank}${c.suit}"><b>${c.rank}<br>${c.suit}</b><em>${COURT[c.rank]?'<svg viewBox="0 0 40 50" width="36" height="46">'+COURT[c.rank]+'</svg>':c.suit}</em><u>${c.rank}<br>${c.suit}</u></button>`}
function renderGame(){if(!game)return;const scrollPos=window.scrollY;const alive=alivePlayers(),p=currentPlayer(),human=game.players[0],isHumanTurn=game.phase==='turn'&&p?.isHuman,canSpoon=game.phase==='spoons'&&!human.eliminated&&!game.spoonTaken.includes(0)&&game.spoons.some(x=>!x);
 let status=game.phase==='turn'?(p?.isHuman?'نوبت توست؛ یک کارت برای رد کردن انتخاب کن.':`نوبت ${p?.name||'بات'} است.`):game.phase==='spoons'?'قاشق‌ها را سریع بردار!':game.phase==='roundEnd'?'پایان این دور!':'بازی تمام شد.';
 const seats=game.players.map(pl=>`<div data-seat="${pl.id}" class="seat ${p&&pl.id===p.id&&game.phase==='turn'?'active':''} ${pl.eliminated?'out':''}"><div class="name">${pl.isHuman?'⭐ ':net?'👤 ':'🤖 '}${escapeHtml(pl.name)}</div><div class="status">${pl.eliminated?'حذف شده':pl.isHuman?'بازیکن تو':`۴ کارت در دست`}</div><div class="minis">${pl.eliminated||pl.isHuman?'':'<i></i>'.repeat(4)}</div><div>${Array.from({length:LETTERS.length},(_,i)=>`<span class="badgeletter">${pl.letters>i?LETTERS[i]:'·'}</span>`).join('')}</div></div>`).join('');
 game.fresh=0;let hand=human.eliminated?'<span class="muted">از بازی حذف شده‌ای.</span>':human.hand.map((c,i)=>cardHTML(c,i,game.selected===i)).join('');
 frame(`<div class="game-head"><span class="pill">دور ${fa(game.round)}</span><span class="pill">⭐ ${fa(score)} امتیاز</span><span class="pill">بازیکنان: ${fa(alive.length)}</span><button class="pill" id="mute" aria-label="صدا">${muted?'🔇':'🔊'}</button></div>
 <div class="table"><div class="seats">${seats}</div><div class="center-table"><div class="muted">قاشق‌های وسط میز</div><div class="spoons">${game.spoons.map(SPOON).join('')}</div><div class="turnmsg">${status}</div></div></div>
 <div class="section hand-wrap"><div class="row"><b>کارت‌های تو</b><span class="timertext" id="timer">${game.phase==='turn'?'۵.۰ ثانیه':'—'}</span></div><div class="timerbar"><div class="timerfill" id="timerfill" style="width:${game.phase==='turn'?'100':'0'}%"></div></div><div class="hand">${hand||'<span class="muted">کارت‌ها پس از شروع دور پخش می‌شوند.</span>'}</div>
 ${isHumanTurn?`<button class="primary" id="pass" ${game.selected<0?'disabled':''}>رد کردن کارت انتخاب‌شده</button>`:game.phase==='turn'?'<div class="muted">منتظر نوبت بعدی بمان…</div>':''}
 ${game.phase==='turn'&&hasFour(human)?'<button class="spoon-btn ready" id="takeNow">🥄 چهار کارت هم‌عدد دارم؛ قاشق!</button>':''}
 ${game.phase==='spoons'&&!human.eliminated&&!game.spoonTaken.includes(0)?`<button class="spoon-btn ${canSpoon?'ready':''}" id="takeSpoon">🥄 تلاش برای برداشتن قاشق</button><div class="note">اگر دیر برسی و قاشقی نمانده باشد، ۱ امتیاز جریمه می‌شوی.</div>`:''}
 ${game.phase==='roundEnd'?`<div class="result">این دور تمام شد</div><div class="note">دور بعدی تا چند لحظه دیگر شروع می‌شود…</div>`:''}
 ${game.phase==='ended'?`<div class="result">${winnerText(game)}</div><button class="primary" id="againGame">بازی دوباره</button><button class="secondary" id="mainMenu">منوی اصلی</button>`:''}
 </div><div class="section"><b>گزارش بازی</b><div class="log">${game.log.slice(0,8).map(x=>`• ${escapeHtml(x)}`).join('<br>')}</div></div>
 <div class="muted">قاشق | سازنده: کیارش</div><button class="back" id="back" aria-label="بازگشت"></button>`);
 window.scrollTo(0,scrollPos);
 document.querySelectorAll('[data-card]').forEach(el=>el.onclick=()=>{if(!isHumanTurn)return;game.selected=Number(el.dataset.card);document.querySelectorAll('[data-card]').forEach(card=>card.classList.toggle('selected',Number(card.dataset.card)===game.selected));const passButton=document.getElementById('pass');if(passButton)passButton.disabled=false;});
 document.getElementById('mute').onclick=e=>{muted=!muted;e.currentTarget.textContent=muted?'🔇':'🔊';try{localStorage.setItem('vb-mute',muted?'1':'0')}catch(x){}};
 const pass=document.getElementById('pass');if(pass)pass.onclick=()=>passCard(human,game.selected);
 const takeNow=document.getElementById('takeNow');if(takeNow)takeNow.onclick=()=>beginSpoonRace(human);
 const take=document.getElementById('takeSpoon');if(take)take.onclick=()=>{takeSpoon(human);if(game.spoonTaken.length>=game.spoons.length)finishRound()};
 back(askExit);
}
function askExit(){if(!game||game.phase==='ended'){clearTimers();game=null;modePage();return}
 const left=Math.max(500,game.deadline-Date.now());clearInterval(turnInterval);[turnTimeout,botTimeout,roundTimeout,...spoonTimeouts].forEach(clearTimeout);spoonTimeouts=[];
 const box=document.createElement('div');box.id='exitfx';box.innerHTML='<div class="section"><div class="result">از بازی خارج می‌شی؟</div><p class="note">این دست ذخیره نمی‌شه.</p><button class="primary" id="stay">ادامه بازی</button><button class="secondary" id="leave">آره، خارج شو</button></div>';document.body.appendChild(box);
 document.getElementById('leave').onclick=()=>{box.remove();clearTimers();game=null;modePage()};
 document.getElementById('stay').onclick=()=>{box.remove();resume(left)}}
function resume(left){if(game.phase==='turn'){const p=currentPlayer();startTurnClock(left);if(!p.isHuman)botTimeout=setTimeout(()=>botPass(p),900)}
 else if(game.phase==='spoons'){alivePlayers().filter(p=>!p.isHuman&&!game.spoonTaken.includes(p.id)).forEach(p=>spoonTimeouts.push(setTimeout(()=>takeSpoon(p),600+Math.random()*1000)));roundTimeout=setTimeout(finishRound,game.spoonTaken.length>=game.spoons.length?450:4000)}
 else if(game.phase==='roundEnd')roundTimeout=setTimeout(game.next,1500)}
function winnerText(g){const w=g.players.find(x=>x.id===g.players.filter(y=>!y.eliminated)[0]?.id);return w?.isHuman?'تبریک! تو برنده شدی 🏆':`برنده بازی: ${escapeHtml(w?.name||'')}`}
menu();
const baseFrame=frame,baseRender=renderGame,baseEnd=endGame;let lastRound=0,lastPhase='';
frame=c=>{baseFrame(c);app.classList.remove('enter');if(!c.includes('class="table"')){lastRound=0;lastPhase='';void app.offsetWidth;app.classList.add('enter')}};
renderGame=()=>{baseRender();const t=document.querySelector('.table');if(!t)return;t.classList.toggle('race',game.phase==='spoons');if(game.phase==='spoons'&&lastPhase!=='spoons')t.classList.add('shake');if(game.round!==lastRound)t.classList.add('newround');lastRound=game.round;lastPhase=game.phase};
endGame=w=>{baseEnd(w);if(!w?.isHuman)return;for(let i=0;i<60;i++){const e=document.createElement('i');e.className='confetti';e.style.cssText=`left:${Math.random()*100}%;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),3800)}};
const enterFrame=frame;let wasTable=false,goingBack=false,first=true;
document.addEventListener('click',e=>{goingBack=!!e.target.closest('.back,#leave,#mainMenu')},true);
frame=c=>{const table=c.includes('class="table"'),changed=!(table&&wasTable);wasTable=table;enterFrame(c);app.classList.remove('liquid-in');if(!changed||first||ui!=='liquid'){first=false;return}
app.classList.remove('enter');void app.offsetWidth;app.classList.add('liquid-in');document.querySelector('.liquid')?.remove();const g=document.createElement('div');g.className='liquid'+(goingBack?' rev':'');document.body.appendChild(g);setTimeout(()=>g.remove(),900)};
menu();
