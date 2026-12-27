(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 if(!reduced.matches){
  for(const el of document.querySelectorAll('#work .out a,#work .out button,.filters button,.case .links a,.case .controls button')){
   el.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--spot',100*x+'% '+100*y+'%');
    el.style.setProperty('--pull',(x-.5)*9+'px');
   });
  }
 }
 if(!document.body.classList.contains('case'))return;
 const links=[...document.querySelectorAll('aside nav a')];

 const sections=[...document.querySelectorAll('article section')];
 const film=document.querySelector('.film figure');
 const nav=document.querySelector('aside nav');
 const jump=document.createElement('details');
 jump.className='jump';jump.innerHTML='<summary>Explore chapters</summary>';
 jump.append(nav.cloneNode(true));nav.after(jump);
 jump.querySelectorAll('a').forEach(a=>a.onclick=()=>jump.open=false);
 let raf=0;
 function render(){
  raf=0;
  const end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const percent=Math.min(1,Math.max(0,scrollY/end));
  const positions=sections.map(s=>s.getBoundingClientRect().top);
  const done=scrollY>=end-2;
  if(film&&!reduced.matches)film.style.setProperty('--travel',Math.min(1,percent*3));
  let current=0;
  positions.forEach((top,i)=>{
   if(film&&!reduced.matches){
    const t=Math.min(1,Math.max(0,(innerHeight-top)/(innerHeight*.35)));
    sections[i].style.setProperty('--rise',1-t);
   }
   if(top<innerHeight*.4||done)current=i;
   if(top<innerHeight*.96||done)sections[i].classList.add('arrive');
  });
  links.forEach((a,i)=>a.classList.toggle('active',i===current));
  document.querySelector('footer').classList.toggle('seen',percent>.89);
 }
 function queue(){if(!raf)raf=requestAnimationFrame(render)}
 for(const name of ['scroll','resize','pageshow','load'])addEventListener(name,queue,{passive:true});
 render();
 const footer=document.querySelector('footer a');
 const target=footer.getAttribute('href').split('.')[0];
 const posters={esccholar:'academy',council:'chamber',nassau:'nassau',edupro:'edupro'};
 if(posters[target]){
  const img=document.createElement('img');img.src=new URL(posters[target]+'.jpg',document.currentScript.src);img.alt='';img.loading='lazy';footer.append(img)
 }else footer.classList.add('shield');
 const v=document.querySelector('video');if(!v)return;
 const play=document.querySelector('.toggle'),full=document.querySelector('.full');
 v.controls=false;
 function start(){if(v.error)v.load();v.play().catch(()=>{play.textContent='Play'})}
 v.onplay=()=>play.textContent='Pause';
 v.onpause=()=>play.textContent='Play';
 full.onclick=async()=>{
  v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
  catch{v.controls=false;window.open(v.src,'_blank','noopener')}
 };
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)v.controls=false});
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
 let manual=false;
 play.onclick=()=>{manual=!v.paused;if(manual)v.pause();else start()};
 function playback(){
  if(document.hidden)v.pause();
  else if(!manual&&!reduced.matches)start();
 }
 document.addEventListener('visibilitychange',playback);
 window.addEventListener('pageshow',playback);
 playback();queue();
})();
