// "made by" line on home, intro and winner screens
(()=>{
document.head.insertAdjacentHTML('beforeend','<style>.by{font-size:.8rem;text-align:center;opacity:.65;margin:6px 0;letter-spacing:.2px}</style>');
const add=()=>{for(const q of ['#app .nh','#intro>div','#res']){const el=document.querySelector(q);
 if(!el||el.querySelector('.by')||(q==='#app .nh'&&!el.querySelector('[data-go=help].ib')))continue;
 el.insertAdjacentHTML('beforeend','<div class="by">ساخته‌ی کیارش ✨</div>')}};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add();
})();
