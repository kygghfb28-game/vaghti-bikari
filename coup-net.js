// پل اتاق‌های کودتا روی Supabase
async function coupDb(){
 try{await signIn()}catch(e){console.error(e);return null}
 const c=db,T='coup_docs';
 const watch=(load,cb)=>{let last='';const tick=async()=>{try{const r=await load();if(!r.error){const j=JSON.stringify(r.data);if(j!==last){last=j;cb(r.data)}}}catch(e){console.error(e)}setTimeout(tick,1000)};tick()};
 const fresh=()=>new Date(Date.now()-3*3600e3).toISOString();
 return {
  doc:path=>({
   set:async data=>{const {error}=await c.from(T).upsert({path,data,at:new Date().toISOString()});if(error)throw error},
   onSnapshot:cb=>watch(()=>c.from(T).select('data').eq('path',path).gt('at',fresh()),rows=>cb({exists:!!rows[0],data:()=>rows[0].data}))}),
  collection:path=>({
   onSnapshot:cb=>watch(()=>c.from(T).select('path,data').like('path',path+'/%').gt('at',fresh()).order('path'),rows=>cb({docs:rows.map(r=>({id:r.path.slice(path.length+1),data:()=>r.data}))}))})
 };
}
