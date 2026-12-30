// light mode, toggled from the home header; game table and Coup stay as they are
(()=>{
const h='html[data-light] body:not([data-theme])';
document.head.insertAdjacentHTML('beforeend',`<style>
${h}{background:linear-gradient(180deg,#fff7ee,#eef2fb)!important;color:#1d2233!important;--fg:#1d2233}
${h} :is(h1,h2,h3,p,b,span,small,label,summary,.muted){color:#1d2233}
${h} :is(.section,.box,.rec,.rule,.cont,.choice,.pill,.ib,.field,.secondary,#app .hero){background:#fff!important;border:1px solid #1d22331f!important;color:#1d2233!important;box-shadow:0 6px 18px #1d223314!important}
${h} :is(.g,.g *,.pfh,.pfh *,.primary,.primary *){color:#fff!important}
${h} #app .g button.go{color:#7a1430!important}${h} #app .coup :is(h2,p){color:#ffd98a!important}${h} #app .coup button.go{color:#3a0a16!important}
${h} #app .skins button,${h} #app .skins button *{color:#fff!important}
${h} :is(.st b,.hr>b){color:#b45309!important}
${h} .nav{background:#fffffff2;border-color:#1d22331f}${h} #app .nav button{color:#1d2233}${h} #app .nav button.on{color:#b45309}
</style>`);
const is=()=>{try{return localStorage.getItem('vb-light')==='1'}catch(e){return false}};
const apply=()=>document.documentElement.toggleAttribute('data-light',is());
const frame0=frame;frame=c=>{frame0(c);apply();add()};
function add(){const help=app.querySelector('.nh-top [data-go=help]');if(!help||document.getElementById('lt'))return;
 const b=document.createElement('button');b.id='lt';b.className='ib';b.setAttribute('aria-label','حالت روشن یا تیره');b.textContent=is()?'🌙':'☀️';
 b.onclick=()=>{try{localStorage.setItem('vb-light',is()?'0':'1')}catch(e){}apply();b.textContent=is()?'🌙':'☀️'};help.before(b)}
apply();add();
})();
