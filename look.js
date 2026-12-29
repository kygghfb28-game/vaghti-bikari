// avatars, profile, round table, card animation, winner party
const EMOJIS=['😎','😂','🤠','🥷','🦊','🐼','🐯','👻'];
const okAv=a=>typeof a==='string'&&(EMOJIS.includes(a)||/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(a));
let myAv='😎';try{const a=localStorage.getItem('vb-av');if(okAv(a))myAv=a}catch(e){}
let avs=[],avKey='',avSent='';
const avHtml=a=>okAv(a)?(a.startsWith('data:')?`<img class="av" src="${a}" alt="">`:`<span class="av">${a}</span>`):'<span class="av">🙂</span>';
function syncAvatars(s){if(!net||!s.players[s.me])return;
 const id=net,mine=id+myAv;if(avSent!==mine){avSent=mine;rpc('set_avatar',{r:id,a:myAv}).then(pullAvatars,()=>{avSent=''})}
 if(avKey!==id+s.players.length){avKey=id+s.players.length;pullAvatars()}}
// does not depend on get_state: ask for the avatars directly
function pullAvatars(){const id=net;if(!id)return;rpc('get_avatars',{r:id}).then(l=>{if(net!==id||JSON.stringify(l)===JSON.stringify(avs))return;avs=l;signature='';refresh()},()=>{})}
setInterval(pullAvatars,5000);
function profile(){const box=document.createElement('div');box.id='prof';
 box.innerHTML=`<div class="panel"><b>پروفایل من</b><div id="pnow">${avHtml(myAv)}</div><div class="emos">${EMOJIS.map(e=>`<button data-e="${e}">${e}</button>`).join('')}</div><label class="secondary gal">🖼 انتخاب از گالری<input type="file" accept="image/*" hidden></label><div class="note">عکست رو هم‌بازی‌های اتاق می‌بینن.</div><button class="primary" id="pok">تأیید</button></div>`;
 document.body.appendChild(box);
 const set=a=>{myAv=a;try{localStorage.setItem('vb-av',a)}catch(e){}box.querySelector('#pnow').innerHTML=avHtml(a)};
 box.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>set(b.dataset.e));
 box.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),m=Math.min(img.width,img.height);c.width=c.height=80;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,80,80);set(c.toDataURL('image/jpeg',.7));URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(f)};
 box.querySelector('#pok').onclick=()=>{box.remove();if(document.getElementById('play'))menu()}}
function decorateMenu(){const logo=document.querySelector('.logo');if(!logo||document.getElementById('me'))return;
 logo.textContent='وقتی بیکاری';const b=document.createElement('button');b.id='me';b.className='secondary';b.innerHTML=avHtml(myAv)+' پروفایل من';b.onclick=profile;logo.after(b)}
const menuPlain=menu;menu=()=>{menuPlain();decorateMenu()};
const lobbyPlain=lobbyPage;lobbyPage=s=>{lobbyPlain(s);syncAvatars(s);
 document.querySelectorAll('.rule').forEach((el,i)=>{if(s.players[i])el.insertAdjacentHTML('afterbegin',avHtml(avs[i]))})};
const statePlain=onState;onState=s=>{statePlain(s);syncAvatars(s)};
let lastTurn=null;
const renderPlain=renderGame;
renderGame=()=>{renderPlain();const wrap=document.querySelector('.table .seats');if(!game||!wrap)return;
 const seats=[...wrap.querySelectorAll('.seat')],n=seats.length;
 seats.forEach((el,i)=>{const p=game.players[i],a=net?avs[(i+game.abs.me)%game.abs.n]:i?'':myAv;
  if(a||!net&&!i)el.insertAdjacentHTML('afterbegin',avHtml(a));else el.insertAdjacentHTML('afterbegin',net?avHtml():'<span class="av">🤖</span>')});
 const bottom=n<5?[0]:n===5?[1,0]:[1,0,5],top=seats.map((_,i)=>i).filter(i=>!bottom.includes(i));
 const row=ids=>{const d=document.createElement('div');d.className='seatrow';ids.forEach(i=>d.appendChild(seats[i]));return d};
 wrap.replaceWith(row(top),document.querySelector('.table .center-table'),row(bottom));
 const act=game.phase==='turn'?currentPlayer()?.id:null,key=game.round+':'+act;
 if(act!=null&&lastTurn&&lastTurn!==key){const[r,prev]=lastTurn.split(':');if(+r===game.round&&prev!=='null')fly(rectOf(`[data-seat="${prev}"]`),rectOf(`[data-seat="${act}"]`),'card')}
 if(act!=null)lastTurn=key;
 const res=document.querySelector('.result');
 if(game.phase==='ended'&&res){const w=[...game.players].sort(rankPlayers)[0],a=net?avs[absSeat(w)]:w.isHuman?myAv:'🏆';
  res.insertAdjacentHTML('beforebegin',`<div class="cup"><div>👑</div>${avHtml(a)}<div>🏆</div></div>`)}};
decorateMenu();
