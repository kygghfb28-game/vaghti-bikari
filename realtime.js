let channel=null,poll=null,busy=false,again=false,signature='';
function watch(id){unwatch();channel=db.channel('room-'+id).on('postgres_changes',{event:'UPDATE',schema:'public',table:'rooms',filter:'id=eq.'+id},()=>refresh()).subscribe();poll=setInterval(refresh,1500);refresh()}
function unwatch(){clearInterval(poll);if(channel)db.removeChannel(channel);channel=null;signature='';busy=false}
async function refresh(){const id=net;if(!id)return;if(busy){again=true;return}busy=true;
 try{const s=await rpc('get_state',{r:id});if(net!==id)return;const sig=JSON.stringify({...s,left:0});if(sig!==signature){signature=sig;s.status==='lobby'?lobbyPage(s):onState(s)}else if(game&&game.phase!=='ended')game.deadline=Date.now()+s.left}
 catch(e){console.warn(e)}finally{busy=false;if(again){again=false;refresh()}}}
