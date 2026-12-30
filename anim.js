// smooth accordion shared by the menu and the rules page
window.vbSlide=(cards,card)=>{
 if(card.classList.contains('open'))return;
 const snap=c=>{const s=getComputedStyle(c);return{height:c.offsetHeight+'px',paddingTop:s.paddingTop,paddingBottom:s.paddingBottom,minHeight:0}};
 const from=cards.map(snap);cards.forEach(c=>c.getAnimations().forEach(a=>a.cancel()));
 cards.forEach(c=>c.classList.toggle('open',c===card));
 cards.forEach((c,i)=>{const to=snap(c);if(to.height===from[i].height)return;c.style.overflow='hidden';
  const o={duration:460,easing:'cubic-bezier(.4,0,.2,1)'};
  c.animate([from[i],to],o).onfinish=()=>c.style.overflow='';
  [...c.children].forEach(x=>{if(getComputedStyle(x).display!=='none')x.animate([{opacity:0},{opacity:0,offset:.25},{opacity:1}],o)})});
};
(()=>{const s=document.createElement('style');s.textContent='#app .acc,#app .acc>.primary,#app .acc>b,#app .acc>.muted{animation:none!important}#app .acc{transition:opacity .3s}';document.head.appendChild(s)})();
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
 cards.forEach(card=>card.querySelector('.acc-head').onclick=()=>vbSlide(cards,card));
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

// own gamepad logo: glossy jelly controller, coloured per UI style
(()=>{
const BODY='M58 24C76 14 96 32 120 32S164 14 182 24C206 36 222 92 222 116C223 140 201 148 186 134L164 112C158 106 150 104 140 104H100C90 104 82 106 76 112L54 134C39 148 17 140 18 116C18 92 34 36 58 24Z';
const LOGO=`<svg class="vblogo" viewBox="0 0 240 160" width="260" role="img" aria-label="وقتی بیکاری">
<defs><linearGradient id="vbj" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--a)"/><stop offset=".35" style="stop-color:var(--m)"/><stop offset=".65" style="stop-color:var(--m)"/><stop offset="1" style="stop-color:var(--c)"/></linearGradient></defs>
<path class="pad" d="${BODY}" fill="url(#vbj)" stroke="#fff" stroke-opacity=".85" stroke-width="2.5"/>
<path class="gls" d="${BODY}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" transform="translate(120 82) scale(.93 .9) translate(-120 -82)"/>
<g class="gls" fill="none" stroke="#fff" stroke-linecap="round"><path d="M42 62Q50 36 68 31" stroke-width="7" opacity=".8"/><path d="M168 29q17-5 25 9" stroke-width="5" opacity=".7"/><path d="M33 124q4 11 15 6" stroke-width="3" opacity=".7"/></g>
<path class="dp" d="M61 37h14v14h14v14H75v14H61V65H47V51h14Z" fill="#000" stroke="#000" stroke-width="7" stroke-linejoin="round"/>
${[[168,45],[155,63],[181,63],[168,81]].map(([x,y],n)=>`<circle class="btn vbk" style="animation-delay:${n*.25}s" cx="${x}" cy="${y}" r="9.5" fill="#fff" stroke="#0002" stroke-width="1.5"/>`).join('')}
${[103,137].map(x=>`<circle class="st" cx="${x}" cy="88" r="13" style="fill:var(--k)" stroke="#fff" stroke-opacity=".8" stroke-width="3"/><path class="gls" d="M${x-7} 84q3-5 8-5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`).join('')}
${[[16,34,9],[228,82,10],[22,142,6],[214,20,5]].map(([x,y,r],n)=>`<g class="bub gls" style="animation-delay:${n*.6}s"><circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--c)" fill-opacity=".25" stroke="#fff" stroke-opacity=".6"/><circle cx="${x-r/3}" cy="${y-r/3}" r="${r/4}" fill="#fff"/></g>`).join('')}
</svg>`;
const css=document.createElement('style');css.textContent=`
.vblogo{display:block;margin:0 auto;max-width:82%;height:auto;overflow:visible;--a:#3ea6ff;--m:#dbeeff;--c:#ff9a3d;--k:#0b2442;filter:drop-shadow(0 10px 18px #3ea6ff77);animation:vbbob 3.4s ease-in-out infinite}
body.modern:not(.glass) .vblogo{--a:#ff6b5e;--m:#fff0e2;--c:#2ec4b6;--k:#0a1526;filter:drop-shadow(0 10px 20px #ff6b4a77)}
body.glass .vblogo{--a:#ff8ad8;--m:#e9e6fb;--c:#8fb6ff;--k:#1b1747;filter:drop-shadow(0 10px 22px #c084fc99)}
@keyframes vbbob{50%{translate:0 -8px;rotate:-2deg}}
.vbk{animation:vbkey 2s ease-in-out infinite}@keyframes vbkey{15%{transform:translateY(3px)}30%{transform:none}}
.vblogo .bub{animation:vbbub 3s ease-in-out infinite}@keyframes vbbub{50%{transform:translateY(-7px)}}`;
css.textContent+=`
body:not(.glass) .vblogo .gls{display:none}
body:not(.modern) .vblogo{filter:none}
body:not(.modern) .vblogo .pad{fill:#12335c;stroke:#3ea6ff;stroke-width:5;stroke-opacity:1}
.vblogo .dp{fill:#000!important;stroke:#000!important;stroke-width:7}
body:not(.modern) .vblogo .btn{fill:#ff8a1f;stroke:none}
body:not(.modern) .vblogo .st{fill:#0b2442;stroke:#3ea6ff;stroke-opacity:1}
body.modern:not(.glass) .vblogo{filter:drop-shadow(0 10px 14px #0007)}
body.modern:not(.glass) .vblogo .pad{stroke:none}
body.modern:not(.glass) .vblogo .st{fill:#0a1526;stroke:none}
body.modern:not(.glass) .vblogo .btn{fill:#e8590c;stroke:none}`;
document.head.appendChild(css);
function logo(){if(!app.querySelector('#play'))return;const d=[...app.children].find(e=>e.textContent.trim()==='🎮');if(d){d.removeAttribute('style');d.innerHTML=LOGO}}
const base=frame;frame=c=>{base(c);logo()};logo();
})();
