// فقط آدرس پروژه و کلید عمومی (anon / publishable). کلید service_role هرگز اینجا نیاید.
const SUPABASE_URL='https://bmcggwgvcxxgfcwlssps.supabase.co';
const SUPABASE_KEY='sb_publishable_NLlvui5nWMB1--moXVECyQ_nDdas4K4';
let db=null;
async function signIn(){
 if(SUPABASE_URL.startsWith('PUT_'))throw new Error('اول supabase.js را تنظیم کن.');
 if(!db){let tab;try{tab=sessionStorage.getItem('vb-tab');if(!tab){tab=Math.random().toString(36).slice(2);sessionStorage.setItem('vb-tab',tab)}}catch(e){tab=Math.random().toString(36).slice(2)}
  let acct=false;try{acct=!!localStorage.getItem('vb-acct')}catch(e){}
  db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:acct?{storage:window.localStorage,storageKey:'vb-account'}:{storage:window.sessionStorage,storageKey:'vb-auth-'+tab}})}
 const {data}=await db.auth.getSession();if(data.session)return;
 const r=await db.auth.signInAnonymously();if(r.error)throw r.error}
async function rpc(name,args){const {data,error}=await db.rpc(name,args).abortSignal(AbortSignal.timeout(10000));if(error)throw error;return data}
