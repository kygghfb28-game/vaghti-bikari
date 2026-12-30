const act=(name,args)=>{const done=()=>{signature='';refresh()};return rpc(name,{r:net,...args}).then(done,e=>{console.warn(e);done()})};
const toCard=t=>({rank:t.slice(0,-1),suit:t.slice(-1),red:'♥♦'.includes(t.slice(-1)),id:t});
passCard=(p,i)=>{if(!net)return local.passCard(p,i);const c=p.hand[i];if(c){sound('pass');p.hand.splice(i,1);game.selected=-1;renderGame();act('play_card',{card:c.id})}};
beginSpoonRace=p=>net?act('grab_spoon'):local.beginSpoonRace(p);
takeSpoon=p=>net?act('grab_spoon'):local.takeSpoon(p);
finishRound=()=>{if(!net)local.finishRound()};
askExit=()=>{if(!net)return local.askExit();const box=document.createElement('div');box.id='exitfx';box.innerHTML='<div class="section"><div class="result">از بازی خارج می‌شی؟</div><button class="primary" id="stay">ادامه بازی</button><button class="secondary" id="leave">آره، خارج شو</button></div>';document.body.appendChild(box);document.getElementById('stay').onclick=()=>box.remove();document.getElementById('leave').onclick=()=>{box.remove();clearTimers();game=null;modePage()}};
function onState(s){theme=s.theme;const old=game,n=s.players.length,rot=i=>i==null?null:(i-s.me+n)%n,order=s.players.map((_,k)=>s.players[(k+s.me)%n]);
 const g={players:order.map((p,i)=>({id:i,name:(p.online?'':'⚪ ')+p.name+' ('+fa(p.score)+')',isHuman:i===0,hand:i===0?(s.hand||[]).map(toCard):[],letters:p.letters,eliminated:p.out,pts:p.score,pname:order[i].name})),
  phase:s.phase,round:s.round,log:s.log,spoonTaken:s.taken.map(rot),spoons:Array.from({length:s.spoons},(_,i)=>i<s.taken.length)};
 g.abs={me:s.me,n};g.activeIndex=Math.max(0,g.players.filter(p=>!p.eliminated).findIndex(p=>p.id===rot(s.turn)));
 if(!old||old.round!==g.round||old.phase==='ended'){clearTimers();g.seen=new Set();g.selected=-1}else{clearInterval(turnInterval);g.seen=old.seen;g.selected=old.phase===g.phase&&old.activeIndex===g.activeIndex?old.selected:-1}
 keepScore(s.players[s.me].score);score=s.players[s.me].score;game=g;game.deadline=Date.now()+s.left;renderGame();checkStickers(s);
 const mine=g.phase==='turn'&&rot(s.turn)===0;
 if(g.phase==='turn'){turnInterval=setInterval(()=>{if(!game)return;const l=Math.max(0,game.deadline-Date.now()),t=document.getElementById('timer'),f=document.getElementById('timerfill');if(t)t.textContent=(l/1000).toFixed(1)+' ثانیه';if(f)f.style.width=l/50+'%';if(!l)refresh()},200);if(mine&&old?.activeIndex!==g.activeIndex)sound('turn')}
 if(g.phase==='spoons'&&old?.phase!=='spoons'){buzz([120,60,120]);sound('spoon')}
 if(g.phase==='roundEnd'&&old?.phase!=='roundEnd'&&s.missed!=null){showRoundResult(g.players[rot(s.missed)]);if(rot(s.missed)===0){sound('lose');buzz(350)}}
 if(g.phase==='ended'){clearInterval(turnInterval);sound([...g.players].sort(rankPlayers)[0].isHuman?'win':'lose');const again=document.getElementById('againGame');again.textContent='یه دست دیگه';again.onclick=()=>{again.disabled=true;act('rematch')};document.getElementById('mainMenu').onclick=menu}}

// امتیاز اتاق آنلاین به امتیاز کل اضافه می‌شود (فقط تغییر آن، نه هر بار کلش)
function keepScore(now){try{
 const seen=JSON.parse(localStorage.getItem('vb-net-score')||'{}'),d=now-(seen[net]||0);if(!d)return;
 const v=JSON.parse(localStorage.getItem('vb-full-game')||'{}');
 const old=v.one?v.score||0:Math.round((v.score||0)/10),top=v.one?v.best||0:Math.round((v.best||0)/10);
 best=Math.max(top,old+d);
 localStorage.setItem('vb-full-game',JSON.stringify({one:1,score:old+d,best,name:v.name||playerName}));
 seen[net]=now;localStorage.setItem('vb-net-score',JSON.stringify(seen))
}catch(e){console.error(e)}}
