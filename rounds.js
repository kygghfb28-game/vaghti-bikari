// ranking, winner, round table and round limit
const absSeat=p=>game?.abs?(p.id+game.abs.me)%game.abs.n:p.id;
function rankPlayers(a,b){return a.eliminated-b.eliminated||a.letters-b.letters||(b.pts??0)-(a.pts??0)||absSeat(a)-absSeat(b)}
winnerText=g=>{const w=[...g.players].sort(rankPlayers)[0];return w.isHuman?'تبریک! تو برنده شدی 🏆':`برنده بازی: ${escapeHtml(w.pname??w.name)}`};
document.head.insertAdjacentHTML('beforeend','<style>#roundfx{overflow:auto}.mini{margin-top:12px;font-size:.85rem}.mini div{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border-top:1px solid #ffffff22}.rounds{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.rounds .on{border-color:var(--gold);color:var(--gold);font-weight:800}</style>');
const roundNoTable=showRoundResult;
showRoundResult=p=>{roundNoTable(p);const panel=document.querySelector('#roundfx .panel');if(!panel||!game)return;
 panel.insertAdjacentHTML('beforeend','<div class="mini">'+[...game.players].sort(rankPlayers).map(x=>`<div><span>${escapeHtml(x.pname??x.name)}</span><span>${x.pts==null?'':fa(x.pts)+' امتیاز | '}${fa(x.letters)} حرف</span></div>`).join('')+'</div>')};
// online: does not depend on get_state returning "rounds"
let roundsSent=null,roundsNow=0;
const sendRounds=n=>rpc('set_rounds',{r:net,n});
const lobbyNoRounds=lobbyPage;
lobbyPage=s=>{lobbyNoRounds(s);const at=document.getElementById('go')||document.getElementById('back');if(!at)return;
 if(s.host&&roundsSent!==net){roundsSent=net;roundsNow=s.rounds??botRounds;
  if(s.rounds!==botRounds){roundsNow=botRounds;sendRounds(botRounds).then(refresh,e=>alert(e.message))}}
 else if(s.rounds!==undefined)roundsNow=s.rounds;
 if(!s.host&&s.rounds===undefined)return;
 const d=document.createElement('div');at.before(d);
 const draw=()=>{d.innerHTML=roundsBox(roundsNow,s.host);if(s.host)bindRounds(roundsNow,v=>sendRounds(v).then(()=>{roundsNow=v;saveRounds(v);setTimeout(draw);refresh()},e=>alert(e.message)))};draw()};
const virtualNoRounds=virtualPage;virtualPage=()=>{virtualNoRounds();const make=document.getElementById('create');if(make)roundsPicker(make)};
//RB
let botRounds=0;try{botRounds=+localStorage.getItem('vb-rounds')||0}catch(e){}
const roundsBox=(n,edit)=>`<div class="section"><b>تعداد دور: ${n?fa(n):'تا آخرین نفر'}</b>${edit?`<div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><button class="pill" id="rm">−</button><input class="field" id="rn" inputmode="numeric" maxlength="3" placeholder="عدد" value="${n||''}" style="width:90px;text-align:center"><button class="pill" id="rp">+</button></div><button class="pill" id="r0">تا آخرین نفر</button>`:''}</div>`;
function bindRounds(n,set){const i=document.getElementById('rn');if(!i)return;const go=v=>set(Math.max(0,Math.min(999,v||0)));
 i.onchange=()=>go(parseInt(i.value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),10));
 document.getElementById('rm').onclick=()=>go(Math.max(1,n-1));document.getElementById('rp').onclick=()=>go(n+1);document.getElementById('r0').onclick=()=>go(0)}
function saveRounds(v){botRounds=v;try{localStorage.setItem('vb-rounds',v)}catch(e){}}
function roundsPicker(before){const d=document.createElement('div');before.before(d);
 const draw=()=>{d.innerHTML=roundsBox(botRounds,true);bindRounds(botRounds,v=>{saveRounds(v);setTimeout(draw)})};draw()}
const botPageNoRounds=botPage;botPage=()=>{botPageNoRounds();const start=document.getElementById('start');if(start)roundsPicker(start)};
const dealNoLimit=dealRound;dealRound=()=>{if((typeof net==='undefined'||!net)&&game&&botRounds&&game.round>botRounds){game.round--;
  endGame(game.players.filter(p=>!p.eliminated).sort((a,b)=>a.letters-b.letters||a.id-b.id)[0]);return}dealNoLimit()};
//RE

// liquid table online: the database may only know the first three themes
let wantTheme=null;
const virtualNoTheme=virtualPage;virtualPage=()=>{virtualNoTheme();document.getElementById('create')?.addEventListener('click',()=>{wantTheme=theme})};
const lobbyNoTheme=lobbyPage;lobbyPage=s=>{lobbyNoTheme(s);if(wantTheme!=='liquid'||!s.host)return;wantTheme=null;
 if(s.theme!=='liquid')rpc('set_theme',{r:net,t:'liquid'}).then(refresh,e=>alert(e.message))};
