// one-tap invite in the lobby
const lobbyNoInvite=lobbyPage;
lobbyPage=s=>{lobbyNoInvite(s);const copy=document.getElementById('copy');if(!copy)return;
 const url=location.origin+location.pathname+'?room='+s.code,b=document.createElement('button');
 b.className='primary';b.textContent='📨 دعوت دوستان';
 b.onclick=()=>{if(navigator.share)navigator.share({title:'وقتی بیکاری',text:'بیا قاشق بازی کنیم! کد اتاق: '+s.code,url}).catch(()=>{});else copy.click()};
 copy.before(b)};
