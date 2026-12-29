// page switch + shrinking card / popup animations
(()=>{
if(!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let goingBack=false,wasTable=false,busy=false;
const base=frame;
frame=c=>{const table=c.includes('class="table"'),same=table&&wasTable;wasTable=table;base(c);
 if(!same)app.animate([{opacity:0,scale:goingBack?1.12:.82},{opacity:1,scale:1}],{duration:320,easing:'cubic-bezier(.2,1.3,.4,1)'})};
// shrink first, then run the button's own action
const SHRINK={play:b=>b.closest('.hero'),pok:b=>b.closest('.panel'),stay:b=>b.closest('.section'),leave:b=>b.closest('.section')};
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 goingBack=!!b.closest('.back,#leave,#mainMenu');
 const box=SHRINK[b.id]&&SHRINK[b.id](b);if(!box||b.dataset.go)return;
 e.stopPropagation();e.preventDefault();if(busy)return;busy=true;
 const a=box.animate([{scale:1,opacity:1},{scale:.15,opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'});
 a.onfinish=()=>{busy=false;b.dataset.go=1;b.click();delete b.dataset.go;a.cancel()};
},true);
})();

// four game slots as an accordion: one open, the rest folded to a bar
(()=>{
const css=document.createElement('style');css.textContent=`
#app .acc{margin:8px 0}.acc>.acc-head{display:none}
#app .acc:not(.open){padding:15px 18px;min-height:0;cursor:pointer;border-radius:22px;box-shadow:none;opacity:.75}
#app .acc:not(.open)>:not(.acc-head){display:none}.acc:not(.open)::before{display:none!important}
#app .acc:not(.open)>.acc-head{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:1.1rem}
#app .acc.open{min-height:230px}`;document.head.appendChild(css);
const GAMES=[['🥄','قاشق'],['🗡️','کودتا'],['🔒','بازی ۳'],['🔒','بازی ۴']];
function setup(){
 const hero=app.querySelector('#play')?.closest('.hero');if(!hero||hero.classList.contains('acc'))return;
 const cards=[hero,...app.querySelectorAll('.lock')].map((el,i)=>{
  if(i){const d=document.createElement('div');d.className='hero';
   d.innerHTML=`<div style="font-size:4rem">${GAMES[i][0]}</div><b>${GAMES[i][1]}</b><div class="muted">به‌زودی...</div>`;el.replaceWith(d);el=d}
  el.classList.add('acc');if(!i)el.classList.add('open');
  el.insertAdjacentHTML('beforeend',`<div class="acc-head" role="button" tabindex="0"><span>${GAMES[i][0]} ${GAMES[i][1]}</span><span>▾</span></div>`);
  return el});
 cards.forEach(card=>card.querySelector('.acc-head').onclick=()=>{
  const old=cards.map(c=>c.offsetHeight);cards.forEach(c=>c.classList.toggle('open',c===card));
  if(!card.animate)return;
  cards.forEach((c,i)=>{const h=c.offsetHeight;if(h===old[i])return;c.style.overflow='hidden';
   c.animate([{height:old[i]+'px',minHeight:0},{height:h+'px',minHeight:0}],{duration:320,delay:i*70,fill:'backwards',easing:'ease-in-out'}).onfinish=()=>c.style.overflow=''})});
}
const base=frame;frame=c=>{base(c);setup()};setup();
})();

// suits belong to the spoon card only, in every UI style
(()=>{
const ring="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' font-size='13' text-anchor='middle' fill='%23ffd9a0'%3E%3Ctext x='50' y='13'%3E%E2%99%A0%3C/text%3E%3Ctext x='92' y='55'%3E%E2%99%A5%3C/text%3E%3Ctext x='50' y='97'%3E%E2%99%A3%3C/text%3E%3Ctext x='8' y='55'%3E%E2%99%A6%3C/text%3E%3C/svg%3E\")";
const css=document.createElement('style');css.textContent=`
#app .hero::before{display:none!important}
#app .hero.spoon{position:relative;isolation:isolate;overflow:hidden}
#app .hero.spoon.open{padding-top:52px;padding-bottom:52px}
#app .hero.spoon.open::before{display:block!important;content:"";position:absolute;z-index:-1;width:340px;height:340px;left:calc(50% - 170px);top:calc(50% - 170px);background:${ring} center/contain no-repeat;animation:vbspin 12s linear infinite;opacity:.85;letter-spacing:0}
@keyframes vbspin{to{rotate:360deg}}
.vbsuits{display:flex;gap:12px;direction:ltr;margin-inline:auto}.vbsuits i{font-style:normal;color:#ffd9a0;animation:vbflip 1.6s ease-in-out infinite}
.vbsuits i:nth-child(2){animation-delay:.2s}.vbsuits i:nth-child(3){animation-delay:.4s}.vbsuits i:nth-child(4){animation-delay:.6s}
@keyframes vbflip{30%{transform:translateY(-7px) rotateY(180deg) scale(1.35)}60%{transform:rotateY(360deg)}100%{transform:rotateY(360deg)}}`;
document.head.appendChild(css);
function mark(){
 const card=app.querySelector('#play')?.closest('.hero');if(!card||card.classList.contains('spoon'))return;
 card.classList.add('spoon');
 card.querySelector('.acc-head span')?.insertAdjacentHTML('afterend','<span class="vbsuits" aria-hidden="true"><i>♠</i><i>♥</i><i>♣</i><i>♦</i></span>');
}
const base=frame;frame=c=>{base(c);mark()};mark();
})();
