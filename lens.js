(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function lens(box,limit){
  let x=50,y=50,a=50,b=50,id=0,last=0;
  function draw(now){
   const k=reduced.matches?1:1-Math.exp(-Math.min(64,now-last)/95);last=now;
   x+=(a-x)*k;y+=(b-y)*k;
   box.style.setProperty('--focus',x+'% '+y+'%');
   id=Math.abs(a-x)+Math.abs(b-y)>.08?requestAnimationFrame(draw):0
  }
  function move(u,v){a=u;b=v;if(!id){last=performance.now();id=requestAnimationFrame(draw)}}
  function point(e){
   const r=box.getBoundingClientRect();
   const bound=t=>Math.min(100-limit,Math.max(limit,t*100));
   move(bound((e.clientX-r.left)/r.width),bound((e.clientY-r.top)/r.height))
  }
  box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduced.matches)point(e)});
  box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!box.classList.contains('locked'))move(50,50)});
  return point
 }
 document.querySelectorAll('.gallery .stage').forEach(el=>lens(el,15));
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
 const frame=v.parentElement,box=document.createElement('div'),bar=document.createElement('div');
 box.className='viewport';frame.append(box);box.append(v);
 bar.className='bar';
 bar.innerHTML='<button>Play</button><input type="range" aria-label="Recording position" value="0" min="0" max="1000"><button aria-pressed="false">Zoom</button><button>Full screen</button>';
 frame.after(bar);
 const [play,zoom,full]=bar.querySelectorAll('button'),seek=bar.querySelector('input'),point=lens(box,0);
 v.controls=false;
 function start(){if(v.error)v.load();v.play().catch(()=>{play.textContent='Play'})}

 v.onplay=()=>play.textContent='Pause';v.onpause=()=>play.textContent='Play';
 v.ontimeupdate=()=>{if(v.duration&&!seek.matches(':active'))seek.value=1000*v.currentTime/v.duration};
 seek.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)&&v.duration){e.preventDefault();v.currentTime=Math.min(v.duration,Math.max(0,v.currentTime+(e.key==='ArrowRight'?.5:-.5)))}};
 seek.oninput=()=>{if(v.duration)v.currentTime=v.duration*seek.value/1000};
 function magnify(on){box.classList.toggle('magnify',on);zoom.setAttribute('aria-pressed',String(on));box.style.cursor=on?'zoom-out':'zoom-in'}
 let pinned=false,drag=null,moved=false;
 box.onpointerdown=e=>{
  moved=false;
  if(e.pointerType==='mouse'||!pinned||!e.isPrimary)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  box.setPointerCapture(e.pointerId)
 };
 box.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)moved=true;
  if(moved)point(e)
 };
 box.onpointerup=box.onpointercancel=()=>drag=null;
 function lock(on){pinned=on;box.classList.toggle('locked',on);magnify(on)}

 box.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches&&!pinned){point(e);magnify(true)}};
 box.onpointerleave=e=>{if(e.pointerType==='mouse'&&!pinned)magnify(false)};
 box.onclick=e=>{if(moved)return;point(e);lock(!box.classList.contains('magnify'))};
 zoom.onclick=()=>lock(!box.classList.contains('magnify'));
 full.onclick=async()=>{
  lock(false);v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
  catch{v.controls=false;window.open(v.src,'_blank','noopener')}
 };
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)v.controls=false});
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
 let manual=false;
 play.onclick=()=>{manual=!v.paused;if(manual)v.pause();else start()};
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   if(document.fullscreenElement||v.webkitDisplayingFullscreen)return;
   if(!entry.isIntersecting){v.pause();lock(false)}
   else if(!manual&&!reduced.matches)start()
  }).observe(frame)
 }else if(!reduced.matches)start()
 queue()
})();
