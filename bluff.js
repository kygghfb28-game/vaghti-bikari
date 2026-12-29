// online bluff: the server decides who holds it and who got fooled
(()=>{
let b=null,note='',last='';
const state=onState;onState=s=>{b=s.bluff||null;const l=s.log&&s.log[0]||'';
 if(l!==last){last=l;if(l.includes('بلوف')){note=l;setTimeout(()=>{if(note===l){note='';if(game)renderGame()}},2500)}}state(s)};
const base=renderGame;renderGame=()=>{base();const sp=document.querySelector('.spoons');
 if(!net||!b||!sp||!game||game.phase!=='turn'||document.getElementById('bluff'))return;
 const id=net,box=document.createElement('div');box.style.textAlign='center';
 if(!game.players[0].eliminated){
  const k=document.createElement('button');k.id='bluff';k.className='pill';k.textContent='🤫 بلوف';k.disabled=!b.can;k.style.opacity=b.can?1:.35;
  k.onclick=()=>{k.disabled=true;rpc('bluff',{r:id}).then(refresh,()=>{})};box.appendChild(k);
  if(b.bait){const t=document.createElement('button');t.id='bait';t.className='spoon-btn ready';t.textContent='🥄 تلاش برای برداشتن قاشق';
   t.onclick=()=>{t.remove();b.bait=false;rpc('fall',{r:id}).then(refresh,()=>{})};box.appendChild(t)}}
 if(note){const n=document.createElement('div');n.className='note';n.textContent=note;box.appendChild(n)}
 sp.after(box)};
})();

// bluff: enabled now and then for one random player; grabbing a bluff costs points, the round goes on
(()=>{
let holder=null,bait=null,timer=null,note='',owner=null;
const live=()=>!net&&game&&game.phase==='turn';
const reset=()=>{clearTimeout(timer);holder=bait=null;note=''};
function say(t){note=t;game.log.unshift(t);renderGame();setTimeout(()=>{if(note===t){note='';if(game)renderGame()}},1800)}
function penalty(p){p.points=(p.points||0)-1;if(p.isHuman){score-=1;save()}say(p.name+' گول بلوف خورد؛ ۱ امتیاز منفی!')}
function bluff(by){
  holder=null;
  if(by.isHuman){
    renderGame();const g=game;
    timer=setTimeout(()=>{if(game!==g||!live())return;const bots=alivePlayers().filter(p=>!p.isHuman);
      if(bots.length&&Math.random()<.4)penalty(bots[Math.random()*bots.length|0]);else say('کسی گول نخورد 😅')},900);
  }else{bait=by;renderGame();timer=setTimeout(()=>{bait=null;if(game)renderGame()},2000)}
}
const base=renderGame;
renderGame=()=>{
  base();const spoons=document.querySelector('.spoons');if(!spoons||!live())return;
  const me=game.players[0],box=document.createElement('div');box.style.textAlign='center';
  if(!me.eliminated){
    const b=document.createElement('button');b.id='bluff';b.className='pill';b.textContent='🤫 بلوف';
    b.disabled=holder!==me;b.style.opacity=holder===me?1:.35;b.onclick=()=>{if(holder===me)bluff(me)};box.appendChild(b);
    if(bait){const t=document.createElement('button');t.id='bait';t.className='spoon-btn ready';t.textContent='🥄 تلاش برای برداشتن قاشق';
      t.onclick=()=>{bait=null;clearTimeout(timer);penalty(me)};box.appendChild(t)}
  }
  if(note){const n=document.createElement('div');n.className='note';n.textContent=note;box.appendChild(n)}
  spoons.after(box);
};
// every 3 full card rotations each player gets a 50% chance at the bluff
let passes=0,queue=[];
function turnOn(p){
  holder=p;renderGame();const g=game;
  timer=setTimeout(()=>{if(holder!==p||game!==g||!live())return;if(p.isHuman){holder=null;renderGame()}else bluff(p)},p.isHuman?4000:700);
}
const basePass=passCard;
passCard=(p,...rest)=>{
  const ok=live()&&p===currentPlayer();basePass(p,...rest);
  if(!ok||!game)return;
  if(owner!==game.players){owner=game.players;passes=0;queue=[];reset()}
  if(++passes>=3*alivePlayers().length){passes=0;queue=alivePlayers().filter(()=>Math.random()<.5)}
};
setInterval(()=>{
  if(!live()){reset();return}
  if(holder||bait||!queue.length)return;
  const p=queue.shift();if(!p.eliminated)turnOn(p);
},500);
})();
