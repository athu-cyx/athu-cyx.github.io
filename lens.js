(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 if(!document.body.classList.contains('case'))return;
 const links=[...document.querySelectorAll('aside nav a')];

 const sections=[...document.querySelectorAll('article section')];
 const progress=document.createElement('div');progress.className='reading';
 document.body.append(progress);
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
  progress.style.transform='scaleX('+percent+')';
  let current=0;
  positions.forEach((top,i)=>{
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
 const frame=v.parentElement,bar=document.createElement("div");
 bar.className='bar';
 bar.innerHTML='<button>Play</button><input type="range" aria-label="Recording position" value="0" min="0" max="1000"><button>Full screen</button>';
 frame.after(bar);
 const [play,full]=bar.querySelectorAll('button'),seek=bar.querySelector('input');
 v.controls=false;
 function start(){if(v.error)v.load();v.play().catch(()=>{play.textContent='Play'})}

 v.onplay=()=>play.textContent='Pause';v.onpause=()=>play.textContent='Play';
 v.ontimeupdate=()=>{if(v.duration&&!seek.matches(':active'))seek.value=1000*v.currentTime/v.duration};
 seek.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)&&v.duration){e.preventDefault();v.currentTime=Math.min(v.duration,Math.max(0,v.currentTime+(e.key==='ArrowRight'?.5:-.5)))}};
 seek.oninput=()=>{if(v.duration)v.currentTime=v.duration*seek.value/1000};
 full.onclick=async()=>{
  v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
  catch{v.controls=false;window.open(v.src,'_blank','noopener')}
 };
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)v.controls=false});
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
 let manual=false;
 play.onclick=()=>{manual=!v.paused;if(manual)v.pause();else start()};
 v.onclick=()=>{if(!v.controls)play.click()};
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   if(document.fullscreenElement||v.webkitDisplayingFullscreen)return;
   if(!entry.isIntersecting){v.pause()}
   else if(!manual&&!reduced.matches)start()
  }).observe(frame)
 }else if(!reduced.matches)start()
 queue()
})();
