// final scoreboard
document.head.insertAdjacentHTML('beforeend','<style>.board{width:100%;margin:10px 0;border-radius:18px;background:#0b1830cc;border:1px solid #ffffff33;padding:8px}.board h3{margin:4px 0 8px;text-align:center}.board div{display:flex;gap:8px;padding:8px;border-radius:12px}.board span{flex:1;text-align:right}.board .me{background:#ffffff1f}.board .win{color:var(--gold);font-weight:800}</style>');
const renderNoBoard=renderGame;
renderGame=()=>{renderNoBoard();const res=document.querySelector('.result');if(!game||game.phase!=='ended'||!res||document.querySelector('.board'))return;
 const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
 const list=[...game.players].sort((a,b)=>a.eliminated-b.eliminated||(b.pts??0)-(a.pts??0)||a.letters-b.letters);
 res.insertAdjacentHTML('afterend','<div class="board"><h3>🏆 جدول امتیازها</h3>'+list.map((p,i)=>`<div class="${p.isHuman?'me':''} ${p.eliminated?'':'win'}"><b>${['🥇','🥈','🥉'][i]||fa(i+1)}</b><span>${esc(p.pname??p.name)}${p.isHuman?' (تو)':''}</span><small>${p.pts==null?'':fa(p.pts)+' امتیاز · '}${fa(p.letters)} حرف</small></div>`).join('')+'</div>')};
