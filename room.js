const local={passCard,beginSpoonRace,takeSpoon,finishRound,askExit,menu,modePage};
function note(t){const el=document.getElementById('joinmsg');if(el)el.textContent=t}
function leaveNet(tellServer){if(!net)return;const id=net;net=null;unwatch();try{sessionStorage.removeItem('vb-room')}catch(e){}if(tellServer)rpc('leave_room',{r:id}).catch(()=>{});
 try{theme=localStorage.getItem('vb-theme')||'classic';score=(v=>v.one?v.score||0:Math.round((v.score||0)/10))(JSON.parse(localStorage.getItem('vb-full-game')||'{}'))}catch(e){}}
async function enter(make){note('در حال اتصال…');try{await signIn();net=await make();try{sessionStorage.setItem('vb-room',net)}catch(e){}watch(net)}catch(e){note(e.message||'اتصال برقرار نشد.')}}
menu=()=>{leaveNet(true);local.menu()};
modePage=()=>{leaveNet(true);local.modePage()};
virtualPage=()=>{leaveNet(true);const invite=new URLSearchParams(location.search).get('room')||'';
 frame(`<div class="hero"><b>بازی آنلاین</b><input class="field" id="nick" maxlength="14" value="${escapeHtml(playerName)}" aria-label="نام تو"></div><div class="section"><h2>ساخت اتاق</h2>${counterMarkup()}${themeMarkup()}<button class="primary" id="create">ساخت اتاق</button></div><div class="section"><h2>ورود به اتاق</h2><input class="field" id="joincode" maxlength="5" inputmode="numeric" placeholder="کد ۵ رقمی" value="${escapeHtml(invite)}"><button class="primary" id="join">ورود</button><div id="joinmsg" class="note"></div></div><button class="back" id="back" aria-label="بازگشت"></button>`);
 bindCounter();bindThemes();const nick=()=>{playerName=document.getElementById('nick').value.trim()||'بازیکن';save();return playerName};
 document.getElementById('create').onclick=()=>{const n=nick();enter(()=>rpc('create_room',{p_name:n,p_max:players,p_theme:theme}))};
 document.getElementById('join').onclick=()=>{const n=nick(),code=document.getElementById('joincode').value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));enter(()=>rpc('join_room',{p_code:code,p_name:n}))};
 back(modePage)};
function lobbyPage(s){if(game)clearTimers();theme=s.theme;game=null;const link=location.origin+location.pathname+'?room='+s.code;
 frame(`<div class="hero"><div class="muted">کد اتاق</div><div class="roomcode">${s.code}</div><button class="secondary" id="copy">کپی لینک دعوت</button><div class="muted">طرح میز: ${THEMES[s.theme]}</div></div><div class="section"><b>بازیکنان (${fa(s.players.length)} از ${fa(s.max)})</b>${s.players.map(p=>`<div class="rule">${p.online?'🟢':'⚪'} ${escapeHtml(p.name)}</div>`).join('')}</div>${s.host?`<button class="primary" id="go" ${s.players.length<2?'disabled':''}>شروع بازی</button>`:'<div class="muted">منتظر شروع سازنده میز…</div>'}<button class="back" id="back" aria-label="بازگشت"></button>`);
 document.getElementById('copy').onclick=e=>{const b=e.currentTarget;navigator.clipboard?.writeText(link).then(()=>b.textContent='کپی شد ✓',()=>b.textContent=link)};
 const go=document.getElementById('go');if(go)go.onclick=()=>rpc('start_game',{r:net}).then(refresh,e=>alert(e.message));back(modePage)}
if(new URLSearchParams(location.search).get('room'))virtualPage();
// after a refresh, go straight back to the room this tab was in
let savedRoom=null;try{savedRoom=sessionStorage.getItem('vb-room')}catch(e){}
if(savedRoom){virtualPage();enter(async()=>{try{await rpc('get_state',{r:savedRoom})}catch(e){if(e.code==='P0001')sessionStorage.removeItem('vb-room');throw e}return savedRoom})}
