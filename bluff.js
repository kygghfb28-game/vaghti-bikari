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
