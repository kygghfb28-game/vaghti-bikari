// Coup opens its own ready-made page; this only links it from the menu
(()=>{
function add(){
 const card=[...app.querySelectorAll('.acc')].find(c=>c.querySelector('b')?.textContent==='کودتا');
 if(!card||card.querySelector('#cplay'))return;
 card.querySelector('.muted').outerHTML='<button class="primary" id="cplay">▶️ شروع بازی</button>';
 card.querySelector('div').textContent='👑🗡️';card.querySelector('.acc-head span').textContent='👑🗡️ کودتا';
 card.querySelector('#cplay').onclick=()=>{location.href='coup.html?v='+Date.now()};
}
const base=frame;frame=c=>{base(c);add()};add();
})();

// Coup rules (copied from the game) in the menu's rules list
(()=>{
const COUP_RULES=`<h2>قوانین</h2><p>هر بازیکن ۲ کارت نفوذ پنهان و ۲ سکه دارد. آخرین بازمانده برنده است.</p><p><b>درآمد:</b> ۱ سکه، غیرقابل مسدود. <b>کمک خارجی:</b> ۲ سکه، داروغه مسدود می‌کند. <b>کودتا:</b> ۷ سکه، حذف یک نفوذ، غیرقابل دفاع. با ۱۰ سکه یا بیشتر کودتا اجباری است.</p><p><b>داروغه:</b> مالیات (۳ سکه)، مسدود کردن کمک خارجی.<br><b>آدم کش:</b> ترور با ۳ سکه.<br><b>یاغی:</b> دزدی تا ۲ سکه، مسدود کردن دزدی.<br><b>جادوگر:</b> تعویض کارت، مسدود کردن دزدی.<br><b>شاهدخت:</b> مسدود کردن ترور.</p><p>می‌توانید نقشی را که ندارید ادعا کنید (بلوف). دیگران می‌توانند به چالش بکشند: بازنده‌ی چالش یک نفوذ از دست می‌دهد. اگر راست گفته باشید، کارت را نشان می‌دهید و کارت تازه می‌گیرید. اگر اقدامی با چالش شکست بخورد سکه‌اش برمی‌گردد؛ اگر مسدود شود برنمی‌گردد.</p>`;
function page(){
 const list=COUP_RULES.replace('<h2>قوانین</h2>','').split(/<\/p><p>|<br>| (?=<b>(?:کمک خارجی|کودتا):)| (?=اگر اقدامی)/).map(t=>t.replace(/<\/?p>/g,''));
 frame('<h1 style="margin:22px 0 24px">قوانین بازی کودتا 👑🗡️</h1><div class="section">'+list.map((r,i)=>`<div class="rule">${fa(i+1)}. ${r}</div>`).join('')+'</div><button class="back" id="back" aria-label="بازگشت"></button>');
 back(rulesGamesPage);scrollTo(0,0);
}
function add(){
 const spoon=app.querySelector('#readspoon')?.closest('.hero');
 if(!spoon||spoon.classList.contains('acc'))return;
 const names=['🥄 قاشق','👑🗡️ کودتا','🔒 بازی ۳','🔒 بازی ۴'];
 const cards=[spoon,...app.querySelectorAll('.lock')].slice(0,4);
 while(cards.length<4){const d=document.createElement('div');cards[cards.length-1].after(d);cards.push(d)}
 cards.forEach((el,i)=>{
  if(i){const d=document.createElement('div');d.className='hero';
   d.innerHTML=`<div style="font-size:2rem;font-weight:800;margin:8px 0 18px">${names[i]}</div>`+(i===1?'<button class="primary" id="readcoup">خواندن قوانین</button>':'<div class="muted">به‌زودی...</div>');
   el.replaceWith(d);el=cards[i]=d}
  el.classList.add('acc');if(!i)el.classList.add('open');
  el.insertAdjacentHTML('beforeend',`<div class="acc-head" role="button" tabindex="0"><span>${names[i]}</span><span>▾</span></div>`);
 });
 cards.forEach(card=>card.querySelector('.acc-head').onclick=()=>{
  const h=cards.map(c=>c.offsetHeight);cards.forEach(c=>c.classList.toggle('open',c===card));
  cards.forEach((c,i)=>{const n=c.offsetHeight;if(n===h[i]||!c.animate)return;c.style.overflow='hidden';
   c.animate([{height:h[i]+'px',minHeight:0},{height:n+'px',minHeight:0}],{duration:320,delay:i*70,fill:'backwards',easing:'ease-in-out'}).onfinish=()=>c.style.overflow=''});
 });
 app.querySelector('#readcoup').onclick=page;
}
const base=frame;frame=c=>{base(c);add()};
})();
