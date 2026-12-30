// Coup: intro page only for now; the game itself is not built yet
(()=>{
const ROLES=[['👑','دوک','۳ سکه مالیات می‌گیرد و جلوی «کمک خارجی» را می‌گیرد.'],
['🗡️','آدمکش','با ۳ سکه، یک کارت حریف را حذف می‌کند.'],
['⚓','فرمانده','۲ سکه از حریف می‌دزدد و جلوی دزدی را می‌گیرد.'],
['📜','سفیر','کارت‌هایش را با دسته عوض می‌کند و جلوی دزدی را می‌گیرد.'],
['💎','کنتس','جلوی آدمکش را می‌گیرد.']];
const box=(t,x)=>`<div class="section"><b>${t}</b><p>${x}</p></div>`;
function coupPage(){
 frame('<div class="hero"><div style="font-size:4rem">🗡️</div><h1>کودتا</h1><div class="muted">بازی بلوف و زرنگی • ۲ تا ۶ نفر</div></div>'
 +box('هدف','آخرین نفری باش که هنوز کارت دارد.')
 +box('شروع','هر نفر ۲ کارت پنهان و ۲ سکه می‌گیرد. دسته ۱۵ کارت دارد: از هر نقش ۳ تا.')
 +box('کارهای آزاد','درآمد: ۱ سکه.<br>کمک خارجی: ۲ سکه.<br>کودتا: با ۷ سکه یک کارت حریف حذف می‌شود و کسی نمی‌تواند جلویش را بگیرد. با ۱۰ سکه اجباری است.')
 +ROLES.map(r=>box(r[0]+' '+r[1],r[2])).join('')
 +box('🤫 بلوف و اعتراض','می‌توانی ادعای نقشی کنی که نداری. اگر کسی اعتراض کند و دروغ گفته باشی، یک کارت از دست می‌دهی. اگر راست گفته باشی، اعتراض‌کننده کارت از دست می‌دهد و تو کارتت را با یکی از دسته عوض می‌کنی.')
 +'<div class="section muted">خود بازی به‌زودی...</div><button class="back" id="back" aria-label="بازگشت"></button>');
 back(menu);scrollTo(0,0);
}
function add(){
 const card=[...app.querySelectorAll('.acc')].find(c=>c.querySelector('b')?.textContent==='کودتا');
 if(!card||card.querySelector('#coup'))return;
 card.querySelector('.muted').outerHTML='<button class="primary" id="coup">📖 آشنایی با بازی</button>';
 card.querySelector('#coup').onclick=coupPage;
}
const base=frame;frame=c=>{base(c);add()};add();
})();
