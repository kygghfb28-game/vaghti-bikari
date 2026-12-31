// آیکون‌های یک‌دست به‌جای ایموجی در دکمه‌ها و عنوان‌ها
(()=>{
const P={'👤':'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>','✏':'<path d="M4 20l4-1L20 7l-3-3L5 16z"/>','🎨':'<path d="M12 3a9 9 0 100 18c3 0 1-4 4-4h2c2 0 3-2 3-4 0-6-4-10-9-10z"/><path d="M8 9h.01M12 7h.01M16 9h.01"/>','🎁':'<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C8 7 7 2 12 7c5-5 4 0 0 0"/>','🖼':'<path d="M3 5h18v14H3zM3 17l5-5 4 4 3-3 6 6M9 9h.01"/>','🔑':'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>','⚙':'<path d="M4 7h16M4 17h16M9 4v6M15 14v6"/>','▶':'<path d="M7 5l12 7-12 7z"/>','🔊':'<path d="M4 9v6h4l5 4V5L8 9zM17 8a6 6 0 010 8"/>','🔇':'<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>','💬':'<path d="M4 4h16v12H9l-5 4z"/>','⭐':'<path d="M12 3l3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 10l6-1z"/>','☀':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>','🌙':'<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>','⛶':'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};
const re=new RegExp('^\\s*('+Object.keys(P).join('|')+')\\uFE0F?\\s*','u');
const icon=k=>{const s=document.createElement('span');s.className='vi';s.setAttribute('aria-hidden','true');s.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;return s};
document.head.insertAdjacentHTML('beforeend','<style>.vi svg{width:1.2em;height:1.2em;vertical-align:-.22em;margin:0 .3em}.vi:only-child svg{margin:0}</style>');
function run(){
 for(const el of document.querySelectorAll('#app :is(button,summary,summary b,.pill,h1,h2,h3)')){
  const t=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());const m=t&&t.textContent.match(re);
  if(m){t.textContent=t.textContent.slice(m[0].length);el.insertBefore(icon(m[1]),t)}}}
new MutationObserver(run).observe(document.getElementById('app'),{childList:true,subtree:true,characterData:true});run();
})();
