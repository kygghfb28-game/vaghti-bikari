// بخش «حساب» در تنظیمات (طراحی بعداً)
(()=>{
let client;
const acc=()=>client||(client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storage:window.localStorage,storageKey:'vb-account'}}));
const ERR={'Invalid login credentials':'ایمیل یا رمز اشتباه است.','User already registered':'این ایمیل قبلاً ثبت شده.'};
// همگام‌سازی امتیاز، تاریخچه و آواتار با حساب
const KEYS=['vb-full-game','vb-history','vb-av'];
const snap=()=>JSON.stringify(KEYS.map(k=>localStorage.getItem(k)));
let busy=false,first=true;
async function sync(){
 if(busy||!localStorage.getItem('vb-acct'))return;busy=true;
 try{
  const user=(await acc().auth.getSession()).data.session?.user;
  if(user?.email){
   const seen=localStorage.getItem('vb-sync');
   if(first){
    const r=await acc().from('player_saves').select('data').eq('user_id',user.id);if(r.error)throw r.error;
    const cloud=r.data[0]?.data;first=false;
    if(cloud&&cloud!==seen){
     JSON.parse(cloud).forEach((v,i)=>v===null?localStorage.removeItem(KEYS[i]):localStorage.setItem(KEYS[i],v));
     localStorage.setItem('vb-sync',cloud);location.reload();return}
   }
   const now=snap();
   if(now!==localStorage.getItem('vb-sync')){
    const r=await acc().from('player_saves').upsert({user_id:user.id,data:now,at:new Date().toISOString()});if(r.error)throw r.error;
    localStorage.setItem('vb-sync',now)}
  }
 }catch(e){console.error(e)}
 busy=false}
sync();setInterval(sync,5000);
// تنظیمات مرتب: هر بخش یک ردیف بازشو
document.head.insertAdjacentHTML('beforeend','<style>.set-hero{min-height:0!important;padding:18px!important}details.set>summary{cursor:pointer;font-weight:700;padding:4px}details.set[open]>summary{margin-bottom:10px}.stats{display:flex;gap:8px;text-align:center}.stats div{flex:1}.stats b{display:block;font-size:1.5rem}</style>');
const open_={};
function fold(sec,title){const d=document.createElement('details');d.className='section set';d.open=!!open_[title];d.ontoggle=()=>open_[title]=d.open;
 const m=document.createElement('summary');m.textContent=title;sec.before(d);sec.className='';d.append(m,sec)}
// هایلایت کشویی برای انتخاب ظاهر برنامه
document.head.insertAdjacentHTML('beforeend','<style>.slide{position:relative;isolation:isolate}.slide>button[data-u]{background:transparent!important;border-color:transparent!important;box-shadow:none!important}.slide>i{position:absolute;left:0;top:0;z-index:-1;border-radius:999px;background:rgba(255,170,80,.28);border:2px solid #ffd36b;box-sizing:border-box;transition:transform .35s cubic-bezier(.3,1.25,.5,1),width .35s,height .35s}@media (prefers-reduced-motion:reduce){.slide>i{transition:none}}</style>');
function slider(){
 const row=app.querySelector('[data-u]')?.parentElement;if(!row||row.classList.contains('slide'))return;
 row.classList.add('slide');const pill=document.createElement('i');row.append(pill);
 const move=()=>{const b=row.querySelector('button.on');if(!b||!b.offsetWidth)return;pill.style.width=b.offsetWidth+'px';pill.style.height=b.offsetHeight+'px';pill.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`};
 row.addEventListener('click',()=>{requestAnimationFrame(move);setTimeout(move,400)});
 row.closest('details')?.addEventListener('toggle',move);move()}
function add(){
 const save_=document.getElementById('save');
 if(!save_||!document.getElementById('name')||document.getElementById('accbtn'))return;
 app.querySelector('.hero')?.classList.add('set-hero');
 const name=save_.closest('.section');
 [...app.querySelectorAll('.section')].forEach(x=>fold(x,x===name?'✏️ نام بازیکن':x.textContent.includes('UI')?'🎨 ظاهر برنامه':'⚙️ '+(x.querySelector('b')?.textContent||'سایر')));
 const b=document.createElement('button');b.id='accbtn';b.className='primary';b.textContent='👤 حساب کاربری';b.onclick=accountPage;
 app.querySelector('details.set').before(b);slider()}
async function accountPage(){
 frame('<div class="hero set-hero"><b>حساب کاربری</b></div><div class="section" id="account">کمی صبر کن…</div><button class="back" id="back" aria-label="بازگشت"></button>');
 back(settingsPage);
 const box=document.getElementById('account');
 let user=null;try{if(localStorage.getItem('vb-acct'))user=(await acc().auth.getSession()).data.session?.user}catch(e){}
 if(!box.isConnected)return;
 if(user?.email){
  let h=[],v={};try{h=JSON.parse(localStorage.getItem('vb-history'))||[];v=JSON.parse(localStorage.getItem('vb-full-game'))||{}}catch(e){}
  const stat=(n,t)=>`<div><b>${fa(n)}</b>${t}</div>`;
  box.innerHTML='<p dir="ltr" id="amail"></p><div class="stats">'+stat(v.score||0,'امتیاز')+stat(v.best||0,'رکورد')+stat(h.filter(x=>x.why?.startsWith('بازی را بردی')).length,'برد قاشق')+'</div><button class="primary" id="async">همگام‌سازی الان</button><details class="set"><summary>🔑 تغییر رمز</summary><input class="field" id="anew" type="password" dir="ltr" placeholder="رمز جدید (حداقل ۶ حرف)"><button class="primary" id="achg">ثبت رمز</button></details><button class="secondary" id="aout">خروج از حساب</button><p id="amsg"></p>';
  const q=x=>box.querySelector(x),msg=t=>q('#amsg').textContent=t;
  q('#amail').textContent=user.email;
  q('#async').onclick=async()=>{msg('کمی صبر کن…');await sync();msg(localStorage.getItem('vb-sync')===snap()?'همگام شد ✅':'همگام نشد؛ اینترنت را بررسی کن.')};
  q('#achg').onclick=async()=>{const password=q('#anew').value;if(password.length<6)return msg('رمز حداقل ۶ حرف باشد.');
   try{const r=await acc().auth.updateUser({password});msg(r.error?r.error.message:'رمز عوض شد ✅')}catch(e){msg(e.message)}};
  q('#aout').onclick=async()=>{await sync();await acc().auth.signOut({scope:'local'});localStorage.removeItem('vb-acct');localStorage.removeItem('vb-sync');location.reload()};return}
 box.innerHTML='<input class="field" id="amail" type="email" dir="ltr" placeholder="email"><input class="field" id="apass" type="password" dir="ltr" placeholder="رمز (حداقل ۶ حرف)"><button class="primary" id="ain">ورود</button><button class="primary" id="aup">ساخت حساب</button><p id="amsg"></p>';
 const go=async isNew=>{
  const email=box.querySelector('#amail').value.trim(),password=box.querySelector('#apass').value,msg=box.querySelector('#amsg');
  if(!email||password.length<6){msg.textContent='ایمیل و رمز حداقل ۶ حرفی را وارد کن.';return}
  msg.textContent='کمی صبر کن…';
  try{
   const r=isNew?await acc().auth.signUp({email,password,options:{data:{name:playerName}}}):await acc().auth.signInWithPassword({email,password});
   if(r.error)throw r.error;
   if(!r.data.session){msg.textContent='حساب ساخته شد ولی تأیید ایمیل هنوز روشن است.';return}
   localStorage.removeItem('vb-sync');
   localStorage.setItem('vb-acct','1');
   if(isNew)save();
   location.reload();
  }catch(e){msg.textContent=ERR[e.message]||e.message}};
 box.querySelector('#ain').onclick=()=>go(false);box.querySelector('#aup').onclick=()=>go(true);
}
const base=frame;frame=c=>{base(c);add()};
})();
