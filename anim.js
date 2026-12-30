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

// own gamepad logo, one look per UI style (no game pieces on it)
(()=>{
const BODY='M62 24C80 16 88 30 100 30s20-14 38-6c22 9 32 48 34 76 1 22-19 28-32 12l-17-20H77l-17 20c-13 16-33 10-32-12 2-28 12-67 34-76Z';
const LOGO=`<svg class="vblogo" viewBox="0 0 200 140" width="200" height="140" role="img" aria-label="وقتی بیکاری">
<defs><linearGradient id="vbm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#f0516b"/><stop offset="1" stop-color="#14808f"/></linearGradient>
<linearGradient id="vbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset=".45" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#9fe8ff" stop-opacity=".35"/></linearGradient></defs>
<path class="pad" d="${BODY}"/><path class="shine" d="M66 37q-18 5-24 30"/>
<path class="dp" d="M58 46h12v11h11v12H70v11H58V69H47V57h11Z"/>
${[[141,48],[155,62],[141,76],[127,62]].map(([x,y],i)=>`<circle class="btn b${i} vbk" style="animation-delay:${i*.25}s" cx="${x}" cy="${y}" r="7.5"/>`).join('')}
<circle class="st" cx="86" cy="84" r="9"/><circle class="st" cx="116" cy="84" r="9"/></svg>`;
const M='body.modern:not(.glass)',L='body.glass';
const css=document.createElement('style');css.textContent=`
.vblogo{display:block;margin:0 auto;max-width:70%;animation:vbbob 3s ease-in-out infinite}
@keyframes vbbob{50%{translate:0 -8px;rotate:-3deg}}
.vbk{animation:vbkey 2s ease-in-out infinite}@keyframes vbkey{15%{transform:translateY(3px)}30%{transform:none}}
.vblogo .pad{fill:#12335c;stroke:#3ea6ff;stroke-width:5;stroke-linejoin:round}.vblogo .shine{display:none}
.vblogo .dp{fill:#eef6ff}.vblogo .btn,.vblogo .st{fill:#ff8a1f}.vblogo .st{fill:#0b2442;stroke:#3ea6ff;stroke-width:3}
${M} .vblogo{filter:drop-shadow(0 12px 20px #ff6b4a66)}
${M} .vblogo .pad{fill:url(#vbm);stroke:none}${M} .vblogo .shine{display:block;fill:none;stroke:#fff8;stroke-width:5;stroke-linecap:round}
${M} .vblogo .dp,${M} .vblogo .st{fill:#0a1526;stroke:none}${M} .vblogo .btn{fill:#fff4e0}
${L} .vblogo{filter:drop-shadow(0 10px 18px #0006)}
${L} .vblogo .pad{fill:url(#vbl);stroke:#ffffffcc;stroke-width:2}${L} .vblogo .shine{display:block;fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round}
${L} .vblogo .dp,${L} .vblogo .btn,${L} .vblogo .st{fill:#ffffffb8;stroke:#fff;stroke-width:1.5}`;
document.head.appendChild(css);
function logo(){if(!app.querySelector('#play'))return;const d=[...app.children].find(e=>e.textContent.trim()==='🎮');if(d){d.removeAttribute('style');d.innerHTML=LOGO}}
const base=frame;frame=c=>{base(c);logo()};logo();
})();
