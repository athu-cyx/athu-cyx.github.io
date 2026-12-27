(()=>{
const menu=$('#menu'),open=$('#opener'),player=$('#player'),full=player.querySelector('video');
open.onclick=()=>{menu.showModal();open.setAttribute('aria-expanded','true')};
$('#closer').onclick=()=>menu.close();
menu.onclose=()=>open.setAttribute('aria-expanded','false');
menu.querySelectorAll('a').forEach((a,i)=>{
 a.style.animationDelay=(i*.04)+'s';
 a.onclick=()=>{menu.close()}
});
[menu,player].forEach(d=>d.addEventListener('click',e=>{
 if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()
}));
let active=null;
const items=[...document.querySelectorAll('.gallery article')];
function stop(){
 if(!active)return;
 const card=active;
 active=null;
 const video=card.querySelector('video');
 video.pause();
 if(video.readyState)video.currentTime=0;
 card.classList.remove('running');
 card.querySelector('.stage').setAttribute('aria-pressed','false');
 card.style.removeProperty('--pan-x');
 card.style.removeProperty('--pan-y');
}
async function play(card){
 if(card===active||player.open||menu.open)return;
 stop();
 active=card;
 const v=card.querySelector('video');
 v.muted=true;
 try{
  await v.play();
  if(active!==card){v.pause();return}
  card.classList.add('running');
  card.querySelector('.stage').setAttribute('aria-pressed','true')
 }catch(e){if(active===card&&e.name!=='AbortError')stop()}
}
const watch=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(!e.isIntersecting){if(e.target===active)stop();continue}
  const v=e.target.querySelector('video');
  if(v.preload==='none'&&!navigator.connection?.saveData)v.preload='metadata'
 }
});
items.forEach(card=>{
 const stage=card.querySelector('.stage'),video=card.querySelector('video');
 watch.observe(card);
 card.onpointerenter=e=>{if(e.pointerType==='mouse'&&!paused)play(card)};
 card.onpointerleave=e=>{if(e.pointerType==='mouse'&&active===card)stop()};
 stage.onclick=()=>active===card?stop():play(card);
 stage.addEventListener('pointermove',event=>{
   if(paused||event.pointerType!=='mouse'||active!==card)return;
   const r=stage.getBoundingClientRect();
   card.style.setProperty('--pan-x',(0.5-(event.clientX-r.left)/r.width)*12+'%');
   card.style.setProperty('--pan-y',(0.5-(event.clientY-r.top)/r.height)*12+'%');
 });
 stage.addEventListener('pointerleave',()=>{
   card.style.removeProperty('--pan-x');
   card.style.removeProperty('--pan-y');
 });
 card.querySelector('.expand').onclick=()=>{
   const pos=video.currentTime;
   stop();
   full.src=video.src;full.poster=video.poster;full.currentTime=pos;
   player.setAttribute('aria-label',card.querySelector('h3').textContent+' recording');
   player.showModal();full.play().catch(()=>{})
 };
});
player.querySelector('button').onclick=()=>player.close();
player.onclose=()=>{full.pause();full.removeAttribute('src');full.load()};
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 stop();
 for(const el of b.parentElement.children)el.setAttribute('aria-pressed',el===b);
 items.forEach(card=>card.hidden=b.textContent!=='All'&&!card.dataset.topics.split(' ').includes(b.textContent));
 window.dispatchEvent(new Event('resize'))
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();full.pause()}});
$('#orbit').addEventListener('explore',stop);open.addEventListener('click',stop);motion.addEventListener('click',stop)
})();
