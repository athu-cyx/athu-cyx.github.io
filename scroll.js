const $=s=>document.querySelector(s),motion=$('#motion'),cards=[...document.querySelectorAll('article:not(#council)')];
const gentle=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=false;
const clamp=n=>Math.max(0,Math.min(1,n));
const words=$('#about p').textContent.split(' ').map(t=>{let w=document.createElement('span');w.className='word';w.textContent=t+' ';return w});
$('#about p').replaceChildren(...words);
function update(){
 const h=innerHeight;
 $('.ticker').style.setProperty('--angle',paused?'0deg':scrollY*.3+'deg');
 for(const h2 of [$('#work h2'),$('#contact h2')]){
 const v=paused?1:clamp((h-h2.getBoundingClientRect().top)/(.35*h));h2.style.setProperty('--offset',(v-1)*65+'px');h2.style.setProperty('--opacity',.2+.8*v)
 }
 const v=paused?1:clamp((.95*h-$('#about p').getBoundingClientRect().top)/(.56*h));
 words.forEach((w,i)=>w.style.setProperty('--tone',.28+.72*clamp(v*(words.length+4)-i)));
}
function sync(){document.body.classList.toggle('still',paused);motion.textContent=paused?'Play motion':'Pause motion';document.documentElement.style.scrollBehavior=paused||gentle?'auto':'smooth';update()}
motion.onclick=()=>{paused=!paused;sync()};
let pending=false;
function refresh(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);sync();
