// بخش «حساب» در تنظیمات (طراحی بعداً)
(()=>{
let client;
const acc=()=>client||(client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storage:window.localStorage,storageKey:'vb-account'}}));
const ERR={'Invalid login credentials':'ایمیل یا رمز اشتباه است.','User already registered':'این ایمیل قبلاً ثبت شده.'};
async function add(){
 if(!document.getElementById('save')||!document.getElementById('name')||document.getElementById('account'))return;
 const box=document.createElement('div');box.className='section';box.id='account';box.textContent='حساب…';
 document.getElementById('save').closest('.section').after(box);
 let user=null;try{if(localStorage.getItem('vb-acct'))user=(await acc().auth.getSession()).data.session?.user}catch(e){}
 if(user?.email){
  box.innerHTML='<b>حساب</b><p dir="ltr"></p><button class="primary" id="aout">خروج از حساب</button>';
  box.querySelector('p').textContent=user.email;
  box.querySelector('#aout').onclick=async()=>{await acc().auth.signOut({scope:'local'});localStorage.removeItem('vb-acct');location.reload()};return}
 box.innerHTML='<b>حساب</b><input class="field" id="amail" type="email" dir="ltr" placeholder="email"><input class="field" id="apass" type="password" dir="ltr" placeholder="رمز (حداقل ۶ حرف)"><button class="primary" id="ain">ورود</button><button class="primary" id="aup">ساخت حساب</button><p id="amsg"></p>';
 const go=async isNew=>{
  const email=box.querySelector('#amail').value.trim(),password=box.querySelector('#apass').value,msg=box.querySelector('#amsg');
  if(!email||password.length<6){msg.textContent='ایمیل و رمز حداقل ۶ حرفی را وارد کن.';return}
  msg.textContent='کمی صبر کن…';
  try{
   const r=isNew?await acc().auth.signUp({email,password,options:{data:{name:playerName}}}):await acc().auth.signInWithPassword({email,password});
   if(r.error)throw r.error;
   if(!r.data.session){msg.textContent='حساب ساخته شد ولی تأیید ایمیل هنوز روشن است.';return}
   localStorage.setItem('vb-acct','1');
   const n=r.data.user.user_metadata?.name;if(n){playerName=n;save()}
   location.reload();
  }catch(e){msg.textContent=ERR[e.message]||e.message}};
 box.querySelector('#ain').onclick=()=>go(false);box.querySelector('#aup').onclick=()=>go(true);
}
const base=frame;frame=c=>{base(c);add()};
})();
