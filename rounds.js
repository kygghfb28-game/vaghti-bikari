// ranking, winner, round table and round limit
const absSeat=p=>game?.abs?(p.id+game.abs.me)%game.abs.n:p.id;
function rankPlayers(a,b){return a.eliminated-b.eliminated||a.letters-b.letters||(b.pts??0)-(a.pts??0)||absSeat(a)-absSeat(b)}
winnerText=g=>{const w=[...g.players].sort(rankPlayers)[0];return w.isHuman?'تبریک! تو برنده شدی 🏆':`برنده بازی: ${escapeHtml(w.pname??w.name)}`};
document.head.insertAdjacentHTML('beforeend','<style>#roundfx{overflow:auto}.mini{margin-top:12px;font-size:.85rem}.mini div{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border-top:1px solid #ffffff22}.rounds{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.rounds .on{border-color:var(--gold);color:var(--gold);font-weight:800}</style>');
const roundNoTable=showRoundResult;
showRoundResult=p=>{roundNoTable(p);const panel=document.querySelector('#roundfx .panel');if(!panel||!game)return;
 panel.insertAdjacentHTML('beforeend','<div class="mini">'+[...game.players].sort(rankPlayers).map(x=>`<div><span>${escapeHtml(x.pname??x.name)}</span><span>${x.pts==null?'':fa(x.pts)+' امتیاز · '}${fa(x.letters)} حرف</span></div>`).join('')+'</div>')};
const lobbyNoRounds=lobbyPage;
lobbyPage=s=>{lobbyNoRounds(s);const go=document.getElementById('go')||document.getElementById('back');if(!go||s.rounds===undefined)return;
 const label=n=>n?fa(n)+' راند':'تا آخرین نفر';
 go.insertAdjacentHTML('beforebegin',`<div class="section"><b>تعداد راند: ${label(s.rounds)}</b>${s.host?`<div class="rounds">${[0,3,5,10].map(n=>`<button class="pill ${n===s.rounds?'on':''}" data-rounds="${n}">${label(n)}</button>`).join('')}</div>`:''}</div>`);
 document.querySelectorAll('[data-rounds]').forEach(b=>b.onclick=()=>rpc('set_rounds',{r:net,n:+b.dataset.rounds}).then(refresh,e=>console.warn(e)))};
