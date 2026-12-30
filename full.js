// fullscreen button on the home header
(()=>{
const root=document.documentElement;if(!root.requestFullscreen)return;
const add=()=>{const help=document.querySelector('#app .nh-top [data-go=help].ib');if(!help||document.getElementById('fs'))return;
 const b=document.createElement('button');b.id='fs';b.className='ib';b.setAttribute('aria-label','تمام‌صفحه');b.textContent='⛶';b.style.fontSize='1.4rem';
 b.onclick=()=>{(document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()).catch(()=>{})};help.before(b)};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add();
})();
