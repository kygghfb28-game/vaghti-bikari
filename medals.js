// records page: more stats and medals with progress
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
document.head.insertAdjacentHTML('beforeend','<style>.md2 i{display:block;width:100%;height:6px;border-radius:6px;background:#ffffff1f;overflow:hidden;margin-top:6px}.md2 i s{display:block;height:100%;background:#ffd36b}.md2.off{opacity:.6}.md2 b{font-size:1.6rem!important}</style>');
const frame0=frame;frame=c=>{frame0(c);if(!c.includes('<h1>رکوردها</h1>'))return;
 const title=[...app.querySelectorAll('.nh h3')].find(h=>h.textContent.startsWith('مدال'));if(!title)return;
 const h=get('vb-history',[]),v=get('vb-full-game',{}),own=get('vb-medals',{});
 const n=f=>h.filter(f).length,win=g=>n(x=>x.g===g&&/بردی/.test(x.why)),grab=n(x=>x.g==='قاشق'&&x.d===1),days=new Set(h.map(x=>new Date(x.t).toDateString())).size;
 const list=[['grab1','✨','اولین قاشق',grab,1],['grab25','🖐️','دست فرز',grab,25],['win1','🥄','برد در قاشق',win('قاشق'),1],['win10','🏆','استاد قاشق',win('قاشق'),10],['coup1','👑','برد در کودتا',win('کودتا'),1],['coup10','🏰','فرمانروا',win('کودتا'),10],['both','🎭','همه‌فن‌حریف',!!win('قاشق')+!!win('کودتا'),2],['best10','🔥','رکورد ۱۰ امتیاز',v.best||0,10],['days3','📅','سه روز بازی',days,3],['net','🌐','بازی آنلاین',n(x=>x.why.includes('آنلاین')),1]];
 list.forEach(([id,,,now,need])=>{if(now>=need)own[id]=1});
 try{localStorage.setItem('vb-medals',JSON.stringify(own))}catch(e){}
 title.textContent=`مدال‌ها: ${fa(list.filter(m=>own[m[0]]).length)} از ${fa(list.length)}`;
 title.nextElementSibling.innerHTML=list.map(([id,ic,t,now,need])=>{const on=own[id],p=on?need:Math.min(now,need);
  return `<div class="rec md2 ${on?'':'off'}"><b>${on?ic:'🔒'}</b><small>${t}</small><small>${fa(p)} از ${fa(need)}</small><i><s style="width:${p/need*100}%"></s></i></div>`}).join('');
 title.insertAdjacentHTML('beforebegin',`<div class="st">${[['برداشتن درست',grab],['دیر رسیدن',n(x=>x.d<0&&x.why.includes('دیر'))],['گول بلوف',n(x=>x.why.includes('گول'))],['روز بازی',days]].map(([t,k])=>`<div class="rec"><b>${fa(k)}</b><small>${t}</small></div>`).join('')}</div>`)};
})();
