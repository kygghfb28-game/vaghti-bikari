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
async function add(){
 if(!document.getElementById('save')||!document.getElementById('name')||document.getElementById('account'))return;
 const box=document.createElement('div');box.className='section';box.id='account';box.textContent='حساب…';
 document.getElementById('save').closest('.section').after(box);
 let user=null;try{if(localStorage.getItem('vb-acct'))user=(await acc().auth.getSession()).data.session?.user}catch(e){}
 if(user?.email){
  box.innerHTML='<b>حساب</b><p dir="ltr"></p><button class="primary" id="aout">خروج از حساب</button>';
  box.querySelector('p').textContent=user.email;
  box.querySelector('#aout').onclick=async()=>{await acc().auth.signOut({scope:'local'});localStorage.removeItem('vb-acct');localStorage.removeItem('vb-sync');location.reload()};return}
 box.innerHTML='<b>حساب</b><input class="field" id="amail" type="email" dir="ltr" placeholder="email"><input class="field" id="apass" type="password" dir="ltr" placeholder="رمز (حداقل ۶ حرف)"><button class="primary" id="ain">ورود</button><button class="primary" id="aup">ساخت حساب</button><p id="amsg"></p>';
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
