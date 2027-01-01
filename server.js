// Offline hotspot server: same rules as the Supabase functions
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const rooms={};let nextId=1;const fail=m=>{throw{message:m,code:'P0001'}};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const deck=()=>shuffle(['2','3','4','5','6','7','8','9','10','J','Q','K','A'].flatMap(n=>['♠','♥','♦','♣'].map(s=>n+s)));
const rank=c=>c.slice(0,-1),four=h=>h.some(c=>h.filter(x=>rank(x)===rank(c)).length>=4);
const alive=x=>x.players.filter(p=>!p.out),nextSeat=(x,s)=>(alive(x).find(p=>p.seat>s)||alive(x)[0]).seat;
const log=(x,t)=>{x.log.unshift(t);x.log.length=Math.min(8,x.log.length)};
const newP=(uid,name,seat)=>({uid,name:String(name||'').trim().slice(0,14)||'بازیکن',seat,letters:0,score:0,out:false,gone:false,hand:[],seen:Date.now(),st:0,sq:0});
function turn(x){const g=x.g,p=x.players.find(p=>p.seat===g.turn);let c;
 if(g.turn!==nextSeat(x,0)&&g.pending)c=g.pending;
 else{if(!g.deck.length){const held=x.players.flatMap(p=>p.hand);g.deck=deck().filter(c=>!held.includes(c))}c=g.deck.shift()}
 p.hand.push(c);Object.assign(g,{pending:null,phase:'turn',deadline:Date.now()+5000})}
function deal(x){const g=x.g,d=deck();x.players.forEach(p=>p.hand=p.out?[]:d.splice(0,4));
 Object.assign(g,{deck:d,pending:null,taken:[],late:[],missed:null,turn:nextSeat(x,0)});log(x,`دور ${g.round} شروع شد.`);turn(x)}
function pass(x,c){const g=x.g,p=x.players.find(p=>p.seat===g.turn);p.hand.splice(p.hand.indexOf(c),1);
 const n=nextSeat(x,g.turn);g.pending=n>g.turn?c:null;g.turn=n;log(x,p.name+' کارت را رد کرد.');turn(x)}
function take(x,p){const g=x.g,total=alive(x).length-1;g.taken.push(p.uid);if(g.taken.length>=total)g.deadline=Date.now()+600;log(x,p.name+' قاشق گرفت.')}
function start(x,p){x.g.phase='spoons';x.g.deadline=Date.now()+5200;p.score+=10;take(x,p)}
function next(x){const g=x.g;x.players.forEach(p=>{if(p.letters>=4)p.out=true});
 if(alive(x).length<2||(x.rounds&&g.round>=x.rounds)){const w=alive(x).sort((a,b)=>a.letters-b.letters||b.score-a.score||a.seat-b.seat)[0];if(w)w.score+=30;g.phase='ended';g.missed=null}
 else{g.round++;deal(x)}}
function advance(x){const g=x.g,now=Date.now();if(!g||g.phase==='ended')return;
 const away=p=>p.seen<now-15000,late=g.deadline<=now;
 if(g.phase==='turn'){const p=x.players.find(p=>p.seat===g.turn);
  if(!late){if(!away(p)||g.deadline>now+4000)return;if(four(p.hand))return start(x,p)}
  const n=c=>p.hand.filter(y=>rank(y)===rank(c)).length;pass(x,shuffle([...p.hand]).sort((a,b)=>n(a)-n(b))[0])}
 else if(g.phase==='spoons'){
  if(!late){if(g.deadline>now+3700||g.taken.length>=alive(x).length-1)return;const p=shuffle(alive(x)).find(p=>away(p)&&!g.taken.includes(p.uid));if(p)take(x,p);return}
  const m=alive(x).find(p=>!g.taken.includes(p.uid));if(m){m.letters++;log(x,m.name+' قاشق نگرفت.')}Object.assign(g,{phase:'roundEnd',missed:m?.uid,deadline:now+3000})}
 else if(late)next(x)}
function rpc(uid,name,a){
 if(name==='create_room'){let code;do code=String(10000+Math.random()*90000|0);while(Object.values(rooms).some(x=>x.code===code));
  const id='r'+nextId++;rooms[id]={id,code,host:uid,max:Math.min(6,Math.max(2,a.p_max|0)),theme:['cafe','night'].includes(a.p_theme)?a.p_theme:'classic',rounds:0,status:'lobby',players:[newP(uid,a.p_name,0)],log:[],g:null};return id}
 const x=name==='join_room'?Object.values(rooms).find(x=>x.code===a.p_code):rooms[a.r];
 if(!x)fail('اتاقی پیدا نشد');let p=x.players.find(p=>p.uid===uid);
 if(name==='join_room'){if(p){p.gone=false;return x.id}if(x.status!=='lobby'||x.players.length>=x.max)fail('اتاق پر است یا بازی شروع شده');
  x.players.push(newP(uid,a.p_name,x.players.at(-1).seat+1));return x.id}
 if(!p)fail('عضو این اتاق نیستی');const g=x.g;
 if(name==='get_state'){p.seen=Date.now();advance(x);const g=x.g||{},i=u=>x.players.findIndex(p=>p.uid===u),t=x.players.findIndex(p=>p.seat===g.turn);
  return{status:x.status,code:x.code,max:x.max,theme:x.theme,rounds:x.rounds,version:1,host:x.host===uid,me:i(uid),
   players:x.players.map(p=>({name:p.name,letters:p.letters,out:p.out,score:p.score,online:p.seen>Date.now()-8000,st:p.st,sq:p.sq,av:p.av?p.av.length+p.av.slice(-12):''})),
   hand:p.hand,phase:g.phase,round:g.round,turn:t<0?null:t,taken:(g.taken||[]).map(i),missed:g.missed?i(g.missed):null,
   spoons:Math.max(0,alive(x).length-1),log:x.log,left:g.deadline?Math.max(0,g.deadline-Date.now()):0}}
 if(name==='get_avatars')return x.players.map(p=>p.av||null);
 if(name==='set_avatar'){if(typeof a.a==='string'&&a.a.length<9000)p.av=a.a;return}
 if(name==='set_rounds'){if(x.host===uid&&x.status==='lobby'&&[0,3,5,10].includes(a.n))x.rounds=a.n}
 else if(name==='start_game'){if(x.host!==uid||x.status!=='lobby'||x.players.length<2)fail('فقط سازنده و با حداقل دو نفر');x.status='playing';x.g={round:1,deck:[]};deal(x)}
 else if(name==='play_card'){if(g?.phase==='turn'&&g.deadline>Date.now()&&p.seat===g.turn&&p.hand.includes(a.card))pass(x,a.card)}
 else if(name==='grab_spoon'){if(!g||p.out||g.taken.includes(uid))return;
  if(g.phase==='turn'){if(p.seat===g.turn&&four(p.hand))start(x,p)}
  else if(g.phase==='spoons'){if(g.taken.length<alive(x).length-1)take(x,p);else if(!g.late.includes(uid)){g.late.push(uid);p.score-=10}}}
 else if(name==='leave_room'){if(x.status==='lobby'){x.players=x.players.filter(q=>q!==p);if(!x.players.length)delete rooms[x.id];else if(x.host===uid)x.host=x.players[0].uid}
  else{const was=p.out;p.out=p.gone=true;if(!was&&g.phase!=='ended'){if(alive(x).length<2)next(x);else if(g.phase!=='roundEnd')deal(x)}}}
 else if(name==='rematch'){if(g?.phase!=='ended')return;x.players=x.players.filter(q=>!q.gone||q.uid===uid);x.players.forEach(q=>Object.assign(q,{letters:0,out:false,gone:false,hand:[]}));
  Object.assign(x,{status:'lobby',g:null,log:[]});if(!x.players.some(q=>q.uid===x.host))x.host=uid}
 else if(name==='send_sticker'){if(a.k>=0&&a.k<8&&!p.gone){p.st=a.k;p.sq++}}}
const client=`let db=null;async function signIn(){db={channel(){return{on(){return this},subscribe(){return this}}},removeChannel(){}}}
let uid;try{uid=sessionStorage.getItem('vb-uid')}catch(e){}if(!uid){uid=Math.random().toString(36).slice(2);try{sessionStorage.setItem('vb-uid',uid)}catch(e){}}
async function rpc(name,args){await (db||signIn());const res=await fetch('/rpc',{method:'POST',body:JSON.stringify({uid,name,args})});const j=await res.json();if(j.error)throw j.error;return j.data}`;
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png'};
http.createServer((q,s)=>{
 if(q.method==='POST'&&q.url==='/rpc'){let b='';q.on('data',d=>{b+=d;if(b.length>12000)q.destroy()});q.on('end',()=>{let out;try{const{uid,name,args}=JSON.parse(b);out={data:rpc(uid,name,args||{})??null}}catch(e){out={error:{message:e.message,code:e.code}}}s.end(JSON.stringify(out))});return}
 let f=path.basename(q.url.split('?')[0])||'index.html';const type=types[path.extname(f)];
 if(f==='supabase.js'){s.writeHead(200,{'content-type':'text/javascript; charset=utf-8'});return s.end(client)}
 if(!type||f==='server.js'){s.writeHead(404);return s.end()}
 fs.readFile(path.join(__dirname,f),(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':type+'; charset=utf-8'});s.end(d)})
}).listen(8080,'0.0.0.0',()=>{console.log('گوشی سرور: http://localhost:8080');for(const n of Object.values(os.networkInterfaces()).flat())if(n&&n.family==='IPv4'&&!n.internal)console.log('بقیه: http://'+n.address+':8080')});
